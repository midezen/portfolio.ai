import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EXPERIENCES, PROFILE } from '../data/portfolioData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageTransition } from '../components/common/MotionPrimitives';
import { ExperienceTimeline } from '../components/sections/ExperienceTimeline';

export function ExperiencePage() {
  useDocumentMeta({
    title: `Experience — ${PROFILE.name}`,
    description:
      'Chronological engineering experience of Ayomide Oluwadiya across frontend, backend, full-stack, and AI-enabled web applications.',
  });

  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
        <header className="space-y-3">
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            Career History
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Professional Experience
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
            Select any role below to expand detailed achievements, system scope, and the technology
            stack used.
          </p>
        </header>

        <ExperienceTimeline items={EXPERIENCES} />

        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Need a clean, printable copy for a hiring packet?
          </p>
          <Link
            to="/resume"
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-sm font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-white transition-colors self-start sm:self-auto whitespace-nowrap"
          >
            <span>Open Printable Resume</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
