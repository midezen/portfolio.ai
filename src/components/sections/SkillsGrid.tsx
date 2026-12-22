import { SKILL_CATEGORIES } from '../../data/portfolioData';

export function SkillsGrid() {
  return (
    <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
      {SKILL_CATEGORIES.map((category) => (
        <div
          key={category.id}
          className="pt-5 border-t border-zinc-200 dark:border-zinc-800 space-y-3"
        >
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
              {category.title}
            </h3>
            <span className="font-mono text-xs tabular-nums text-zinc-500">
              {category.skills.length}
            </span>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {category.description}
          </p>
          <p className="pt-1 text-sm text-zinc-800 dark:text-zinc-200 leading-7">
            {category.skills.map((skill, idx) => (
              <span key={skill}>
                {skill}
                {idx < category.skills.length - 1 && (
                  <span className="mx-2 text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>
      ))}
    </div>
  );
}
