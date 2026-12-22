import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Loader2,
  MessageSquare,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { SUGGESTED_AI_QUESTIONS } from '../../data/portfolioData';
import type { ChatMessage } from '../../types/portfolio';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || '';

function renderSafeMarkdownLine(line: string, keyPrefix: string) {
  // Parse **bold** and internal routes like /projects or /contact safely without dangerouslySetInnerHTML
  const tokens = line.split(/(\*\*[^*]+\*\*|\/(?:projects(?:\/[a-z0-9-]+)?|experience|about|contact|resume))/g);
  return tokens.map((token, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (token.startsWith('**') && token.endsWith('**')) {
      return (
        <strong key={key} className="font-semibold text-zinc-950 dark:text-white">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (
      token === '/projects' ||
      token === '/experience' ||
      token === '/about' ||
      token === '/contact' ||
      token === '/resume' ||
      token.startsWith('/projects/')
    ) {
      return (
        <Link
          key={key}
          to={token}
          className="font-medium text-emerald-600 dark:text-emerald-400 underline underline-offset-2 hover:opacity-80"
        >
          {token}
        </Link>
      );
    }
    return <span key={key}>{token}</span>;
  });
}

function renderFormattedText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={index} className="h-2" />;
    }

    const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('* ');
    const content = isBullet ? trimmed.slice(2) : line;

    if (isBullet) {
      return (
        <div key={index} className="flex items-start gap-2 pl-1">
          <span className="mt-2 h-1 w-1 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
          <span className="leading-relaxed">{renderSafeMarkdownLine(content, `b-${index}`)}</span>
        </div>
      );
    }

    return (
      <p key={index} className="leading-relaxed">
        {renderSafeMarkdownLine(content, `p-${index}`)}
      </p>
    );
  });
}

export function FloatingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isStreaming]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isStreaming) return;

    setErrorMsg(null);
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };
    const assistantId = `assistant-${Date.now() + 1}`;
    const nextHistory = [...messages, userMessage];

    setMessages([...nextHistory, { id: assistantId, role: 'assistant', content: '' }]);
    setInput('');
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.slice(-10).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || 'Could not reach the portfolio assistant.');
      }

      if (!response.body) {
        throw new Error('Streaming responses are unavailable in this browser.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const rawEvent of events) {
          const line = rawEvent.split('\n').find((l) => l.startsWith('data: '));
          if (!line) continue;

          const payloadText = line.slice(6).trim();
          if (!payloadText) continue;

          const parsed = JSON.parse(payloadText) as {
            type: 'delta' | 'done' | 'error';
            text?: string;
            message?: string;
          };

          if (parsed.type === 'delta' && parsed.text) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, content: m.content + parsed.text } : m
              )
            );
          } else if (parsed.type === 'error') {
            throw new Error(parsed.message || 'Assistant returned an error.');
          }
        }
      }
    } catch (error) {
      if ((error as Error).name === 'AbortError') return;
      const msg =
        error instanceof Error ? error.message : 'Unable to connect to Ask Ayomide right now.';
      setErrorMsg(msg);
      setMessages((prev) => prev.filter((m) => m.id !== assistantId || m.content.length > 0));
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const resetChat = () => {
    abortRef.current?.abort();
    setMessages([]);
    setErrorMsg(null);
    setIsStreaming(false);
  };

  return (
    <div className="no-print fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Ask Ayomide AI Assistant"
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[390px] h-[520px] max-h-[75vh] flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#15151A]">
              <div>
                <h2 className="font-display text-sm font-semibold text-zinc-950 dark:text-white">
                  Ask Ayomide
                </h2>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Portfolio assistant grounded in verified CV data
                </p>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={resetChat}
                    title="Clear conversation"
                    aria-label="Clear conversation"
                    className="p-2 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Ask Ayomide"
                  className="p-2 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Conversation */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm">
              {messages.length === 0 ? (
                <div className="space-y-4">
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    Ask about Ayomide’s engineering roles, project architecture, backend APIs, AI
                    collaboration on Project Halo, or how to get in touch.
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-zinc-200/80 dark:border-zinc-800/80">
                    <p className="text-xs font-medium text-zinc-500 pb-1">Suggested questions</p>
                    {SUGGESTED_AI_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => void sendMessage(q)}
                        className="w-full text-left rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/60 bg-zinc-50/70 dark:bg-zinc-900/40 px-3 py-2 text-xs text-zinc-700 dark:text-zinc-300 transition-colors flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span>{q}</span>
                        <ArrowRight className="h-3 w-3 shrink-0 text-zinc-400" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-[13px] ${
                        msg.role === 'user'
                          ? 'bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-950'
                          : 'border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 text-zinc-700 dark:text-zinc-200 space-y-1'
                      }`}
                    >
                      {msg.role === 'assistant' ? (
                        msg.content ? (
                          renderFormattedText(msg.content)
                        ) : (
                          <span className="inline-flex items-center gap-2 text-zinc-500 text-xs">
                            <Loader2 className="h-3.5 w-3.5 animate-spin text-emerald-500" />
                            <span>Thinking...</span>
                          </span>
                        )
                      ) : (
                        msg.content
                      )}
                    </div>
                  </div>
                ))
              )}

              {errorMsg && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-700 dark:text-red-300 flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p>{errorMsg}</p>
                    <Link
                      to="/contact"
                      onClick={() => setIsOpen(false)}
                      className="inline-block font-medium underline underline-offset-2"
                    >
                      Go to Contact Page
                    </Link>
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#15151A]"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about projects, skills, or roles..."
                  maxLength={500}
                  disabled={isStreaming}
                  className="flex-1 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#0A0A0B] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-emerald-500 disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={isStreaming || input.trim().length === 0}
                  aria-label="Send question"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
                >
                  {isStreaming ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Send className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Compact Floating Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close Ask Ayomide assistant' : 'Open Ask Ayomide assistant'}
        className="ml-auto flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-4 py-2.5 text-sm font-semibold shadow-lg hover:bg-zinc-800 dark:hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
      >
        <MessageSquare className="h-4 w-4 text-emerald-400 dark:text-emerald-600" />
        <span>Ask Ayomide</span>
      </button>
    </div>
  );
}
