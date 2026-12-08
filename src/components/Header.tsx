import React from 'react';
import { PROFILE } from '../data/portfolio';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-30 bg-[#FAFAFA]/90 backdrop-blur-md border-b border-zinc-200">
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
        >
          {PROFILE.name}
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <a
            href="#work"
            className="hover:text-zinc-900 hover:underline underline-offset-4 decoration-zinc-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
          >
            Work
          </a>
          <a
            href="#about"
            className="hover:text-zinc-900 hover:underline underline-offset-4 decoration-zinc-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
          >
            About
          </a>
          <a
            href="#experience"
            className="hover:text-zinc-900 hover:underline underline-offset-4 decoration-zinc-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
          >
            Education
          </a>
          <a
            href="#contact"
            className="hover:text-zinc-900 hover:underline underline-offset-4 decoration-zinc-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href="#contact"
            className="px-4 py-2 text-sm font-medium text-white bg-zinc-900 hover:bg-[#2563EB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </header>
  );
};
