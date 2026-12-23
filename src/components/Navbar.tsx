import { motion } from 'motion/react';
import { ScrollProgress, useSiteMotion } from './Motion';
import { useRef, useState } from 'react';
import { FileText, Menu, Terminal, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const links = [
  ['About', '#about'], ['Projects', '#experience'], ['Education', '#education'],
  ['Skills', '#skills'], ['Leadership', '#leadership'], ['Achievements', '#achievements'],
];

interface NavbarProps {
  onOpenResume: () => void;
  onOpenTerminal: () => void;
  onContact: () => void;
}

export function Navbar({ onOpenResume, onOpenTerminal, onContact }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const { enabled } = useSiteMotion();
  const menu = useRef<HTMLButtonElement>(null);
  function dismiss() {
    setOpen(false);
    menu.current?.focus();
  }
  return (
    <header className="topbar">
      <nav aria-label="Main" className="wrap"
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
        onKeyDown={event => { if (open && event.key === 'Escape') dismiss(); }}>
        <a className="brand" aria-label={`${PERSONAL_INFO.handle} Home`} href="#top" onClick={() => setOpen(false)}>{PERSONAL_INFO.handle}</a>
        <div className="desktop-links">
          {links.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
        </div>
        <div className="nav-actions">
          <button className="icon" aria-label="Open terminal" title="Open terminal" onClick={() => {setOpen(false); onOpenTerminal();}}><Terminal size={20} /></button>
          <button className="btn resume" onClick={() => {setOpen(false); onOpenResume();}}><FileText size={17}/> Resume</button>
          <button ref={menu} className="icon menu" aria-label="Navigation menu" aria-controls="mobile-links"
            aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
        <motion.div id="mobile-links" hidden={!open} initial={false}
          animate={{ opacity: open ? 1 : 0, y: open || !enabled ? 0 : -10 }}>
          {links.map(([name, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{name}</a>)}
          <button onClick={() => { dismiss(); onContact(); }}>Contact</button>
        </motion.div>
      </nav>
      {enabled && <ScrollProgress />}
    </header>
  );
}
