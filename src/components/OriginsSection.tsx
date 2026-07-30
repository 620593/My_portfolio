import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const OriginsSection: React.FC = () => {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="py-24 md:py-36 px-6 md:px-20 max-w-[1440px] mx-auto relative my-12 z-10 scroll-mt-24"
    >
      {/* Background Section Number */}
      <div className="absolute left-0 -top-12 font-display text-[20vw] md:text-[25vw] leading-none outline-text opacity-[0.03] pointer-events-none -z-10 font-bold select-none">
        01
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Column: Portrait Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <div className="glass-panel p-3 rounded-2xl relative z-10 aspect-[4/5] max-w-md mx-auto lg:max-w-none overflow-hidden group shadow-2xl border border-white/10 hover:border-[#00f0ff]/40 transition-all duration-500">
            {/* Portrait Image */}
            <img
              src={PERSONAL_INFO.profileImage || "/img.jpeg"}
              alt="Pathivada Ranjith Kumar - AI Engineer"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = "/img.jpeg";
              }}
              className="w-full h-full object-cover rounded-xl filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-70" />

            {/* Status Pill Badge at bottom */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="glass-panel py-3 px-6 rounded-full border-[#00dbe9]/30 flex items-center justify-center gap-3 bg-black/60 backdrop-blur-md">
                <span className="material-symbols-outlined text-[#00f0ff] animate-pulse text-lg">
                  hub
                </span>
                <span className="font-code text-xs tracking-[0.2em] uppercase text-[#e4e1e9] font-semibold">
                  {PERSONAL_INFO.status}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Bio Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:col-span-7 lg:pl-8 mt-10 lg:mt-0"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-[#00dbe9]" />
            <span className="font-code text-xs text-[#00dbe9] uppercase tracking-[0.3em] font-bold">
              ABOUT ME :: AI ENGINEER
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl text-[#e4e1e9] mb-10 font-bold leading-tight">
            Engineering Intelligence, <br />
            <span className="gradient-text">Beyond the Horizon</span>
          </h2>

          <div className="glass-panel p-8 md:p-10 rounded-2xl space-y-6 font-body text-base md:text-lg text-[#b9cacb] relative border-white/10 shadow-xl">
            {/* Terminal Decorative Icon */}
            <div className="absolute -top-4 -right-4 w-10 h-10 glass-panel flex items-center justify-center rounded-lg border-[#00dbe9]/40 bg-[#131318] text-[#00dbe9] shadow-lg">
              <span className="material-symbols-outlined text-sm">terminal</span>
            </div>

            <p className="leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:text-[#00f0ff] first-letter:mr-3 first-letter:float-left first-letter:font-display">
              {PERSONAL_INFO.originsBio1}
            </p>

            <p className="leading-relaxed opacity-90">
              {PERSONAL_INFO.originsBio2}
            </p>

            {/* AI Focus Pillar Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center">
                <span className="material-symbols-outlined text-[#00f0ff] text-base block mb-1">memory</span>
                <span className="font-code text-[11px] text-[#e4e1e9] font-semibold block">Agentic AI</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center">
                <span className="material-symbols-outlined text-[#00f0ff] text-base block mb-1">database</span>
                <span className="font-code text-[11px] text-[#e4e1e9] font-semibold block">RAG & Vectors</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center">
                <span className="material-symbols-outlined text-[#00f0ff] text-base block mb-1">psychology</span>
                <span className="font-code text-[11px] text-[#e4e1e9] font-semibold block">Deep Learning</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center">
                <span className="material-symbols-outlined text-[#00f0ff] text-base block mb-1">api</span>
                <span className="font-code text-[11px] text-[#e4e1e9] font-semibold block">AI Pipelines</span>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-white/10 text-sm">
              <div className="w-10 h-10 rounded-full bg-[#00dbe9]/10 flex items-center justify-center border border-[#00dbe9]/20 text-[#00f0ff]">
                <span className="material-symbols-outlined text-lg">science</span>
              </div>
              <span className="font-code text-xs md:text-sm text-[#e4e1e9] tracking-tight font-medium">
                Designing resilient, production-ready AI software systems.
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};
