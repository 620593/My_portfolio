import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { SectionTitle } from './SectionTitle';
import { ease, useSiteMotion } from './Motion';

const filters = {
  'All': [],
  'GenAI & Agentic': ['LangGraph', 'Multi-Agent', 'LLMs'],
  'Deep Learning': ['PyTorch', 'CRNN', 'CNN', 'BiLSTM'],
  'Vector Search': ['FAISS', 'ResNet-50', 'Vector Search', 'Qdrant Cloud', 'BM25'],
  'Voice': ['Speech Recognition'],
};

export function ProjectsSection() {
  const { enabled } = useSiteMotion();
  const [filter, setFilter] = useState<keyof typeof filters>('All');
  const [expanded, setExpanded] = useState<string | null>(null);
  const tags: string[] = filters[filter];
  const projects = PROJECTS_DATA.filter(p => !tags.length || p.tags.some(t => tags.includes(t)));

  return (
    <section className="wrap section" id="experience">
      <SectionTitle label="Projects" title="Neural" accent="Constellations" />
      <div role="group" aria-label="Filter projects" className="filters">
        {(Object.keys(filters) as (keyof typeof filters)[]).map(name => (
          <motion.button key={name} aria-pressed={name === filter} whileTap={enabled ? { scale: 0.96 } : undefined}
            onClick={() => { setFilter(name); setExpanded(null); }}>
            {enabled && name === filter && <motion.span aria-hidden="true" className="filter-fill" layoutId="selected-filter" />}
            {name}
          </motion.button>
        ))}
      </div>
      <p role="status" className="sr-only">{projects.length} {projects.length === 1 ? 'project' : 'projects'} shown</p>
      <div className="card-grid">
        <AnimatePresence mode="popLayout">
          {projects.map((p, index) => (
            <motion.article className="panel project" key={p.id} data-color={p.badgeType} aria-labelledby={p.id}
              layout={enabled ? 'position' : false}
              initial={enabled ? { y: 24, opacity: 0.85 } : false}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              whileHover={enabled ? { y: -4, transition: { duration: 0.22 } } : undefined}
              exit={enabled ? { opacity: 0, scale: 0.97, transition: { duration: 0.14 } } : undefined}
              transition={{ duration: enabled ? 0.38 : 0, ease, delay: enabled ? index % 2 * 0.07 : 0 }}>
              <div className="preview">
                <motion.img src={p.image} alt={p.alt} loading="lazy" decoding="async"
                  whileHover={enabled ? { scale: 1.04 } : undefined} />
              </div>
              <p className="meta">{p.subtitle}</p>
              <h3 id={p.id}>{p.title}</h3>
              <p>{p.description}</p>
              <p><strong>Approach</strong> {p.approach}</p>
              <p><strong>Outcome</strong> {p.outcome}</p>
              <div className="architecture">
                <button aria-expanded={expanded === p.id} aria-controls={p.id + '-details'}
                  onClick={() => setExpanded(expanded === p.id ? null : p.id)}>
                  Architecture <span className="sr-only">for {p.title}</span>
                  <motion.span animate={{ rotate: expanded === p.id ? 180 : 0 }}><ChevronDown size={18} /></motion.span>
                </button>
                <motion.div id={p.id + '-details'} aria-hidden={expanded !== p.id} initial={false}
                  animate={{ height: expanded === p.id ? 'auto' : 0, opacity: expanded === p.id ? 1 : 0 }}>
                  <ol>{p.architecture.map(step => <li key={step}>{step}</li>)}</ol>
                  <ul className="tags">{p.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
                </motion.div>
              </div>
              <div className="project-links">
                {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer">
                  <Github /> View repository<span className="sr-only"> for {p.title}</span>
                </a>}
                {p.demoUrl && <a href={p.demoUrl} target="_blank" rel="noreferrer">{p.demoLabel} <ArrowUpRight /></a>}
                {p.evidenceUrl && <a href={p.evidenceUrl} target="_blank" rel="noreferrer">Evaluation notebook <ArrowUpRight /></a>}
                {!p.githubUrl && !p.demoUrl && <span className="meta">Prototype</span>}
              </div>
              {p.note && <p className="note">{p.note}</p>}
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
