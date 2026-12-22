import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Mail } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800/80 bg-[#F8F9FA] dark:bg-[#0A0A0B]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              {PROFILE.title}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <Link to="/about" className="hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap">
              About
            </Link>
            <Link to="/experience" className="hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap">
              Experience
            </Link>
            <Link to="/projects" className="hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap">
              Projects
            </Link>
            <Link to="/resume" className="hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap">
              Resume
            </Link>
            <Link to="/contact" className="hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap">
              Contact
            </Link>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-200/80 dark:border-zinc-800/70 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-zinc-500">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span>github.com/midezen</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Contact</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
