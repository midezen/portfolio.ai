import { useState } from 'react';
import type { ProjectItem } from '../../types/portfolio';

interface ProjectPreviewProps {
  project: ProjectItem;
  compact?: boolean;
}

export function ProjectPreview({ project, compact = false }: ProjectPreviewProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = project.screenshotUrl || project.editorialVisualUrl;
  const aspectClass = compact ? 'aspect-[16/10]' : 'aspect-[16/9]';

  if (imgFailed || !src) {
    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-zinc-200 via-zinc-100 to-zinc-200 dark:from-[#16161B] dark:via-[#111114] dark:to-[#18201C] flex flex-col justify-between p-6`}
      >
        <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
          {project.category}
        </div>
        <div>
          <p className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {project.name}
          </p>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
            {project.technologies.slice(0, 4).join(' · ')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-zinc-200 dark:bg-[#121215]`}
    >
      <img
        src={src}
        alt={project.screenshotUrl ? `${project.name} interface screenshot` : `${project.name} conceptual artwork`}
        loading={compact ? 'lazy' : 'eager'}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-zinc-200/90">
        <span>{project.screenshotUrl ? 'Live Screenshot' : 'Conceptual Visual'}</span>
        <span>{project.category}</span>
      </div>
    </div>
  );
}
