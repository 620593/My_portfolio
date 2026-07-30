import React from 'react';
import { motion } from 'motion/react';
import { EDUCATION_DATA, SKILL_CATEGORIES, LEADERSHIP_DATA } from '../data/portfolioData';

export const AcademicSection: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* ========================================================================= */}
      {/* SECTION 1: ACADEMIC LOG (EDUCATION) */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        id="education"
        className="py-20 md:py-28 px-6 md:px-20 max-w-[1440px] mx-auto relative z-10 scroll-mt-24"
      >
        {/* Background Section Number */}
        <div className="absolute left-0 -top-10 font-display text-[20vw] md:text-[25vw] leading-none outline-text opacity-[0.03] pointer-events-none -z-10 font-bold select-none">
          03
        </div>

        {/* Section Title */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-[#00dbe9]" />
            <span className="font-code text-xs text-[#00dbe9] uppercase tracking-[0.3em] font-bold">
              KNOWLEDGE BASE
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl text-[#e4e1e9] font-bold">
            Academic <span className="gradient-text">Log</span>
          </h2>
        </div>

        {/* Full-width 2-column Grid for Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EDUCATION_DATA.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -6 }}
              className="glass-panel p-8 rounded-3xl liquid-border hover:border-[#00f0ff]/40 transition-all flex flex-col justify-between shadow-xl group"
            >
              <div>
                {/* Period Pill & Icon */}
                <div className="flex justify-between items-center mb-6">
                  <span
                    className={`font-code text-xs tracking-[0.2em] py-1 px-3.5 rounded-full border font-semibold ${
                      edu.status === 'active'
                        ? 'bg-[#00dbe9]/10 text-[#00f0ff] border-[#00dbe9]/40'
                        : 'bg-white/5 text-[#b9cacb] border-white/10'
                    }`}
                  >
                    {edu.period}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#00f0ff] group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-xl">
                      {edu.icon}
                    </span>
                  </div>
                </div>

                {/* Degree & Institution */}
                <h3 className="font-display text-2xl text-[#e4e1e9] font-bold mb-2 group-hover:text-[#00f0ff] transition-colors">
                  {edu.title}
                </h3>
                <p className="font-body text-sm text-[#00dbe9] font-semibold mb-4">
                  {edu.institution}
                </p>

                {/* Description */}
                {edu.description && (
                  <p className="font-body text-xs sm:text-sm text-[#b9cacb]/80 leading-relaxed mb-6">
                    {edu.description}
                  </p>
                )}
              </div>

              {/* Grade Badge */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="font-code text-xs text-[#b9cacb]/60 uppercase tracking-wider">
                  Academic Evaluation
                </span>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#00dbe9]/10 rounded-xl border border-[#00dbe9]/30">
                  <span className="material-symbols-outlined text-xs text-[#00f0ff]">verified</span>
                  <span className="font-code text-xs font-bold text-[#00f0ff]">
                    {edu.grade}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* SECTION 2: TECHNICAL ARSENAL (SKILLS) */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        id="skills"
        className="py-20 md:py-28 px-6 md:px-20 max-w-[1440px] mx-auto relative z-10 scroll-mt-24"
      >
        {/* Background Section Number */}
        <div className="absolute right-0 -top-10 font-display text-[20vw] md:text-[25vw] leading-none outline-text opacity-[0.03] pointer-events-none -z-10 font-bold select-none">
          04
        </div>

        {/* Section Title */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-[#00dbe9]" />
            <span className="font-code text-xs text-[#00dbe9] uppercase tracking-[0.3em] font-bold">
              TECHNICAL ARSENAL
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl text-[#e4e1e9] font-bold">
            Technical <span className="gradient-text">Core</span>
          </h2>
        </div>

        {/* Multi-column Grid for Skill Categories (3 columns on desktop for balanced layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const themeColors =
              cat.colorTheme === 'purple'
                ? { title: 'text-[#ddb7ff]', border: 'hover:border-[#ddb7ff]/40', badge: 'hover:border-[#ddb7ff]/40 hover:text-[#ddb7ff]' }
                : cat.colorTheme === 'pink'
                ? { title: 'text-[#ffb0cd]', border: 'hover:border-[#ffb0cd]/40', badge: 'hover:border-[#ffb0cd]/40 hover:text-[#ffb0cd]' }
                : { title: 'text-[#00dbe9]', border: 'hover:border-[#00dbe9]/40', badge: 'hover:border-[#00f0ff]/40 hover:text-[#00f0ff]' };

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className={`glass-panel p-6 md:p-8 rounded-3xl group liquid-border ${themeColors.border} transition-all shadow-xl flex flex-col justify-between`}
              >
                <div>
                  <h4 className={`font-code ${themeColors.title} mb-6 uppercase text-xs md:text-sm tracking-[0.2em] font-bold flex items-center justify-between pb-3 border-b border-white/5`}>
                    <span>{cat.category}</span>
                    <span className="material-symbols-outlined text-base opacity-60">memory</span>
                  </h4>

                  <div className="flex flex-wrap gap-2.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-3 py-1.5 rounded-lg bg-white/5 text-[#b9cacb] font-code text-xs border border-white/5 transition-all hover:bg-white/10 ${themeColors.badge}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* SECTION 3: LEADERSHIP & ACTIVITIES */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        id="leadership"
        className="py-20 md:py-28 px-6 md:px-20 max-w-[1440px] mx-auto relative z-10 scroll-mt-24"
      >
        {/* Background Section Number */}
        <div className="absolute left-0 -top-10 font-display text-[20vw] md:text-[25vw] leading-none outline-text opacity-[0.03] pointer-events-none -z-10 font-bold select-none">
          05
        </div>

        {/* Section Title */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-[#00dbe9]" />
            <span className="font-code text-xs text-[#00dbe9] uppercase tracking-[0.3em] font-bold">
              COMMUNITY & INITIATIVES
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl text-[#e4e1e9] font-bold">
            Leadership & <span className="gradient-text">Activities</span>
          </h2>
        </div>

        {/* Grid for Leadership Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {LEADERSHIP_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -6 }}
              className="glass-panel p-8 rounded-3xl liquid-border hover:border-[#00f0ff]/40 transition-all flex flex-col justify-between shadow-xl group"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#00dbe9]/10 border border-[#00dbe9]/30 flex items-center justify-center text-[#00f0ff] group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-2xl">
                      {item.icon || 'groups'}
                    </span>
                  </div>
                  <span className="font-code text-xs text-[#00f0ff] bg-white/5 py-1 px-3.5 rounded-full border border-white/10 font-bold">
                    {item.period}
                  </span>
                </div>

                <h3 className="font-display text-2xl text-[#e4e1e9] font-bold mb-2 group-hover:text-[#00f0ff] transition-colors">
                  {item.role}
                </h3>
                <p className="font-code text-xs uppercase tracking-widest text-[#00dbe9] font-semibold mb-4">
                  {item.organization}
                </p>

                {item.description && (
                  <p className="font-body text-sm text-[#b9cacb] leading-relaxed mb-4">
                    {item.description}
                  </p>
                )}

                {item.bullets && item.bullets.length > 0 && (
                  <ul className="list-disc list-inside space-y-1.5 text-xs text-[#b9cacb]/80 pt-2 border-t border-white/5">
                    {item.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
};

