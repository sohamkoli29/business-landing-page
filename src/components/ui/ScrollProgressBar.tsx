'use client';

// src/components/ui/ScrollProgressBar.tsx — Dark redesign
// Same logic, now positioned below the announcement bar (top: 36px)
// Glow effect more visible on dark background

import { useScroll, useSpring, motion, useReducedMotion } from 'framer-motion';

export function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      className="fixed left-0 right-0 z-[70] h-[2px] origin-left"
      style={{
        top: '36px', // sits just below the announcement bar
        scaleX,
        backgroundColor: 'var(--brand-primary)',
        boxShadow: '0 0 10px 1px var(--brand-primary)',
      }}
    />
  );
}