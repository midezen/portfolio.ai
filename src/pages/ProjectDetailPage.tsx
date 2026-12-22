import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Info,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageTransition } from '../components/common/MotionPrimitives';
import { ProjectPreview } from '../components/common/ProjectPreview';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;

  useDocumentMeta({
    title: project ? `${project.name} — ${PROFILE.name}` : `Project Not Found — ${PROFILE.name}`,
    description: project
      ? project.shortDescription
      : 'Requested project case study could not be found.',
  });

  if (!project) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-24 text-center space-y-5">
          <h1 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
            Project not found
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            The project case study you requested does not exist or may have moved.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-sm font-semibold text-white dark:text-zinc-950"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <PageTransition>
      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to projects</span>
        </Link>

        {/* Header */}
        <header className="space-y-4">
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {project.category}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance">
            {project.name}
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {project.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.github.url ? (
              <a
                href={project.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#121215] px-4 py-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100 hover:border-zinc-400 dark:hover:border-zinc-500 transition-colors"
              >
                <Github className="h-4 w-4" />
                <span>{project.github.label}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-500">
                <Github className="h-4 w-4" />
                <span>{project.github.label}</span>
              </span>
            )}

            {project.liveDemo.url ? (
              <a
                href={project.liveDemo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                <span>{project.liveDemo.label}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-500">
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{project.liveDemo.label}</span>
              </span>
            )}
          </div>

          {(project.github.isPlaceholder || project.liveDemo.isPlaceholder) && (
            <p className="inline-flex items-start gap-2 text-xs text-zinc-500 dark:text-zinc-400 pt-1">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              <span>{project.liveDemo.placeholderNote || project.github.placeholderNote}</span>
            </p>
          )}
        </header>

        {/* Visual */}
        <figure className="space-y-2">
          <ProjectPreview project={project} />
          {!project.screenshotUrl && (
            <figcaption className="text-xs text-zinc-500 font-mono">
              {project.editorialVisualCaption}
            </figcaption>
          )}
        </figure>

        {/* Overview & Stack */}
        <section className="grid gap-10 md:grid-cols-12 pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <div className="md:col-span-8 space-y-3">
            <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
              Overview
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {project.overview}
            </p>
          </div>
          <div className="md:col-span-4 space-y-2">
            <h2 className="font-display text-sm font-semibold text-zinc-950 dark:text-white">
              Technologies
            </h2>
            <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400 leading-6">
              {project.technologies.join(' · ')}
            </p>
          </div>
        </section>

        {/* Key Features & Technical Challenges */}
        <section className="grid gap-10 md:grid-cols-2 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
              Key Features
            </h2>
            <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {project.keyFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
              Technical Challenges
            </h2>
            <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {project.technicalChallenges.map((challenge) => (
                <li key={challenge} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0" aria-hidden="true" />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contributions */}
        <section className="pt-8 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
          <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
            My Contributions
          </h2>
          <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
            {project.contributions.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Next Project */}
        <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4">
          <span className="text-xs font-mono text-zinc-500">Next Project</span>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 font-display text-sm font-semibold text-zinc-950 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            <span>{nextProject.name}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </article>
    </PageTransition>
  );
}
