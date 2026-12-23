import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TechMarquee } from './components/TechMarquee';
import { OriginsSection } from './components/OriginsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AcademicSection } from './components/AcademicSection';
import { MilestonesSection } from './components/MilestonesSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { ContactModal } from './components/ContactModal';
import { InteractiveTerminal } from './components/InteractiveTerminal';

export default function App() {
  const [dialog, setDialog] = useState<'resume' | 'contact' | 'terminal' | null>(null);
  const close = () => setDialog(null);
  const resume = () => setDialog('resume');
  const contact = () => setDialog('contact');

  return (
    <div id="top">
      <a className="skip" href="#main">Skip to content</a>
      <Navbar onOpenResume={resume} onOpenTerminal={() => setDialog('terminal')} onContact={contact} />
      <main id="main">
        <HeroSection onContact={contact} covered={dialog !== null} />
        <TechMarquee />
        <OriginsSection />
        <ProjectsSection />
        <AcademicSection />
        <MilestonesSection />
      </main>
      <Footer />
      {dialog === 'resume' && <ResumeModal onClose={close} />}
      {dialog === 'contact' && <ContactModal onClose={close} />}
      <InteractiveTerminal isOpen={dialog === 'terminal'} onClose={close} onOpenResume={resume} onOpenLink={contact} />
    </div>
  );
}
