import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Github } from 'lucide-react';
import {
  CORE_PILLARS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { FadeIn, PageTransition } from '../components/common/MotionPrimitives';
import { ProjectPreview } from '../components/common/ProjectPreview';

export function HomePage() {
  useDocumentMeta({
    title: 'Ayomide Oluwadiya — Software Engineer & Full-Stack Developer',
    description:
      'Portfolio of Ayomide Oluwadiya. Building scalable web applications, robust backend systems, and intelligent AI-powered software experiences.',
  });

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const recentRoles = EXPERIENCES.slice(0, 3);

  return (
    <PageTransition>
      {/* HERO SECTION */}
      <section className="relative border-b border-zinc-200 dark:border-zinc-800/80 hero-grid">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
            {/* Left Typographic Column */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <p className="text-xs sm:text-sm font-medium text-emerald-700 dark:text-emerald-400">
                  {PROFILE.availability.statusText}
                  <span className="mx-2 text-zinc-400 dark:text-zinc-600" aria-hidden="true">·</span>
                  <span className="text-zinc-600 dark:text-zinc-400 font-normal">
                    Full-time &amp; Contract
                  </span>
                </p>

                <div className="space-y-3">
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.06] text-balance">
                    {PROFILE.name}
                  </h1>
                  <p className="font-mono text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                    {PROFILE.title}
                  </p>
                </div>

                <p className="max-w-xl text-base sm:text-[17px] text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {PROFILE.heroIntro}
                </p>
              </div>

              <div className="space-y-5 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap"
                  >
                    <span>View My Work</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#121215] px-5 py-2.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:border-zinc-400 dark:hover:border-zinc-500 transition-colors whitespace-nowrap"
                  >
                    <span>Let&apos;s Talk</span>
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  {PROFILE.resumePdfPath ? (
                    <a
                      href={PROFILE.resumePdfPath}
                      download
                      className="inline-flex items-center gap-1.5 font-medium hover:text-zinc-950 dark:hover:text-white transition-colors"
                    >
                      <Download className="h-4 w-4" />
                      <span>Download Resume</span>
                    </a>
                  ) : (
                    <Link
                      to="/resume"
                      className="inline-flex items-center gap-1.5 font-medium hover:text-zinc-950 dark:hover:text-white transition-colors"
                    >
                      <Download className="h-4 w-4" />
                      <span>Download Resume</span>
                    </Link>
                  )}

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    <span>github.com/midezen</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Editorial Visual Column */}
            <div className="lg:col-span-5">
              {heroImgFailed ? (
                <div className="h-full min-h-[280px] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#121215] p-6 flex flex-col justify-end">
                  <p className="font-mono text-xs text-zinc-500">Software Engineering</p>
                  <p className="mt-1 font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    Frontend · Backend · AI Integration
                  </p>
                </div>
              ) : (
                <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-900">
                  <img
                    src={PROFILE.heroImageUrl}
                    alt="Minimalist dark software engineering workstation"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-zinc-100">
                    <div>
                      <p className="text-xs font-mono text-emerald-400">Core Focus</p>
                      <p className="mt-0.5 text-sm font-medium">
                        Full-stack systems &amp; AI-assisted products
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ENGINEERING OVERVIEW ROW */}
      <section className="border-b border-zinc-200 dark:border-zinc-800/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <FadeIn>
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Capabilities
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance">
                Engineering across the full stack
              </h2>
            </div>
          </FadeIn>

          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_PILLARS.map((pillar, index) => (
              <FadeIn key={pillar.title} delay={index * 0.04}>
                <div className="h-full pt-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs tabular-nums text-emerald-600 dark:text-emerald-400">
                        {pillar.index}.
                      </span>
                      <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>
                  <p className="text-xs font-mono text-zinc-500">
                    {pillar.highlights.join(' · ')}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED PROJECTS */}
      <section className="border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-[#0D0D10]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <FadeIn>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Selected Work
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Featured Projects
                </h2>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors whitespace-nowrap"
              >
                <span>View all projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeIn>

          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <FadeIn key={project.slug} delay={index * 0.05}>
                <article className="group flex flex-col space-y-4">
                  <Link to={`/projects/${project.slug}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl">
                    <ProjectPreview project={project} compact />
                  </Link>

                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold text-zinc-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        <Link to={`/projects/${project.slug}`}>{project.name}</Link>
                      </h3>
                      <span className="text-xs font-mono text-zinc-500 whitespace-nowrap shrink-0">
                        {project.category}
                      </span>
                    </div>

                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {project.shortDescription}
                    </p>

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs font-mono text-zinc-500">
                        {project.technologies.slice(0, 4).join(' · ')}
                      </p>
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 dark:text-zinc-100 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors whitespace-nowrap"
                      >
                        <span>Case study</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE OVERVIEW */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Career Overview
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Recent Experience
              </h2>
            </div>
            <Link
              to="/experience"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors whitespace-nowrap"
            >
              <span>Full timeline ({EXPERIENCES.length} roles)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeIn>

        <div className="grid gap-8 md:grid-cols-3">
          {recentRoles.map((role, index) => (
            <FadeIn key={role.id} delay={index * 0.05}>
              <div className="h-full pt-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <p className="font-mono text-xs tabular-nums text-zinc-500">
                    {role.duration} · {role.employmentType}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                    {role.company}
                  </h3>
                  <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                    {role.position}
                  </p>
                  <p className="pt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {role.achievements[0]}
                  </p>
                </div>

                <p className="text-xs font-mono text-zinc-500">
                  {role.technologies.slice(0, 4).join(' · ')}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="border-t border-zinc-200 dark:border-zinc-800/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl space-y-2">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance">
                  Let&apos;s build something dependable together.
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                  {PROFILE.availability.detailText}.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
