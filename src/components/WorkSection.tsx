import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All Work', 'AI & DS', 'Algorithms', 'Web'];

const MARQUEE_PHRASES = [
  'integrated m.tech ai & ds',
  'python & c++ programming',
  'java',
  'html · css · javascript',
  'logical thinking & algorithms',
];

export const WorkSection: React.FC<WorkSectionProps> = ({ onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All Work');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Work') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="work" className="pb-20">
      <div className="border-y border-zinc-200 bg-white overflow-hidden py-3.5 mb-16">
        <div className="animate-marquee text-xs font-medium text-zinc-500 tracking-wide">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {MARQUEE_PHRASES.map((phrase, idx) => (
                <React.Fragment key={`${dup}-${idx}`}>
                  <span className="px-5 whitespace-nowrap">{phrase}</span>
                  <svg
                    width="8"
                    height="8"
                    viewBox="0 0 8 8"
                    aria-hidden="true"
                    className="text-[#2563EB]/60 shrink-0"
                  >
                    <path d="M4 0L5.1 2.9L8 4L5.1 5.1L4 8L2.9 5.1L0 4L2.9 2.9Z" fill="currentColor" />
                  </svg>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-[#2563EB]">01</span>
              <span aria-hidden="true" className="w-6 h-px bg-[#2563EB]/40" />
              <p className="text-sm font-medium text-[#2563EB]">Selected Work</p>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900">
              Engineering <span className="italic font-medium">projects</span> & case studies
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 p-1 bg-zinc-100 rounded-lg border border-zinc-200 self-start md:self-auto overflow-x-auto max-w-full"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isActive
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {filteredProjects.map((project, idx) => {
            const isHeroSpan =
              (activeFilter === 'All Work' && idx === 0) || filteredProjects.length === 1;

            return (
              <article
                key={project.id}
                className={`group bg-white rounded-2xl border border-zinc-200 overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-zinc-400 hover:shadow-md ${
                  isHeroSpan ? 'lg:col-span-12' : 'lg:col-span-6'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className={`text-left w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB] ${
                    isHeroSpan
                      ? 'grid grid-cols-1 md:grid-cols-12'
                      : 'flex flex-col'
                  }`}
                >
                  <div
                    className={`overflow-hidden ${
                      isHeroSpan
                        ? 'md:col-span-6 h-64 md:h-auto md:min-h-[300px] border-b md:border-b-0 md:border-r border-zinc-200'
                        : 'w-full h-56 border-b border-zinc-200'
                    }`}
                  >
                    <ProjectArtwork visualType={project.visualType} title={project.title} />
                  </div>

                  <div
                    className={`p-6 md:p-7 flex flex-col justify-between ${
                      isHeroSpan ? 'md:col-span-6' : 'flex-1'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <div className="flex items-center gap-2 text-xs text-zinc-500 whitespace-nowrap overflow-hidden">
                          <span className="font-mono text-[#2563EB] tabular-nums shrink-0">
                            0{idx + 1}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="shrink-0">{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums shrink-0">{project.year}</span>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-zinc-400 group-hover:text-[#2563EB] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150 shrink-0"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight text-zinc-900 mb-2.5 group-hover:text-[#2563EB] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-zinc-600 mb-5">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-zinc-100 space-y-1.5">
                      <p className="text-xs font-medium text-zinc-900">{project.outcome}</p>
                      <p className="text-xs text-zinc-500 font-mono">
                        {project.stack.join(' · ')}
                      </p>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
