import { useCallback, useEffect, useState } from 'react';
import { ChapterRail } from './components/ChapterRail';
import { CommandPalette, CommandActionItem } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './components/HeroSection';
import { MinimalAboutSection } from './components/MinimalAboutSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ResumePreviewModal } from './components/ResumePreviewModal';
import { ScrollManifesto } from './components/ScrollManifesto';
import { ScrollProgressOrb } from './components/ScrollProgressOrb';
import { TopBar } from './components/TopBar';
import { PROJECTS, ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  // Ensure any stale dark class or storage from earlier sessions is cleared
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    try {
      window.localStorage.removeItem('farhad-theme');
      window.localStorage.removeItem('portfolio-theme');
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleExecuteCommand = useCallback((item: CommandActionItem) => {
    setCommandOpen(false);
    if (item.actionType === 'navigate' && item.target) {
      const el = document.querySelector(item.target);
      el?.scrollIntoView({ behavior: 'smooth' });
    } else if (item.actionType === 'project' && item.target) {
      const found = PROJECTS.find((p) => p.id === item.target);
      if (found) setSelectedProject(found);
    } else if (item.actionType === 'action') {
      if (item.target === 'open-resume') {
        setResumeOpen(true);
      } else if (item.target === 'copy-email') {
        navigator.clipboard?.writeText('farhad.sediqi@kabuldev.af').catch(() => undefined);
      }
    }
  }, []);

  return (
    <div className="min-h-screen alabaster-atmosphere text-[#0A0F1D]">
      <div className="paper-noise-overlay fixed inset-0 pointer-events-none z-0 no-print" aria-hidden="true" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-50 focus:bg-[#0A0F1D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#D4AF6A]"
      >
        پرش به محتوای اصلی
      </a>

      <CustomCursor />
      <ChapterRail />
      <ScrollProgressOrb />

      <TopBar
        onOpenCommandPalette={() => setCommandOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <ScrollManifesto />
        <ProjectsShowcase onSelectProject={setSelectedProject} />
        <MinimalAboutSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <ContactSection />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumePreviewModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onExecuteCommand={handleExecuteCommand}
      />
    </div>
  );
}
