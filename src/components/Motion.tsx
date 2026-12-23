import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { MotionConfig, motion, useMotionValue, useSpring, useScroll } from 'motion/react';

const MotionSettings = createContext({ enabled: true, reduced: false, toggle: () => {} });
export const useSiteMotion = () => useContext(MotionSettings);
export const ease = [0.2, 0.8, 0.25, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const enabled = !reduced && !paused;
  return (
    <MotionSettings.Provider value={{ enabled, reduced, toggle: () => setPaused(v => !v) }}>
      <MotionConfig reducedMotion={enabled ? 'never' : 'always'} transition={{ duration: enabled ? 0.32 : 0, ease }}>
        <div data-motion={enabled ? 'on' : 'off'}>
          {children}
          {enabled && <PointerTrail />}
        </div>
      </MotionConfig>
    </MotionSettings.Provider>
  );
}

// Start from readable content, so a delayed observer never hides a section.
export function useEntrance(index = 0, distance = 22) {
  const { enabled } = useSiteMotion();
  return {
    initial: enabled ? { y: distance, opacity: 0.85 } : false as const,
    whileInView: { y: 0, opacity: 1 },
    viewport: { once: true, amount: 'some' as const, margin: '0px 0px -24px 0px' },
    transition: { duration: enabled ? 0.57 : 0, delay: enabled ? index * 0.065 : 0, ease },
  };
}

export function Panel({ index, children, color }: { index: number; children: ReactNode; color?: string }) {
  const { enabled } = useSiteMotion();
  return (
    <motion.article className="panel" data-color={color} {...useEntrance(index % 3)}
      whileHover={enabled ? { y: -5, transition: { duration: 0.2 } } : undefined}>
      {children}
    </motion.article>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 350, damping: 45 });
  return <motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX: progress }} />;
}

function PointerTrail() {
  const x = useMotionValue(-80);
  const y = useMotionValue(-80);
  const spring = { stiffness: 600, damping: 38, mass: 0.45 };
  const left = useSpring(x, spring);
  const top = useSpring(y, spring);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [click, setClick] = useState<{ x: number; y: number } | null>(null);
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      setActive(Boolean((event.target as Element).closest('a,button,summary')));
    }
    function down(event: PointerEvent) {
      if (event.pointerType === 'mouse') setClick({ x: event.clientX, y: event.clientY });
    }
    const hide = () => setVisible(false);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
    };
  }, [x, y]);
  return (
    <>
      <motion.div aria-hidden="true" className="pointer-orbit" style={{ x: left, y: top }}
        animate={{ opacity: visible ? 0.75 : 0, scale: active ? 1.35 : 0.75 }} />
      {click && <motion.div key={click.x + '-' + click.y} aria-hidden="true" className="pointer-orbit"
        initial={{ ...click, scale: 0.4, opacity: 0.8 }} animate={{ scale: 2, opacity: 0 }}
        onAnimationComplete={() => setClick(null)} />}
    </>
  );
}
