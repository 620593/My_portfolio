import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-16 border-t border-white/10 text-center font-code text-xs text-[#b9cacb] bg-[#0e0e13]/60 backdrop-blur-xl relative z-10">
      <div className="max-w-[1440px] mx-auto px-6 flex flex-col items-center space-y-6">
        {/* Brand Logo & Back to top button */}
        <div className="flex items-center gap-4">
          <button
            onClick={scrollToTop}
            className="font-bold text-[#00f0ff] tracking-tighter text-2xl hover:scale-110 transition-transform cursor-pointer"
          >
            {PERSONAL_INFO.handle}
          </button>
        </div>

        {/* Section Links */}
        <div className="flex flex-wrap justify-center gap-8 text-[#b9cacb] uppercase text-[11px] tracking-widest">
          <a href="#about" className="hover:text-[#00f0ff] transition-colors">
            About
          </a>
          <a href="#experience" className="hover:text-[#00f0ff] transition-colors">
            Projects
          </a>
          <a href="#education" className="hover:text-[#00f0ff] transition-colors">
            Education
          </a>
          <a href="#skills" className="hover:text-[#00f0ff] transition-colors">
            Arsenal
          </a>
          <a href="#leadership" className="hover:text-[#00f0ff] transition-colors">
            Leadership
          </a>
          <a href="#achievements" className="hover:text-[#00f0ff] transition-colors">
            Validation
          </a>
        </div>

        {/* Contact & Social Links */}
        <div className="flex flex-wrap justify-center items-center gap-6 text-[#00dbe9] text-xs pt-2">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00f0ff] hover:underline flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">code</span>
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00f0ff] hover:underline flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">link</span>
            LinkedIn
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:text-[#00f0ff] hover:underline flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">mail</span>
            {PERSONAL_INFO.email}
          </a>
          <a
            href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
            className="hover:text-[#00f0ff] hover:underline flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">call</span>
            {PERSONAL_INFO.phone}
          </a>
        </div>

        {/* Copyright */}
        <div className="space-y-1 pt-4 border-t border-white/5 w-full max-w-xl">
          <p className="tracking-widest uppercase text-[10px] opacity-70">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. ALL RIGHTS RESERVED.
          </p>
          <p className="tracking-widest uppercase text-[10px] text-[#00dbe9] font-bold">
            NEURAL AI ARCHITECTURE &lt;/&gt;
          </p>
        </div>
      </div>
    </footer>
  );
};

