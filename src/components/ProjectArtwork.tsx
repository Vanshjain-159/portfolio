import React from 'react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectArtworkProps {
  visualType: ProjectItem['visualType'];
  title: string;
}

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({ visualType, title }) => {
  if (visualType === 'grid-engine') {
    return (
      <div
        aria-label={`${title} forecasting pipeline preview`}
        className="relative w-full h-full bg-[#F4F5F7] bg-fine-lines overflow-hidden flex items-center justify-center p-6 select-none"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.14)_0%,rgba(37,99,235,0)_70%)]"
        />
        <div className="relative w-full max-w-[490px] bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-200 bg-zinc-50/80">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-800">
              <svg width="12" height="12" viewBox="0 0 12 12" className="text-[#2563EB]" aria-hidden="true">
                <path d="M6 0.5L7.5 4.5L11.5 6L7.5 7.5L6 11.5L4.5 7.5L0.5 6L4.5 4.5Z" fill="currentColor" />
              </svg>
              <span>Python Forecasting Series · AI & DS</span>
            </div>
            <span className="font-mono text-[11px] tabular-nums text-zinc-500">MAE 0.042</span>
          </div>

          <div className="px-4 pt-3 pb-2 border-b border-zinc-100">
            <svg viewBox="0 0 380 86" className="w-full h-20" role="img" aria-label="Time-series forecast curve">
              <defs>
                <linearGradient id="forecastBand" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
                </linearGradient>
              </defs>
              <line x1="0" y1="22" x2="380" y2="22" stroke="#F4F4F5" strokeWidth="1" />
              <line x1="0" y1="50" x2="380" y2="50" stroke="#F4F4F5" strokeWidth="1" />
              <line x1="0" y1="74" x2="380" y2="74" stroke="#E4E4E7" strokeWidth="1" />
              <path
                d="M10 62 C55 58, 85 44, 130 48 C175 52, 205 28, 250 32 C295 36, 330 16, 370 14 L370 74 L10 74 Z"
                fill="url(#forecastBand)"
              />
              <path
                d="M10 62 C55 58, 85 44, 130 48 C175 52, 205 28, 250 32"
                fill="none"
                stroke="#18181B"
                strokeWidth="1.75"
              />
              <path
                d="M250 32 C295 36, 330 16, 370 14"
                fill="none"
                stroke="#2563EB"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              <circle cx="250" cy="32" r="3.5" fill="#2563EB" />
              <circle cx="370" cy="14" r="3" fill="#2563EB" />
            </svg>
          </div>

          <div className="divide-y divide-zinc-100">
            {[
              { id: '01', name: 'normalize_series(dataset) · Python', state: 'Clean', highlight: true },
              { id: '02', name: 'rolling_window_features(window=14)', state: 'Verified', highlight: false },
            ].map((row) => (
              <div key={row.id} className="flex items-center justify-between px-4 py-2 text-xs">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-[11px] text-zinc-400 tabular-nums shrink-0">{row.id}</span>
                  <span className="text-zinc-800 font-medium truncate">{row.name}</span>
                </div>
                <span
                  className={`font-mono text-[11px] shrink-0 ml-3 ${
                    row.highlight ? 'text-[#2563EB] font-medium' : 'text-zinc-500'
                  }`}
                >
                  {row.state}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'api-gateway') {
    return (
      <div
        aria-label={`${title} algorithm diagram`}
        className="relative w-full h-full bg-[#18181B] text-zinc-100 overflow-hidden flex items-center justify-center p-6 select-none"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.28)_0%,rgba(37,99,235,0)_70%)]"
        />
        <svg viewBox="0 0 360 190" className="relative w-full max-w-[360px] h-auto" role="img" aria-label="Algorithmic problem solving flow">
          <defs>
            <pattern id="smallGrid" width="18" height="18" patternUnits="userSpaceOnUse">
              <path d="M 18 0 L 0 0 0 18" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.75" />
            </pattern>
          </defs>
          <rect width="360" height="190" fill="url(#smallGrid)" />
          <circle cx="192" cy="95" r="76" fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 4" />
          <rect x="16" y="68" width="84" height="54" rx="8" fill="#27272A" stroke="#3F3F46" />
          <text x="58" y="91" textAnchor="middle" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace">
            LOGIC
          </text>
          <text x="58" y="107" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Decompose
          </text>

          <line x1="100" y1="95" x2="136" y2="95" stroke="#2563EB" strokeWidth="1.5" />
          <polygon points="136,91 143,95 136,99" fill="#2563EB" />

          <rect x="144" y="58" width="96" height="74" rx="8" fill="#2563EB" fillOpacity="0.2" stroke="#2563EB" />
          <text x="192" y="86" textAnchor="middle" fill="#93C5FD" fontSize="9" fontFamily="JetBrains Mono, monospace">
            SOLVE
          </text>
          <text x="192" y="104" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Algorithms
          </text>
          <text x="192" y="119" textAnchor="middle" fill="#BFDBFE" fontSize="9" fontFamily="JetBrains Mono, monospace">
            O(n log n)
          </text>

          <line x1="240" y1="80" x2="274" y2="56" stroke="#52525B" strokeWidth="1.25" />
          <line x1="240" y1="110" x2="274" y2="134" stroke="#52525B" strokeWidth="1.25" />

          <rect x="276" y="34" width="68" height="40" rx="6" fill="#27272A" stroke="#3F3F46" />
          <text x="310" y="58" textAnchor="middle" fill="#E4E4E7" fontSize="10" fontFamily="JetBrains Mono, monospace">
            C++ / Java
          </text>

          <rect x="276" y="116" width="68" height="40" rx="6" fill="#27272A" stroke="#3F3F46" />
          <text x="310" y="140" textAnchor="middle" fill="#E4E4E7" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Python
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-label={`${title} HTML CSS JS preview`}
      className="relative w-full h-full bg-[#F4F5F7] bg-architectural-grid overflow-hidden flex items-center justify-center p-6 select-none"
    >
      <div className="relative w-full max-w-[360px] bg-white border border-zinc-200 rounded-xl p-5 shadow-sm space-y-4">
        <div className="flex items-baseline justify-between border-b border-zinc-200 pb-3">
          <span className="font-display italic text-xl font-semibold tracking-tight text-zinc-900">
            Web Triad
          </span>
          <span className="font-mono text-[11px] text-[#2563EB] tabular-nums">DOM · CSS Grid</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 text-center font-mono text-xs">
          <div className="py-2.5 rounded-md bg-zinc-900 text-white">HTML</div>
          <div className="py-2.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-900">CSS</div>
          <div className="py-2.5 rounded-md bg-[#2563EB] text-white">JS</div>
        </div>
        <div className="flex items-center justify-between text-xs text-zinc-500 pt-1">
          <span>Structure</span>
          <span aria-hidden="true">·</span>
          <span>Styling</span>
          <span aria-hidden="true">·</span>
          <span>Interactivity</span>
        </div>
      </div>
    </div>
  );
};
