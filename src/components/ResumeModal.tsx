import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO, PROJECTS_DATA, EDUCATION_DATA, SKILL_CATEGORIES, LEADERSHIP_DATA, MILESTONES_DATA } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  const handleCopySummary = () => {
    const resumeText = `
${PERSONAL_INFO.name}
${PERSONAL_INFO.location}
Phone: ${PERSONAL_INFO.phone} | Email: ${PERSONAL_INFO.email}
GitHub: ${PERSONAL_INFO.github} | LinkedIn: ${PERSONAL_INFO.linkedin}

PROFILE / CAREER OBJECTIVE:
${PERSONAL_INFO.profileObjective}

SKILLS & COMPETENCIES:
${SKILL_CATEGORIES.map(s => `• ${s.category}: ${s.skills.join(', ')}`).join('\n')}

EDUCATION:
${EDUCATION_DATA.map(e => `${e.title} — ${e.institution} (${e.period}) [${e.grade}]`).join('\n')}

PROJECTS:
${PROJECTS_DATA.map(p => `${p.title} (${p.subtitle})\nLink: ${p.githubUrl}\n${p.bullets?.map(b => `  • ${b}`).join('\n')}`).join('\n\n')}

LEADERSHIP & ACTIVITIES:
${LEADERSHIP_DATA.map(l => `${l.role} — ${l.organization} (${l.period})\n${l.bullets?.map(b => `  • ${b}`).join('\n')}`).join('\n')}

ACHIEVEMENTS:
${MILESTONES_DATA.map(m => `• ${m.title} — ${m.badge}: ${m.subtitle}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(resumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel w-full max-w-4xl max-h-[90vh] rounded-3xl border border-[#00dbe9]/40 flex flex-col overflow-hidden shadow-2xl relative"
          >
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-white/10 flex justify-between items-center bg-[#131318]/90">
              <div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#00f0ff]">description</span>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-[#e4e1e9]">
                    CURRICULUM VITAE :: PATHIVADA RANJITH KUMAR
                  </h3>
                </div>
                <p className="font-code text-xs text-[#00dbe9] mt-1">
                  PATHIVADA_RANJITH_KUMAR_RESUME.PDF
                </p>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full border border-white/10 text-[#b9cacb] hover:text-[#00f0ff] hover:bg-white/5 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-2xl">close</span>
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 md:p-10 overflow-y-auto space-y-8 font-body text-sm text-[#b9cacb]">
              {/* Top Contact Banner */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-[#00dbe9]/10 via-[#6f00be]/10 to-transparent border border-[#00dbe9]/20 flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div className="space-y-1">
                  <h2 className="font-display text-2xl text-[#e4e1e9] font-bold">
                    {PERSONAL_INFO.name}
                  </h2>
                  <p className="font-code text-xs text-[#00f0ff] font-semibold">
                    {PERSONAL_INFO.title} • {PERSONAL_INFO.location}
                  </p>
                  <div className="font-code text-xs text-[#b9cacb]/80 flex flex-wrap gap-x-4 gap-y-1 pt-1">
                    <span>📞 {PERSONAL_INFO.phone}</span>
                    <span>✉️ {PERSONAL_INFO.email}</span>
                  </div>
                  <div className="font-code text-xs text-[#00dbe9] flex flex-wrap gap-x-4 gap-y-1 pt-1">
                    <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      GitHub: {PERSONAL_INFO.github.replace('https://', '')}
                    </a>
                    <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      LinkedIn: {PERSONAL_INFO.linkedin.replace('https://', '')}
                    </a>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleCopySummary}
                    className="font-code text-xs px-4 py-2 rounded-lg border border-[#00dbe9]/40 bg-[#00dbe9]/10 text-[#00f0ff] hover:bg-[#00dbe9] hover:text-[#00363a] font-bold transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-sm">
                      {copied ? 'check' : 'content_copy'}
                    </span>
                    {copied ? 'COPIED TO CLIPBOARD' : 'COPY SUMMARY'}
                  </button>
                </div>
              </div>

              {/* Profile / Career Objective */}
              <div className="p-5 rounded-xl bg-white/5 border border-white/5 space-y-2">
                <h4 className="font-code text-xs text-[#00dbe9] uppercase tracking-widest font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">person</span>
                  PROFILE / CAREER OBJECTIVE
                </h4>
                <p className="text-xs leading-relaxed text-[#e4e1e9]">
                  {PERSONAL_INFO.profileObjective}
                </p>
              </div>

              {/* Skills & Competencies */}
              <div>
                <h4 className="font-code text-xs text-[#00dbe9] uppercase tracking-widest font-bold mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">construction</span>
                  SKILLS & COMPETENCIES
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {SKILL_CATEGORIES.map((cat, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/5">
                      <span className="font-code text-[11px] text-[#00f0ff] font-bold block mb-1.5">
                        • {cat.category}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.skills.map((skill) => (
                          <span key={skill} className="text-[11px] font-code px-2 py-0.5 bg-black/40 text-[#b9cacb] rounded">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <h4 className="font-code text-xs text-[#00dbe9] uppercase tracking-widest font-bold mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">school</span>
                  EDUCATION
                </h4>
                <div className="space-y-4">
                  {EDUCATION_DATA.map((e, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/5 flex justify-between items-start">
                      <div>
                        <h5 className="font-bold text-[#e4e1e9]">{e.institution}</h5>
                        <p className="text-xs text-[#00f0ff] font-semibold">{e.title}</p>
                        {e.description && (
                          <p className="text-xs text-[#b9cacb]/80 mt-1">{e.description}</p>
                        )}
                      </div>
                      <div className="text-right whitespace-nowrap ml-4">
                        <span className="font-code text-xs text-[#00f0ff] font-bold block">{e.grade}</span>
                        <p className="font-code text-[11px] text-[#b9cacb]/60">{e.period}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Projects */}
              <div>
                <h4 className="font-code text-xs text-[#00dbe9] uppercase tracking-widest font-bold mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">code</span>
                  PROJECTS
                </h4>
                <div className="space-y-4">
                  {PROJECTS_DATA.map((p) => (
                    <div key={p.id} className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1">
                        <h5 className="font-bold text-[#e4e1e9] text-base">{p.title} — <span className="text-[#00dbe9] text-xs font-code font-normal">{p.subtitle}</span></h5>
                        {p.githubUrl && (
                          <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="font-code text-[11px] text-[#00f0ff] hover:underline flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">link</span> {p.githubUrl.replace('https://', '')}
                          </a>
                        )}
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-xs text-[#b9cacb] pl-1">
                        {p.bullets?.map((b, bIdx) => (
                          <li key={bIdx} className="leading-relaxed">{b}</li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {p.tags.map(t => (
                          <span key={t} className="text-[10px] font-code px-2 py-0.5 bg-black/40 text-[#b9cacb] rounded">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Leadership & Activities */}
              <div>
                <h4 className="font-code text-xs text-[#00dbe9] uppercase tracking-widest font-bold mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">groups</span>
                  LEADERSHIP & ACTIVITIES
                </h4>
                <div className="space-y-3">
                  {LEADERSHIP_DATA.map((l) => (
                    <div key={l.id} className="p-4 rounded-xl bg-white/5 border border-white/5 flex justify-between items-start">
                      <div>
                        <h5 className="font-bold text-[#e4e1e9]">{l.role} — <span className="text-[#00f0ff] text-xs font-normal">{l.organization}</span></h5>
                        {l.bullets?.map((b, bIdx) => (
                          <p key={bIdx} className="text-xs text-[#b9cacb] mt-1">• {b}</p>
                        ))}
                      </div>
                      <span className="font-code text-[11px] text-[#b9cacb]/60 whitespace-nowrap ml-4">{l.period}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h4 className="font-code text-xs text-[#00dbe9] uppercase tracking-widest font-bold mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">military_tech</span>
                  ACHIEVEMENTS
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {MILESTONES_DATA.map((m) => (
                    <div key={m.id} className="p-3.5 rounded-lg bg-white/5 border border-white/5 flex items-center gap-3">
                      <span className="material-symbols-outlined text-[#00f0ff]">{m.icon}</span>
                      <div>
                        <p className="font-bold text-xs text-[#e4e1e9]">{m.title} — <span className="text-[#00f0ff]">{m.badge}</span></p>
                        <p className="text-[11px] text-[#b9cacb]/80">{m.subtitle}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-white/10 bg-[#131318]/90 flex justify-between items-center">
              <span className="font-code text-xs text-[#b9cacb]/60">
                SYSTEM STATUS: NOMINAL
              </span>
              <button
                onClick={onClose}
                className="font-code text-xs px-6 py-2.5 rounded-full bg-white/10 text-[#e4e1e9] hover:bg-white/20 transition-colors font-bold cursor-pointer"
              >
                CLOSE WINDOW
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

