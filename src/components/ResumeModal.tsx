import React, { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { CAPABILITIES, EXPERIENCE, PROFILE, PROJECTS, SKILLS } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-zinc-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-zinc-200 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
          <span className="text-xs font-medium text-zinc-500">
            Curriculum Vitae · {PROFILE.name}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="p-6 md:p-10 space-y-8">
          <div className="border-b border-zinc-200 pb-6">
            <h2 id="resume-modal-title" className="font-display text-3xl font-bold text-zinc-900 mb-1">
              {PROFILE.name}
            </h2>
            <p className="text-sm font-medium text-[#2563EB] mb-3">{PROFILE.role}</p>
            <p className="text-xs font-mono text-zinc-600">
              {PROFILE.email} · github.com/{PROFILE.githubHandle} · linkedin.com/{PROFILE.linkedinHandle}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-zinc-500 mb-3">Summary</h3>
            <p className="text-sm leading-relaxed text-zinc-700">{PROFILE.bio}</p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-zinc-500 mb-3">Education & Journey</h3>
            <div className="space-y-5 divide-y divide-zinc-100">
              {EXPERIENCE.map((item, idx) => (
                <div key={item.period} className={idx > 0 ? 'pt-4' : ''}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                    <h4 className="font-display text-base font-bold text-zinc-900">
                      {item.role} — {item.organization}
                    </h4>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-600 mb-2">{item.summary}</p>
                  <ul className="space-y-1 text-xs text-zinc-600">
                    {item.deliverables.map((d) => (
                      <li key={d}>— {d}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-zinc-500 mb-3">Selected Projects</h3>
            <div className="space-y-3">
              {PROJECTS.map((project) => (
                <div key={project.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <span className="text-sm font-semibold text-zinc-900">{project.title}</span>
                    <span className="text-xs text-zinc-500 ml-2">({project.outcome})</span>
                  </div>
                  <span className="font-mono text-xs text-zinc-500 shrink-0">{project.year}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-zinc-500 mb-3">Skills & Foundations</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
              {SKILLS.map((skill) => (
                <p key={skill.name} className="text-sm text-zinc-700">
                  <span className="font-semibold text-zinc-900">{skill.name}</span>{' '}
                  <span className="text-xs text-zinc-500">— {skill.focus}</span>
                </p>
              ))}
            </div>
            <div className="space-y-1.5 pt-3 border-t border-zinc-100">
              {CAPABILITIES.map((cap) => (
                <p key={cap.index} className="text-xs text-zinc-600">
                  <span className="font-semibold text-zinc-800">{cap.title}:</span>{' '}
                  <span className="font-mono">{cap.tools.join(' · ')}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
