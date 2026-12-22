import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageTransition } from '../components/common/MotionPrimitives';

export function NotFoundPage() {
  useDocumentMeta({
    title: `404 — Page Not Found | ${PROFILE.name}`,
    description: 'The requested page could not be found.',
  });

  return (
    <PageTransition>
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-28 text-center space-y-5">
        <p className="font-mono text-sm text-emerald-600 dark:text-emerald-400">404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
          Page not found.
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
          The route you tried to open does not exist or may have moved.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
