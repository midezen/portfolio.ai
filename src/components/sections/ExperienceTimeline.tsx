import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { ExperienceItem } from '../../types/portfolio';

interface ExperienceTimelineProps {
  items: ExperienceItem[];
  defaultExpandedIds?: string[];
}

export function ExperienceTimeline({
  items,
  defaultExpandedIds = [items[0]?.id ?? ''],
}: ExperienceTimelineProps) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set(defaultExpandedIds));

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const expandAll = () => setExpandedIds(new Set(items.map((item) => item.id)));
  const collapseAll = () => setExpandedIds(new Set());

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <p className="text-xs font-mono tabular-nums text-zinc-500">
          {items.length} roles · Reverse chronological
        </p>
        <div className="flex items-center gap-3 text-xs font-medium">
          <button
            type="button"
            onClick={expandAll}
            className="text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer"
          >
            Expand all
          </button>
          <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">/</span>
          <button
            type="button"
            onClick={collapseAll}
            className="text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer"
          >
            Collapse all
          </button>
        </div>
      </div>

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800/90 border-b border-zinc-200 dark:border-zinc-800/90">
        {items.map((item) => {
          const isOpen = expandedIds.has(item.id);
          return (
            <div key={item.id} className="py-1">
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-expanded={isOpen}
                className="w-full py-5 text-left flex items-start justify-between gap-6 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-zinc-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {item.company}
                    </h3>
                    <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                      {item.position}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">
                    {item.duration}
                    <span className="mx-2 text-zinc-300 dark:text-zinc-700" aria-hidden="true">·</span>
                    {item.employmentType}
                    {item.location && (
                      <>
                        <span className="mx-2 text-zinc-300 dark:text-zinc-700" aria-hidden="true">·</span>
                        <span className="font-sans">{item.location}</span>
                      </>
                    )}
                  </p>
                </div>

                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-200 mt-1.5 ${
                    isOpen ? 'rotate-180 text-emerald-500' : 'group-hover:text-zinc-700 dark:group-hover:text-zinc-200'
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 pt-1 space-y-4 max-w-3xl">
                      <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                        {item.achievements.map((achievement) => (
                          <li key={achievement} className="flex items-start gap-3">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="pt-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        <span className="font-sans font-medium text-zinc-700 dark:text-zinc-300">
                          Technologies:{' '}
                        </span>
                        {item.technologies.join(' · ')}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
