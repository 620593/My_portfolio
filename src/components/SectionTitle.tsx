import { motion } from 'motion/react';
import { useEntrance } from './Motion';
export function SectionTitle({ label, title, accent }: { label: string; title: string; accent: string }) {
  return (
    <motion.div className="section-title" {...useEntrance()}>
      <p>{label}</p>
      <h2><span className="sr-only">{label}. </span>{title} <span className="gradient-text">{accent}</span></h2>
    </motion.div>
  );
}
