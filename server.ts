import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSystemPrompt } from './server/prompt.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const app = express();
app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
    frameguard: false,
  })
);

// Allow same-origin requests and explicitly configured CORS_ORIGIN entries
const configuredOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use((req: Request, res: Response, next: NextFunction) => {
  const origin = req.headers.origin;
  if (origin && configuredOrigins.length > 0 && configuredOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Vary', 'Origin');
  }
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  next();
});

app.use(express.json({ limit: '32kb' }));

const chatRateLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many assistant requests from this address. Please wait a few minutes and try again.',
  },
});

const contactRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many contact submissions right now. Please try again later.',
  },
});

const messageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().trim().min(1).max(1200),
});

const chatRequestSchema = z.object({
  messages: z.array(messageSchema).min(1).max(12),
});

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please provide your name (at least 2 characters).').max(100),
  email: z.string().trim().email('Please provide a valid email address.').max(160),
  subject: z.string().trim().min(3, 'Please include a brief subject.').max(150),
  message: z.string().trim().min(10, 'Message should be at least 10 characters.').max(3000),
  website: z.string().max(200).optional().default(''),
});

let cachedAiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!cachedAiClient) {
    cachedAiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedAiClient;
}

function writeSse(res: Response, payload: Record<string, unknown>): void {
  if (!res.writableEnded) {
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
  }
}

function formatConversationPrompt(
  messages: Array<{ role: 'user' | 'assistant'; content: string }>
): string {
  if (messages.length === 1) {
    return messages[0].content;
  }

  const priorTurns = messages
    .slice(0, -1)
    .map((m) => `${m.role === 'user' ? 'Visitor' : 'Assistant'}: ${m.content}`)
    .join('\n\n');
  const latest = messages[messages.length - 1].content;

  return `Previous conversation context:\n${priorTurns}\n\nLatest visitor question:\n${latest}`;
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

app.post('/api/chat', chatRateLimiter, async (req: Request, res: Response) => {
  const parsed = chatRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please send a valid message to Ask Ayomide.' });
    return;
  }

  const messages = parsed.data.messages;
  if (messages[messages.length - 1].role !== 'user') {
    res.status(400).json({ error: 'The latest message must come from the visitor.' });
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    res.status(503).json({
      error:
        'The AI assistant is temporarily unavailable because the server API key is not configured. Check Settings > Secrets or reach out via the Contact page.',
    });
    return;
  }

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  let clientClosed = false;
  req.on('close', () => {
    clientClosed = true;
  });

  try {
    const ai = getAiClient();
    const stream = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: buildSystemPrompt(),
      input: formatConversationPrompt(messages),
      generation_config: { thinking_level: 'low' },
      stream: true,
      store: false,
    });

    for await (const event of stream) {
      if (clientClosed || res.writableEnded) {
        break;
      }
      if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
        writeSse(res, { type: 'delta', text: event.delta.text });
      }
    }

    if (!clientClosed && !res.writableEnded) {
      writeSse(res, { type: 'done' });
    }
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error('[api/chat] Error:', errorMessage);

    let clientMessage = 'Unable to generate a response right now. Please try again shortly.';
    if (errorMessage.includes('API_KEY_INVALID') || errorMessage.includes('PERMISSION_DENIED') || errorMessage.includes('403')) {
      clientMessage = 'The AI service key appears invalid or lacks permission. Please verify GEMINI_API_KEY in Settings > Secrets.';
    } else if (errorMessage.includes('RESOURCE_EXHAUSTED') || errorMessage.includes('429')) {
      clientMessage = 'The AI assistant has reached its temporary rate limit. Please wait a moment and try again.';
    }

    if (!clientClosed && !res.writableEnded) {
      writeSse(res, { type: 'error', message: clientMessage });
    }
  } finally {
    if (!res.writableEnded) {
      res.end();
    }
  }
});

app.post('/api/contact', contactRateLimiter, async (req: Request, res: Response) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? 'Invalid form submission.';
    res.status(400).json({ error: firstIssue });
    return;
  }

  const { name, email, subject, message, website } = parsed.data;

  // Honeypot field: silently return success for automated spam bots
  if (website.trim().length > 0) {
    res.status(200).json({ ok: true, message: 'Message received.' });
    return;
  }

  try {
    const resendKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_RECIPIENT_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';

    if (resendKey && recipient) {
      const emailResp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipient],
          reply_to: email,
          subject: `[Portfolio Inquiry] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        }),
      });

      if (!emailResp.ok) {
        const body = await emailResp.text().catch(() => '');
        console.error('[api/contact] Resend delivery failed:', emailResp.status, body);
        res.status(502).json({
          error: 'Could not deliver your message right now. Please try again shortly.',
        });
        return;
      }
    } else if (process.env.CONTACT_WEBHOOK_URL) {
      let webhookUrl: URL;
      try {
        webhookUrl = new URL(process.env.CONTACT_WEBHOOK_URL);
        if (webhookUrl.protocol !== 'https:' && webhookUrl.protocol !== 'http:') {
          throw new Error('Unsupported protocol');
        }
      } catch {
        console.error('[api/contact] Invalid CONTACT_WEBHOOK_URL configuration');
        res.status(500).json({ error: 'Contact forwarding is temporarily misconfigured.' });
        return;
      }

      const webhookResp = await fetch(webhookUrl.toString(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          receivedAt: new Date().toISOString(),
        }),
      });

      if (!webhookResp.ok) {
        console.error('[api/contact] Webhook delivery failed:', webhookResp.status);
        res.status(502).json({
          error: 'Could not forward your message right now. Please try again shortly.',
        });
        return;
      }
    } else {
      console.info('[api/contact] Validated inquiry received:', {
        name,
        email,
        subject,
        messageLength: message.length,
        receivedAt: new Date().toISOString(),
      });
    }

    res.status(200).json({
      ok: true,
      message:
        resendKey || process.env.CONTACT_WEBHOOK_URL
          ? 'Thanks for reaching out. Your message has been sent.'
          : 'Thanks for reaching out. Your message was validated and recorded by the server.',
    });
  } catch (error) {
    console.error('[api/contact] Unexpected error:', error);
    res.status(500).json({
      error: 'An unexpected error occurred while processing your message.',
    });
  }
});

// Unknown API routes return JSON 404
app.use('/api', (_req: Request, res: Response) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('[server] Unhandled error:', err.message);
    res.status(500).json({ error: 'Internal server error.' });
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
