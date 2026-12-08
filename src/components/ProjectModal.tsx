import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-zinc-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-zinc-200 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
          <div className="flex items-center gap-2 text-xs text-zinc-500 min-w-0">
            <span className="truncate">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums shrink-0">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.role}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="h-60 md:h-72 border-b border-zinc-200">
          <ProjectArtwork visualType={project.visualType} title={project.title} />
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div>
            <h2
              id="project-modal-title"
              className="font-display text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 mb-2"
            >
              {project.title}
            </h2>
            <p className="text-sm font-medium text-[#2563EB]">{project.outcome}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-5 border-y border-zinc-200">
            <div>
              <h3 className="text-xs font-semibold text-zinc-500 mb-2">Challenge</h3>
              <p className="text-sm leading-relaxed text-zinc-700">{project.problem}</p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-zinc-500 mb-2">Engineering Approach</h3>
              <p className="text-sm leading-relaxed text-zinc-700">{project.solution}</p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-zinc-500 mb-3">Key Engineering Highlights</h3>
            <ul className="space-y-2 text-sm text-zinc-700">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="text-[#2563EB] font-mono text-xs mt-1">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-zinc-500 mb-1">Stack</p>
              <p className="text-xs font-mono text-zinc-800">{project.stack.join(' · ')}</p>
            </div>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-zinc-900 hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>View on GitHub</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
