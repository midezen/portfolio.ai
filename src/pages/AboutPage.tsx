import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { ABOUT_CONTENT, EDUCATION, PROFILE } from '../data/portfolioData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { FadeIn, PageTransition } from '../components/common/MotionPrimitives';
import { SkillsGrid } from '../components/sections/SkillsGrid';

export function AboutPage() {
  useDocumentMeta({
    title: `About — ${PROFILE.name}`,
    description:
      'About Ayomide Oluwadiya: engineering philosophy, technical approach, interests, education, and full skill stack.',
  });

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-20">
        {/* Biography */}
        <section className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">About</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance">
              Thoughtful systems built for real scale.
            </h1>
          </div>

          <div className="lg:col-span-8 space-y-5 max-w-2xl">
            <p className="text-lg font-medium text-zinc-900 dark:text-zinc-100 leading-relaxed">
              {ABOUT_CONTENT.lead}
            </p>
            <div className="space-y-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Engineering Interests & Technical Approach */}
        <section className="pt-14 border-t border-zinc-200 dark:border-zinc-800/80 grid gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              Engineering Interests
            </h2>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {ABOUT_CONTENT.interests.map((interest) => (
                <li key={interest} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.05} className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              Technical Approach
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {ABOUT_CONTENT.approach.map((item) => (
                <div
                  key={item.title}
                  className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-1.5"
                >
                  <h3 className="font-display text-sm font-semibold text-zinc-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* Education */}
        <section className="pt-14 border-t border-zinc-200 dark:border-zinc-800/80">
          <FadeIn>
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                  Education
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-4">
                {EDUCATION.map((edu, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-6 flex items-start gap-4"
                  >
                    <GraduationCap className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-zinc-700 dark:text-zinc-300">{edu.institution}</p>
                      <p className="text-xs font-mono text-zinc-500">
                        {edu.period}
                        {edu.isPlaceholder && ' · Placeholder — replace with verified details'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="pt-14 border-t border-zinc-200 dark:border-zinc-800/80 space-y-8">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Technical Skills
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Languages, frameworks &amp; infrastructure
              </h2>
            </div>
          </FadeIn>

          <SkillsGrid />
        </section>

        {/* Actions */}
        <div className="pt-4 flex flex-wrap items-center gap-4">
          <Link
            to="/experience"
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-white transition-colors"
          >
            <span>Explore Experience</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 px-5 py-2.5 text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-500 transition-colors"
          >
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
