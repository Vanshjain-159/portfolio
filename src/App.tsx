import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WorkSection } from './components/WorkSection';
import { AboutExperience } from './components/AboutExperience';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { PROFILE, type ProjectItem } from './data/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#18181B]">
      <Header />

      <main className="flex-1">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <WorkSection onSelectProject={setSelectedProject} />
        <AboutExperience />
        <ContactSection />
      </main>

      <footer className="border-t border-zinc-200 bg-[#FAFAFA] py-8">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#work" className="hover:text-zinc-900 transition-colors">
              Work
            </a>
            <a href="#about" className="hover:text-zinc-900 transition-colors">
              About
            </a>
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="hover:text-zinc-900 transition-colors">
              GitHub
            </a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-zinc-900 transition-colors">
              LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-zinc-900 transition-colors">
              Email
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
