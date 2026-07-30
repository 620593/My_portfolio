import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Robot3DCanvas } from './Robot3DCanvas';

interface HeroSectionProps {
  onEstablishLink: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onEstablishLink }) => {
  const [currentPhraseIdx, setCurrentPhraseIdx] = useState(0);
  const [currentCharIdx, setCurrentCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const phrases = PERSONAL_INFO.typingPhrases;
    const currentPhrase = phrases[currentPhraseIdx];

    let timer: NodeJS.Timeout;

    if (isDeleting) {
      if (currentCharIdx > 0) {
        timer = setTimeout(() => {
          setCurrentCharIdx((prev) => prev - 1);
        }, 40);
      } else {
        setIsDeleting(false);
        setCurrentPhraseIdx((prev) => (prev + 1) % phrases.length);
      }
    } else {
      if (currentCharIdx < currentPhrase.length) {
        timer = setTimeout(() => {
          setCurrentCharIdx((prev) => prev + 1);
        }, 75);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
      }
    }

    return () => clearTimeout(timer);
  }, [currentCharIdx, currentPhraseIdx, isDeleting]);

  const displayedText = PERSONAL_INFO.typingPhrases[currentPhraseIdx].substring(0, currentCharIdx);

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center px-6 md:px-20 max-w-[1440px] mx-auto pt-32 pb-16 z-10">
      {/* Decorative background glow elements */}
      <div className="absolute left-1/4 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00f0ff]/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute right-1/4 bottom-1/4 w-[450px] h-[450px] bg-[#6f00be]/20 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Hero Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="hero-title font-display font-bold text-[#e4e1e9] tracking-tight leading-[1.05]"
          >
            I Build<br />
            <span className="gradient-text">Systems.</span>
          </motion.h1>

          {/* Dynamic Typing Title */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="h-12 flex items-center"
          >
            <p className="font-code text-lg sm:text-2xl md:text-3xl text-[#00dbe9] typing-cursor tracking-tight font-medium">
              {displayedText}
            </p>
          </motion.div>

          {/* Bio Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-body text-lg md:text-xl text-[#b9cacb] max-w-xl leading-relaxed opacity-90 pt-2"
          >
            {PERSONAL_INFO.heroBio}
          </motion.p>

          {/* Call to Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-5 pt-8"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              href="#experience"
              className="inline-flex items-center gap-3 px-8 md:px-10 py-4 md:py-5 rounded-full bg-[#00dbe9] text-[#00363a] font-code text-xs md:text-sm uppercase font-bold tracking-widest transition-colors hover:bg-[#7df4ff] neon-pulse-hover"
            >
              INSPECT ARTIFACTS
              <span className="material-symbols-outlined text-base">arrow_outward</span>
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={onEstablishLink}
              className="inline-flex items-center gap-3 px-8 md:px-10 py-4 md:py-5 rounded-full border border-white/15 text-[#e4e1e9] font-code text-xs md:text-sm uppercase tracking-widest hover:bg-white/10 hover:border-[#00dbe9]/40 transition-colors cursor-pointer"
            >
              ESTABLISH LINK
              <span className="material-symbols-outlined text-base text-[#00dbe9]">sensors</span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive 3D Three.js Cyber Robot Component */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative flex justify-center items-center"
        >
          <div className="relative w-full max-w-lg aspect-square group">
            {/* Glowing Backdrop Canvas Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#00f0ff]/25 via-[#6f00be]/35 to-transparent rounded-3xl blur-3xl group-hover:blur-[60px] transition-all duration-700 pointer-events-none" />

            {/* 3D Robot WebGL Container */}
            <div className="glass-panel p-2 rounded-3xl border border-white/15 shadow-2xl relative z-10 overflow-hidden group-hover:border-[#00f0ff]/50 transition-colors duration-500 bg-[#0d0d12]/90 w-full h-full min-h-[380px] sm:min-h-[440px] flex flex-col">
              {/* Window Header */}
              <div className="px-4 py-2.5 bg-[#131318] rounded-t-2xl border-b border-white/10 flex items-center justify-between font-code text-[11px] text-[#00f0ff]">
                <div className="flex gap-1.5 items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  <span className="ml-2 text-[#b9cacb]/70 text-[10px]">AI_AGENT_CORE.3js</span>
                </div>
                <span className="text-[10px] bg-[#00dbe9]/10 px-2.5 py-0.5 rounded-full border border-[#00dbe9]/30 text-[#00f0ff] font-bold">
                  Interactive 3D WebGL
                </span>
              </div>

              {/* Three.js Canvas Render Container */}
              <div className="relative flex-1 rounded-b-2xl overflow-hidden min-h-[340px]">
                <Robot3DCanvas />

                {/* Floating Holographic Tech Badges */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-4 left-4 glass-panel px-3 py-1.5 rounded-xl border border-[#00dbe9]/40 bg-black/70 backdrop-blur-md font-code text-[11px] text-[#00f0ff] flex items-center gap-1.5 shadow-lg pointer-events-none"
                >
                  <span className="material-symbols-outlined text-sm text-[#00f0ff]">smart_toy</span>
                  AI Robot Agent
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute bottom-4 right-4 glass-panel px-3 py-1.5 rounded-xl border border-[#ffb0cd]/40 bg-black/70 backdrop-blur-md font-code text-[11px] text-[#ffb0cd] flex items-center gap-1.5 shadow-lg pointer-events-none"
                >
                  <span className="material-symbols-outlined text-sm text-[#ffb0cd]">hub</span>
                  LangGraph Core
                </motion.div>

                <motion.div
                  animate={{ x: [0, 6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute bottom-4 left-4 glass-panel px-3 py-1.5 rounded-xl border border-[#ddb7ff]/40 bg-black/70 backdrop-blur-md font-code text-[11px] text-[#ddb7ff] flex items-center gap-1.5 shadow-lg pointer-events-none"
                >
                  <span className="material-symbols-outlined text-sm text-[#ddb7ff]">speed</span>
                  Sub-Second Latency
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


