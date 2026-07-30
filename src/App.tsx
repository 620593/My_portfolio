import React, { useState } from 'react';
import { ShaderBackground } from './components/ShaderBackground';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TechMarquee } from './components/TechMarquee';
import { OriginsSection } from './components/OriginsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AcademicSection } from './components/AcademicSection';
import { MilestonesSection } from './components/MilestonesSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { EstablishLinkModal } from './components/EstablishLinkModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { Project } from './types';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isLinkOpen, setIsLinkOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="relative min-h-screen bg-[#0a0a0f] text-[#e4e1e9] scanline-overlay overflow-x-hidden selection:bg-[#00dbe9]/30 selection:text-[#00f0ff]">
      {/* Background Neural Shader Canvas */}
      <ShaderBackground />

      {/* Trailing Custom Cursor */}
      <CustomCursor />

      {/* Header Navigation */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <HeroSection onEstablishLink={() => setIsLinkOpen(true)} />
        <TechMarquee />
        <OriginsSection />
        <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />
        <AcademicSection />
        <MilestonesSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Overlays & Modals */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <EstablishLinkModal
        isOpen={isLinkOpen}
        onClose={() => setIsLinkOpen(false)}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <InteractiveTerminal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        onOpenResume={() => {
          setIsTerminalOpen(false);
          setIsResumeOpen(true);
        }}
        onOpenLink={() => {
          setIsTerminalOpen(false);
          setIsLinkOpen(true);
        }}
      />
    </div>
  );
}

