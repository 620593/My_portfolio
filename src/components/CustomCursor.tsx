import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'motion/react';

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

export const CustomCursor: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [clickRipples, setClickRipples] = useState<ClickRipple[]>([]);

  // Raw mouse coordinates
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Fast spring for core dot (instant responsiveness)
  const dotX = useSpring(rawX, { stiffness: 1200, damping: 50 });
  const dotY = useSpring(rawY, { stiffness: 1200, damping: 50 });

  // Fluid trailing spring for outer neural aura ring
  const trailX = useSpring(rawX, { stiffness: 220, damping: 28 });
  const trailY = useSpring(rawY, { stiffness: 220, damping: 28 });

  // Outer ambient glow lag spring
  const glowX = useSpring(rawX, { stiffness: 90, damping: 22 });
  const glowY = useSpring(rawY, { stiffness: 90, damping: 22 });

  useEffect(() => {
    // Disable custom cursor on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicking(true);
      const newRipple = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
      };
      setClickRipples((prev) => [...prev.slice(-4), newRipple]);
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('button') ||
        target.closest('a') ||
        target.closest('input') ||
        target.closest('textarea') ||
        target.getAttribute('role') === 'button' ||
        target.classList.contains('cursor-pointer') ||
        target.classList.contains('group')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [rawX, rawY, isVisible]);

  // Clean up old ripples after animation ends
  const removeRipple = (id: number) => {
    setClickRipples((prev) => prev.filter((r) => r.id !== id));
  };

  if (isTouchDevice) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <AnimatePresence>
        {isVisible && (
          <>
            {/* 1. Deep Ambient Neural Glow Field */}
            <motion.div
              style={{
                x: glowX,
                y: glowY,
              }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{
                opacity: isHovered ? 0.8 : 0.4,
                scale: isHovered ? 1.4 : 1,
              }}
              exit={{ opacity: 0, scale: 0.2 }}
              transition={{ duration: 0.3 }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-radial from-[#00f0ff]/20 via-[#6f00be]/10 to-transparent blur-2xl pointer-events-none"
            />

            {/* 2. Outer Trailing Neural Ring with HUD brackets */}
            <motion.div
              style={{
                x: trailX,
                y: trailY,
              }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{
                opacity: 1,
                scale: isClicking ? 0.75 : isHovered ? 1.6 : 1,
                rotate: isHovered ? 45 : 0,
              }}
              exit={{ opacity: 0, scale: 0.2 }}
              transition={{
                rotate: { duration: 0.4, ease: 'easeOut' },
                scale: { duration: 0.2, ease: 'easeOut' },
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#00dbe9]/40 flex items-center justify-center pointer-events-none"
            >
              {/* Inner glowing circle backdrop */}
              <div
                className={`w-full h-full rounded-full transition-colors duration-300 ${
                  isHovered ? 'bg-[#00f0ff]/15 border border-[#00f0ff]/60 shadow-[0_0_20px_#00f0ff55]' : 'bg-transparent'
                }`}
              />

              {/* Sci-Fi HUD Corner Brackets when hovering */}
              {isHovered && (
                <>
                  <span className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-[#00f0ff]" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-[#00f0ff]" />
                  <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-[#00f0ff]" />
                  <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-[#00f0ff]" />
                </>
              )}
            </motion.div>

            {/* 3. Precision Central Core Dot */}
            <motion.div
              style={{
                x: dotX,
                y: dotY,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 1,
                scale: isClicking ? 0.6 : isHovered ? 1.8 : 1,
              }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 0.15 }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center"
            >
              <div
                className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                  isHovered
                    ? 'bg-[#00f0ff] shadow-[0_0_12px_#00f0ff,0_0_24px_#00f0ff]'
                    : 'bg-[#00dbe9] shadow-[0_0_8px_#00dbe9]'
                }`}
              />
            </motion.div>

            {/* 4. Click Shockwave Ripples */}
            {clickRipples.map((ripple) => (
              <motion.div
                key={ripple.id}
                initial={{ opacity: 0.8, scale: 0.2 }}
                animate={{ opacity: 0, scale: 2.5 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                onAnimationComplete={() => removeRipple(ripple.id)}
                style={{
                  left: ripple.x,
                  top: ripple.y,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-2 border-[#00f0ff] shadow-[0_0_15px_#00f0ff] pointer-events-none"
              />
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

