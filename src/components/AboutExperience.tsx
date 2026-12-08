import React, { useState } from 'react';
import { Braces, ChevronDown, Code2, Cpu, GitBranch, Layers, Terminal, Workflow } from 'lucide-react';
import { CAPABILITIES, EXPERIENCE, SKILLS, type SkillItem } from '../data/portfolio';

const SkillIcon: React.FC<{ name: SkillItem['name'] }> = ({ name }) => {
  const cls = 'w-4 h-4 text-[#2563EB] shrink-0';
  switch (name) {
    case 'HTML':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'CSS':
      return <Layers className={cls} aria-hidden="true" />;
    case 'JavaScript':
      return <Braces className={cls} aria-hidden="true" />;
    case 'C++':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'Python':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'Java':
      return <GitBranch className={cls} aria-hidden="true" />;
    case 'Problem Solving':
      return <Workflow className={cls} aria-hidden="true" />;
    default:
      return <Code2 className={cls} aria-hidden="true" />;
  }
};

export const AboutExperience: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  return (
    <>
      <section id="about" className="relative py-20 border-t border-zinc-200 bg-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.05)_0%,rgba(37,99,235,0)_70%)]"
        />

        <div className="relative max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono text-xs text-[#2563EB]">02</span>
                <span aria-hidden="true" className="w-6 h-px bg-[#2563EB]/40" />
                <p className="text-sm font-medium text-[#2563EB]">About & Skills</p>
              </div>
              <h2
                className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900 mb-5"
                style={{ textWrap: 'balance' }}
              >
                School of Data Science and Forecasting —{' '}
                <span className="italic font-medium">Integrated M.Tech</span> in AI & DS.
              </h2>
              <p className="text-[15px] leading-[1.7] text-zinc-600 mb-4">
                As an Integrated M.Tech student specializing in Artificial Intelligence & Data Science, I focus on building a solid foundation in logical problem solving, algorithmic thinking, and modern web engineering.
              </p>
              <p className="text-[15px] leading-[1.7] text-zinc-600 mb-8">
                Whether writing C++, Python, and Java programs or structuring interactive websites with HTML, CSS, and JavaScript, I aim for clarity, correctness, and clean craftsmanship.
              </p>

              <div className="border-t border-zinc-200 pt-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs font-semibold text-zinc-500">Core Skills Matrix</h3>
                  <span className="font-mono text-[11px] text-zinc-400 tabular-nums">7 Disciplines</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-zinc-200 rounded-xl overflow-hidden shadow-xs">
                  {SKILLS.map((skill, idx) => (
                    <div
                      key={skill.name}
                      className="group p-4 border-r border-b border-zinc-200 bg-[#FAFAFA] hover:bg-white transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <SkillIcon name={skill.name} />
                        <span className="font-mono text-[10px] text-zinc-400 tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-zinc-900 group-hover:text-[#2563EB] transition-colors">
                        {skill.name}
                      </div>
                      <div className="text-xs text-zinc-500 mt-0.5">{skill.focus}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-zinc-200 border-y border-zinc-200 self-start">
              {CAPABILITIES.map((cap) => (
                <div key={cap.index} className="py-7">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2.5">
                    <h3 className="font-display text-xl font-semibold text-zinc-900">
                      <span className="font-mono text-sm font-medium text-[#2563EB] mr-3 tabular-nums">
                        {cap.index}
                      </span>
                      {cap.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-600 mb-3">
                    {cap.description}
                  </p>
                  <p className="text-xs font-mono text-zinc-500">
                    {cap.tools.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="py-20 border-t border-zinc-200 bg-[#FAFAFA] bg-architectural-grid">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-[#2563EB]">03</span>
              <span aria-hidden="true" className="w-6 h-px bg-[#2563EB]/40" />
              <p className="text-sm font-medium text-[#2563EB]">Education & Journey</p>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900">
              Academic <span className="italic font-medium">path</span> and engineering foundations
            </h2>
          </div>

          <div className="divide-y divide-zinc-200 border border-zinc-200 bg-white rounded-2xl overflow-hidden shadow-xs">
            {EXPERIENCE.map((item, idx) => {
              const isOpen = expandedIndex === idx;
              return (
                <div key={item.period} className="transition-colors">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedIndex(isOpen ? -1 : idx)}
                    className="w-full text-left px-6 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-zinc-50/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 flex-1 items-baseline">
                      <span className="md:col-span-3 font-mono text-xs font-medium text-[#2563EB] tabular-nums">
                        {item.period}
                      </span>
                      <div className="md:col-span-5">
                        <h3 className="font-display text-lg font-semibold text-zinc-900">
                          {item.role}
                        </h3>
                      </div>
                      <div className="md:col-span-4 text-sm text-zinc-600">
                        <span>{item.organization}</span>
                        <span aria-hidden="true" className="mx-1.5 text-zinc-300">
                          ·
                        </span>
                        <span>{item.location}</span>
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#2563EB]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 md:grid md:grid-cols-12 md:gap-6 border-t border-zinc-100 bg-zinc-50/40">
                      <div className="hidden md:block md:col-span-3" />
                      <div className="md:col-span-9 space-y-3 pt-3">
                        <p className="text-sm leading-relaxed text-zinc-700">{item.summary}</p>
                        <ul className="space-y-1.5 text-sm text-zinc-600">
                          {item.deliverables.map((del) => (
                            <li key={del} className="flex items-start gap-2.5">
                              <span aria-hidden="true" className="text-[#2563EB] font-mono text-xs mt-1">
                                —
                              </span>
                              <span>{del}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
