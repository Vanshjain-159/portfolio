import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { METRICS, PROFILE } from '../data/portfolio';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-16 md:pt-16 md:pb-20 bg-architectural-grid"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.09)_0%,rgba(37,99,235,0)_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(24,24,27,0.05)_0%,rgba(24,24,27,0)_70%)]"
      />

      <div className="relative max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                  className="text-[#2563EB] shrink-0"
                >
                  <path
                    d="M9 1L11.1 6.9L17 9L11.1 11.1L9 17L6.9 11.1L1 9L6.9 6.9L9 1Z"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    fill="currentColor"
                    fillOpacity="0.12"
                  />
                </svg>
                <p className="text-sm font-medium text-zinc-600">{PROFILE.role}</p>
              </div>

              <h1
                className="font-display font-semibold tracking-tight text-zinc-900 leading-[1.06] mb-6"
                style={{ fontSize: 'clamp(2.4rem, 4.4vw, 3.9rem)', textWrap: 'balance' }}
              >
                Building strong foundations in{' '}
                <span className="italic font-medium text-[#2563EB]">AI, data science</span>, and
                modern web engineering.
              </h1>

              <div className="flex items-center gap-4 mb-6" aria-hidden="true">
                <div className="h-px w-16 bg-[#2563EB]/60" />
                <svg width="10" height="10" viewBox="0 0 10 10" className="text-zinc-400">
                  <rect
                    x="5"
                    y="0.5"
                    width="6.36"
                    height="6.36"
                    transform="rotate(45 5 0.5)"
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="1"
                  />
                </svg>
                <div className="h-px flex-1 max-w-[140px] bg-zinc-200" />
              </div>

              <p className="text-base md:text-[17px] leading-[1.7] text-zinc-600 max-w-xl mb-8">
                {PROFILE.bio}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-all duration-150 hover:-translate-y-0.5 shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 min-h-[44px]"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-zinc-900 bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg transition-all duration-150 hover:-translate-y-0.5 shadow-xs whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 min-h-[44px]"
              >
                <FileText className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                <span>View Resume</span>
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex relative pt-3 pr-3 pb-3">
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 bottom-6 left-6 rounded-2xl border border-[#2563EB]/30 bg-white/60 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -top-1.5 right-6 font-mono text-[10px] text-[#2563EB]/70 select-none"
            >
              +
            </div>
            <div
              aria-hidden="true"
              className="absolute bottom-1 -left-1.5 font-mono text-[10px] text-zinc-400 select-none"
            >
              +
            </div>

            <div className="relative w-full min-h-[380px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-zinc-200 bg-[#ECECEC] shadow-md">
              {!imgError ? (
                <img
                  src={PROFILE.portraitPath}
                  alt="Portrait of Vansh Jain"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-zinc-100 to-zinc-200">
                  <span className="font-display text-4xl font-bold text-zinc-800 mb-2">VJ</span>
                  <span className="text-sm font-medium text-zinc-600">{PROFILE.name}</span>
                </div>
              )}

              <div
                aria-hidden="true"
                className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/70 bg-white/80 backdrop-blur-xs flex items-center justify-center shadow-xs"
              >
                <span className="font-display text-xs font-semibold italic text-zinc-900">VJ</span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                <p className="font-display text-base font-semibold text-white">{PROFILE.name}</p>
                <p className="text-xs text-zinc-200">{PROFILE.availability}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 border border-zinc-200 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 bg-white/95 backdrop-blur-xs rounded-2xl shadow-xs overflow-hidden">
          {METRICS.map((metric, idx) => (
            <div key={metric.label} className="relative p-6">
              <span
                aria-hidden="true"
                className="absolute top-4 right-5 font-mono text-[10px] text-zinc-300 tabular-nums"
              >
                0{idx + 1}
              </span>
              <div className="font-mono text-2xl md:text-3xl font-medium tracking-tight text-zinc-900 tabular-nums mb-1.5">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-zinc-900">{metric.label}</div>
              <div className="text-xs text-zinc-500 mt-0.5">{metric.context}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
