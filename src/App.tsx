import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MousePenguin } from './components/MousePenguin';
import { ProjectModal } from './components/ProjectModal';
import { WorkSection } from './components/WorkSection';
import { PROFILE, type ProjectItem } from './data/portfolioData';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeSection, setActiveSection] = useState<string>('work');

  useEffect(() => {
    const sections = ['work', 'experience', 'about']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="editorial-canvas min-h-screen text-[#0F172A]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <MousePenguin />
      <Header activeSection={activeSection} />

      <main id="main-content" className="relative z-10">
        <Hero />
        <WorkSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <AboutSection />
      </main>

      <footer className="relative z-10 border-t border-[#DBD7CA] bg-[#FAF8F2]/80 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="font-mono-num text-xs text-[#475569]">
            {PROFILE.name} · {PROFILE.education.location}
          </p>
          <p className="font-mono-meta text-[11px] text-[#475569]">
            STATIC BUILD · {new Date().getFullYear()}
          </p>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
