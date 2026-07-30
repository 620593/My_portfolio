import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenTerminal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'ABOUT', href: '#about' },
    { name: 'PROJECTS', href: '#experience' },
    { name: 'EDUCATION', href: '#education' },
    { name: 'SKILLS', href: '#skills' },
    { name: 'LEADERSHIP', href: '#leadership' },
    { name: 'ACHIEVEMENTS', href: '#achievements' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
        scrolled
          ? 'h-20 bg-[#131318]/80 backdrop-blur-2xl border-white/10 shadow-2xl shadow-black/50'
          : 'h-24 bg-[#131318]/40 backdrop-blur-xl border-white/5'
      }`}
    >
      <div className="max-w-[1440px] mx-auto h-full px-6 md:px-20 flex justify-between items-center">
        {/* Brand Logo */}
        <a
          href="#"
          className="font-code text-2xl md:text-3xl text-[#00dbe9] font-bold tracking-tighter hover:scale-105 transition-transform flex items-center gap-2 group"
        >
          <span className="text-[#00f0ff] group-hover:drop-shadow-[0_0_10px_#00f0ff]">
            {PERSONAL_INFO.handle}
          </span>
          <span className="text-[10px] uppercase tracking-widest text-[#b9cacb] font-normal hidden sm:inline-block border border-white/10 px-2 py-0.5 rounded bg-white/5">
            AI ENGINEER
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-code text-xs uppercase tracking-[0.2em] text-[#b9cacb] hover:text-[#00dbe9] transition-colors relative group py-2"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00dbe9] group-hover:w-full transition-all duration-300 shadow-[0_0_8px_#00dbe9]" />
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={onOpenTerminal}
            title="Open AI Command Terminal"
            className="p-2.5 rounded-full border border-white/10 bg-white/5 text-[#00dbe9] hover:bg-[#00dbe9]/10 hover:border-[#00dbe9]/50 transition-all flex items-center justify-center group cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl group-hover:rotate-12 transition-transform">
              terminal
            </span>
          </button>

          <button
            onClick={onOpenResume}
            className="font-code text-xs text-[#00dbe9] border border-[#00dbe9]/40 bg-[#00dbe9]/5 px-6 py-2.5 rounded-full uppercase tracking-widest hover:bg-[#00dbe9] hover:text-[#00363a] font-bold transition-all neon-pulse-hover cursor-pointer"
          >
            RESUME_GET
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={onOpenTerminal}
            className="p-2 rounded-full border border-white/10 bg-white/5 text-[#00dbe9]"
          >
            <span className="material-symbols-outlined text-xl">terminal</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#00dbe9] p-2 rounded-lg hover:bg-white/5 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            <span className="material-symbols-outlined text-3xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed top-20 left-0 w-full bg-[#131318]/95 backdrop-blur-2xl border-b border-white/10 py-8 px-8 space-y-6 flex flex-col items-start z-50">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-code text-sm uppercase tracking-[0.2em] text-[#e4e1e9] hover:text-[#00dbe9] transition-colors w-full py-2 border-b border-white/5"
            >
              {link.name}
            </a>
          ))}

          <div className="pt-4 w-full flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full font-code text-xs text-[#00dbe9] border border-[#00dbe9]/40 bg-[#00dbe9]/10 py-3 rounded-full uppercase tracking-widest text-center font-bold"
            >
              RESUME_GET
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
