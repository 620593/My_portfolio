import React from 'react';
import { motion } from 'motion/react';
import { MILESTONES_DATA } from '../data/portfolioData';

export const MilestonesSection: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
      id="achievements"
      className="py-24 md:py-36 px-6 md:px-20 max-w-[1440px] mx-auto relative my-12 z-10 scroll-mt-24"
    >
      {/* Background Section Number */}
      <div className="absolute right-0 -top-12 font-display text-[20vw] md:text-[25vw] leading-none outline-text opacity-[0.03] pointer-events-none -z-10 font-bold select-none">
        04
      </div>

      <div className="flex flex-col items-center text-center mb-16">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-px bg-[#00dbe9]" />
          <span className="font-code text-xs text-[#00dbe9] uppercase tracking-[0.3em] font-bold">
            VALIDATION
          </span>
          <div className="w-12 h-px bg-[#00dbe9]" />
        </div>
        <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl text-[#e4e1e9] font-bold">
          Key <span className="gradient-text">Milestones</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {MILESTONES_DATA.map((ms, idx) => {
          const isPurple = ms.colorTheme === 'purple';
          const isPink = ms.colorTheme === 'pink';

          const theme = isPurple
            ? {
                iconBg: 'bg-[#6f00be]/15 text-[#ddb7ff]',
                badgeText: 'text-[#ddb7ff]',
                hoverBorder: 'hover:border-[#ddb7ff]/50',
              }
            : isPink
            ? {
                iconBg: 'bg-[#ffb0cd]/15 text-[#ffb0cd]',
                badgeText: 'text-[#ffb0cd]',
                hoverBorder: 'hover:border-[#ffb0cd]/50',
              }
            : {
                iconBg: 'bg-[#00dbe9]/15 text-[#00f0ff]',
                badgeText: 'text-[#00f0ff]',
                hoverBorder: 'hover:border-[#00f0ff]/50',
              };

          return (
            <motion.div
              key={ms.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className={`glass-panel p-8 md:p-10 rounded-3xl text-center liquid-border group ${theme.hoverBorder} transition-all duration-300 shadow-xl flex flex-col items-center justify-between`}
            >
              <div>
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center ${theme.iconBg} mx-auto mb-6 group-hover:rotate-12 transition-transform shadow-inner`}
                >
                  <span className="material-symbols-outlined text-4xl">
                    {ms.icon}
                  </span>
                </div>

                <h4 className="font-display text-xl text-[#e4e1e9] mb-3 font-bold">
                  {ms.title}
                </h4>

                <p className={`font-code text-xs font-bold tracking-tight mb-3 ${theme.badgeText}`}>
                  {ms.badge}
                </p>
              </div>

              <p className="font-body text-xs text-[#b9cacb]/80 leading-relaxed mt-4 pt-4 border-t border-white/5 w-full">
                {ms.subtitle}
              </p>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
};
