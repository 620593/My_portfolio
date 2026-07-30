import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export const Robot3DCanvas: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20; // -10 to 10 deg tilt
      const y = (e.clientY / innerHeight - 0.5) * -20;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center pointer-events-none select-none">
      {/* Radial Cyan Glow Aura */}
      <div className="absolute w-[350px] sm:w-[450px] h-[350px] sm:h-[450px] bg-[#00f0ff]/20 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse" />
      <div className="absolute w-[280px] sm:w-[380px] h-[280px] sm:h-[380px] bg-[#6f00be]/25 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Interactive 3D Parallax Robot Image Container */}
      <motion.div
        animate={{
          rotateY: mousePos.x,
          rotateX: mousePos.y,
          y: [0, -12, 0],
        }}
        transition={{
          rotateY: { type: 'spring', stiffness: 80, damping: 15 },
          rotateX: { type: 'spring', stiffness: 80, damping: 15 },
          y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative max-h-[500px] sm:max-h-[580px] lg:max-h-[640px] aspect-[9/16] flex items-center justify-center"
      >
        <img
          src="/chitti-robot-3d.jpg"
          alt="Futuristic AI Humanoid Robot Avatar"
          className="w-full h-full object-contain filter brightness-105 contrast-105 drop-shadow-[0_10px_35px_rgba(0,240,255,0.35)] rounded-3xl"
        />

        {/* Ambient Cyan Edge Highlights */}
        <div className="absolute inset-0 rounded-3xl border border-[#00f0ff]/30 pointer-events-none shadow-[inset_0_0_30px_rgba(0,240,255,0.2)]" />
      </motion.div>
    </div>
  );
};
