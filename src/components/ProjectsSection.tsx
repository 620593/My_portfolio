import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string>('ALL');

  const categories = ['ALL', 'GENAI & AGENTIC', 'DEEP LEARNING', 'VECTOR SEARCH'];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (selectedFilter === 'ALL') return true;
    if (selectedFilter === 'GENAI & AGENTIC') return project.tags.some(t => ['LangGraph', 'Multi-Agent', 'LLMs', 'Groq LLMs', 'Groq LLaMA 3.3', 'RAG Pipeline'].includes(t));
    if (selectedFilter === 'DEEP LEARNING') return project.tags.some(t => ['PyTorch', 'CRNN', 'CNN', 'BiLSTM'].includes(t));
    if (selectedFilter === 'VECTOR SEARCH') return project.tags.some(t => ['FAISS', 'ResNet-50', 'Vector Search', 'Qdrant Cloud', 'BM25'].includes(t));
    return true;
  });

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'A' || target.closest('a') || target.tagName === 'BUTTON' || target.closest('button')) return;
    setExpandedId(expandedId === id ? null : id);
  };

  const getBadgeColor = (type: Project['badgeType']) => {
    switch (type) {
      case 'purple':
        return {
          iconBg: 'bg-[#6f00be]/15 text-[#ddb7ff]',
          titleHover: 'group-hover:text-[#ddb7ff]',
          subtitle: 'text-[#ddb7ff]/80',
          link: 'text-[#ddb7ff]',
        };
      case 'pink':
        return {
          iconBg: 'bg-[#ffb0cd]/15 text-[#ffb0cd]',
          titleHover: 'group-hover:text-[#ffb0cd]',
          subtitle: 'text-[#ffb0cd]/80',
          link: 'text-[#ffb0cd]',
        };
      case 'cyan':
      default:
        return {
          iconBg: 'bg-[#00dbe9]/15 text-[#00f0ff]',
          titleHover: 'group-hover:text-[#00f0ff]',
          subtitle: 'text-[#00dbe9]/80',
          link: 'text-[#00dbe9]',
        };
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
      id="experience"
      className="py-24 md:py-36 px-6 md:px-20 max-w-[1440px] mx-auto relative my-12 z-10 scroll-mt-24"
    >
      {/* Background Section Number */}
      <div className="absolute right-0 -top-12 font-display text-[20vw] md:text-[25vw] leading-none outline-text opacity-[0.03] pointer-events-none -z-10 font-bold select-none">
        02
      </div>

      {/* Header and Interactive Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-[#00dbe9]" />
            <span className="font-code text-xs text-[#00dbe9] uppercase tracking-[0.3em] font-bold">
              PROJECT REPOSITORY
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl text-[#e4e1e9] font-bold">
            Neural <span className="gradient-text">Constellations</span>
          </h2>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap gap-2 font-code text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-4 py-2 rounded-full border transition-all cursor-pointer font-semibold ${
                selectedFilter === cat
                  ? 'bg-[#00dbe9] text-[#00363a] border-[#00dbe9] shadow-lg shadow-[#00dbe9]/20'
                  : 'bg-white/5 text-[#b9cacb] border-white/10 hover:border-white/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid (items-start ensures cards don't stretch sibling height when expanded) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-start">
        {filteredProjects.map((project, idx) => {
          const colors = getBadgeColor(project.badgeType);
          const isExpanded = expandedId === project.id;

          return (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={(e) => toggleExpand(project.id, e)}
              className="glass-panel p-6 md:p-8 rounded-3xl liquid-border group cursor-pointer relative overflow-hidden transition-all duration-300 hover:border-[#00f0ff]/40 shadow-xl self-start"
            >
              {/* 3D WebGL Project Image Banner */}
              {project.image && (
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-6 border border-white/10 group-hover:border-[#00f0ff]/40 transition-colors shadow-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95 contrast-105 group-hover:brightness-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-black/20 to-transparent opacity-80" />

                  {/* 3D WebGL Badge Indicator */}
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#00f0ff]/30 flex items-center gap-2 font-code text-[10px] text-[#00f0ff] font-bold">
                    <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-ping" />
                    3D / WebGL Spec
                  </div>
                </div>
              )}

              <div>
                {/* Header with Icon and Version Badge */}
                <div className="flex justify-between items-start mb-6">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${colors.iconBg} group-hover:scale-110 transition-transform shadow-inner`}
                  >
                    <span className="material-symbols-outlined text-2xl">
                      {project.icon}
                    </span>
                  </div>
                  <span className="font-code text-[11px] uppercase tracking-widest py-1 px-3 bg-white/5 text-[#b9cacb] rounded-full border border-white/10 font-semibold">
                    {project.version}
                  </span>
                </div>

                {/* Project Titles */}
                <h3 className={`font-display text-xl md:text-2xl text-[#e4e1e9] mb-2 font-bold ${colors.titleHover} transition-colors leading-snug`}>
                  {project.title}
                </h3>
                <p className={`font-code text-xs uppercase tracking-widest mb-4 font-semibold ${colors.subtitle}`}>
                  {project.subtitle}
                </p>

                {/* Description and Details */}
                <p className="font-body text-sm text-[#b9cacb] leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Expandable Extended Details */}
                <AnimatePresence>
                  {isExpanded && project.fullDetails && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 p-4 rounded-xl bg-black/50 border border-white/10 font-body text-xs md:text-sm text-[#e4e1e9] leading-relaxed space-y-3">
                        <p className="text-[#00f0ff] font-code text-xs font-semibold">
                          ARCHITECTURE OVERVIEW:
                        </p>
                        <p>{project.fullDetails}</p>

                        {project.bullets && project.bullets.length > 0 && (
                          <ul className="list-disc list-inside space-y-1 text-xs text-[#b9cacb] pt-1">
                            {project.bullets.map((b, bIdx) => (
                              <li key={bIdx}>{b}</li>
                            ))}
                          </ul>
                        )}

                        {project.metrics && (
                          <div className="pt-2 border-t border-white/10 font-code text-xs text-[#ddb7ff] flex items-center gap-2">
                            <span className="material-symbols-outlined text-sm">auto_graph</span>
                            {project.metrics}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2 pt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/5 text-[#e4e1e9] text-[11px] font-code rounded-md border border-white/5 group-hover:border-white/15 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Action Bar */}
              <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    className={`text-xs font-code font-bold ${colors.link} hover:underline flex items-center gap-1.5 group/link cursor-pointer`}
                  >
                    ACCESS SOURCE
                    <span className="material-symbols-outlined text-[16px] group-hover/link:translate-x-0.5 transition-transform">
                      code
                    </span>
                  </button>

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-code font-bold text-[#00f0ff] hover:underline flex items-center gap-1 group/demo"
                    >
                      <span className="material-symbols-outlined text-[14px]">launch</span>
                      LIVE DEMO
                    </a>
                  )}
                </div>

                <span className="text-[11px] font-code text-[#b9cacb]/60 flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">unfold_more</span>
                  {isExpanded ? 'Collapse' : 'Expand'}
                </span>
              </div>

              {/* Ambient Glow in corner */}
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#00f0ff]/5 blur-3xl group-hover:bg-[#00f0ff]/15 transition-all duration-700 pointer-events-none" />
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
};

