import { Link } from 'react-router-dom';
import { ArrowLeft, Printer } from 'lucide-react';
import {
  ABOUT_CONTENT,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageTransition } from '../components/common/MotionPrimitives';

export function ResumePage() {
  useDocumentMeta({
    title: `Resume — ${PROFILE.name}`,
    description: `Curriculum Vitae of ${PROFILE.name}, Software Engineer & Full-Stack Developer.`,
  });

  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-950 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-sm font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-white transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>

        <article className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-6 sm:p-10 space-y-8">
          <header className="border-b border-zinc-200 dark:border-zinc-800 pb-6 space-y-2">
            <h1 className="font-display text-3xl font-bold text-zinc-950 dark:text-white">
              {PROFILE.name}
            </h1>
            <p className="text-sm font-mono text-emerald-700 dark:text-emerald-400">
              {PROFILE.title}
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 pt-1">
              GitHub: {PROFILE.githubUrl}
              {!PROFILE.isPlaceholderEmail && ` · Email: ${PROFILE.contactEmail}`}
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="font-display text-xs font-semibold tracking-wide text-zinc-500">
              Summary
            </h2>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {ABOUT_CONTENT.lead} {ABOUT_CONTENT.paragraphs[0]}
            </p>
          </section>

          <section className="space-y-5">
            <h2 className="font-display text-xs font-semibold tracking-wide text-zinc-500">
              Professional Experience
            </h2>
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-sm font-semibold text-zinc-950 dark:text-white">
                    {exp.position} — {exp.company} ({exp.employmentType})
                  </h3>
                  <span className="text-xs font-mono tabular-nums text-zinc-500">
                    {exp.duration}
                  </span>
                </div>
                {exp.location && <p className="text-xs text-zinc-500">{exp.location}</p>}
                <ul className="list-disc pl-5 text-xs text-zinc-700 dark:text-zinc-300 space-y-1">
                  {exp.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="text-[11px] font-mono text-zinc-500">
                  Stack: {exp.technologies.join(' · ')}
                </p>
              </div>
            ))}
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xs font-semibold tracking-wide text-zinc-500">
              Technical Skills
            </h2>
            <div className="grid gap-2 sm:grid-cols-2 text-xs text-zinc-700 dark:text-zinc-300">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id}>
                  <span className="font-semibold text-zinc-950 dark:text-white">{cat.title}: </span>
                  <span>{cat.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xs font-semibold tracking-wide text-zinc-500">
              Education
            </h2>
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="text-xs text-zinc-700 dark:text-zinc-300">
                <span className="font-semibold">{edu.degree}</span> — {edu.institution} ({edu.period})
              </div>
            ))}
          </section>
        </article>
      </div>
    </PageTransition>
  );
}
