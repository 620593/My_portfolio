import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { PERSONAL_INFO as profile } from '../data/portfolioData';
import { IntroPortrait } from './IntroPortrait';
import { ease, useSiteMotion } from './Motion';

const specialties = ['RAG pipelines', 'Multi-agent AI', 'Data pipelines', 'Computer vision'];

function Specialty() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIndex(i => (i + 1) % specialties.length), 3400);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="specialty" aria-hidden="true">
      <motion.span key={index} initial={{ width: 0 }} animate={{ width: '100%' }}
        transition={{ duration: 0.85, ease: t => Math.floor(t * specialties[index].length) / specialties[index].length }}>
        {specialties[index]}
      </motion.span>
    </span>
  );
}

export function HeroSection({ onContact, covered }: { onContact: () => void; covered: boolean }) {
  const [first, ...rest] = profile.name.split(' ');
  const { enabled } = useSiteMotion();
  const hero = useRef<HTMLElement>(null);
  const visible = useInView(hero);
  const enter = (delay: number) => ({
    initial: enabled ? { y: 18, opacity: 0.85 } : false as const,
    animate: { y: 0, opacity: 1 },
    transition: { duration: enabled ? 0.58 : 0, delay: enabled ? delay : 0, ease },
  });
  const pop = enabled ? { whileHover: { scale: 1.045 }, whileTap: { scale: 0.96 } } : {};
  return (
    <section ref={hero} className="hero" aria-labelledby="name">
      {enabled && visible && (
        <motion.div className="stars" aria-hidden="true" animate={{ y: [0, -14, 0], opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 7, ease: 'easeInOut', repeat: Infinity }}>
          {Array.from({ length: 34 }, (_, i) =>
            <i key={i} style={{ left: (i * 17.3) % 99 + '%', top: (i * 39.7) % 99 + '%' }} />)}
        </motion.div>
      )}
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.p className="role" {...enter(0)}>{profile.title}{enabled && visible && <Specialty />}</motion.p>
          <motion.h1 id="name" {...enter(0.06)}>{first} <motion.span {...enter(0.14)} className="gradient-text">{rest.join(' ')}</motion.span></motion.h1>
          <motion.p className="intro" {...enter(0.2)}>{profile.heroBio}</motion.p>
          <motion.div className="actions" {...enter(0.26)}>
            <motion.a {...pop} className="btn primary" href="#experience">View Projects <ArrowDown size={19} /></motion.a>
            <motion.button {...pop} className="btn" onClick={onContact}><Mail size={18} /> Contact</motion.button>
          </motion.div>
          <motion.div className="social" {...enter(0.32)}>
            <motion.a {...pop} href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github /></motion.a>
            <motion.a {...pop} href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin /></motion.a>
            <span><MapPin size={16} /> {profile.location}</span>
          </motion.div>
        </div>
        <IntroPortrait covered={covered} />
      </div>
    </section>
  );
}
