import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import type { ProjectCategory } from '../types/portfolio';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { FadeIn, PageTransition } from '../components/common/MotionPrimitives';
import { ProjectPreview } from '../components/common/ProjectPreview';

type FilterOption = 'All' | ProjectCategory;

const FILTERS: FilterOption[] = ['All', 'Full-Stack', 'AI Integration', 'Backend'];

export function ProjectsPage() {
  useDocumentMeta({
    title: `Projects — ${PROFILE.name}`,
    description:
      'Selected software engineering projects by Ayomide Oluwadiya across full-stack applications, AI integration, and backend infrastructure.',
  });

  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Engineering Showcase
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Projects
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Full-stack applications, AI integration work, and scalable backend systems. Select a
              project to read the full technical breakdown.
            </p>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-zinc-200/70 dark:bg-zinc-900 p-1 self-start md:self-auto"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </header>

        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <FadeIn key={project.slug} delay={index * 0.04}>
              <article className="group flex flex-col space-y-4">
                <Link
                  to={`/projects/${project.slug}`}
                  className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <ProjectPreview project={project} compact />
                </Link>

                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      <Link to={`/projects/${project.slug}`}>{project.name}</Link>
                    </h2>
                    <span className="text-xs font-mono text-zinc-500 whitespace-nowrap shrink-0">
                      {project.category}
                    </span>
                  </div>

                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {project.shortDescription}
                  </p>

                  <p className="text-xs font-mono text-zinc-500">
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="pt-1">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                    >
                      <span>View project details</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
