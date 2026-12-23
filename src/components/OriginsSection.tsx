import { motion } from 'motion/react';
import { useEntrance } from './Motion';
import { PERSONAL_INFO as profile, EXPERIENCE } from '../data/portfolioData';
import { SectionTitle } from './SectionTitle';

export function OriginsSection() {
  return (
    <section id="about" className="wrap section origins">
      <motion.div className="portrait" {...useEntrance(0, 30)}>
        <img src={profile.profileImage} alt={profile.name} loading="lazy" decoding="async" />
      </motion.div>
      <div>
        <SectionTitle label="About me" title="Engineering Intelligence," accent="Beyond the Horizon" />
        <p>{profile.originsBio1}</p>
        <p>{profile.originsBio2}</p>
        <motion.article className="work" {...useEntrance(1)}>
          <h3>{EXPERIENCE.role} · {EXPERIENCE.company}</h3>
          <p>{EXPERIENCE.period}</p>
          <ul className="highlights">{EXPERIENCE.highlights.map(line => <li key={line}>{line}</li>)}</ul>
        </motion.article>
        <ul className="tags">
          {['Agentic AI', 'RAG & Vectors', 'Deep Learning', 'AI Pipelines'].map(name => <li key={name}>{name}</li>)}
        </ul>
      </div>
    </section>
  );
}
