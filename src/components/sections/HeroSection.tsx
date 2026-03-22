'use client';

// src/components/sections/HeroSection.tsx — Dark redesign (Gcore-inspired)
// Pure black bg + dramatic brand-colored light beam from top-right
// Eyebrow pill (dark with brand dot), large tight headline, muted subline
// Solid brand CTA + ghost secondary. No Aurora — replaced with beam + particles

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { SplitText } from '@/components/react-bits/SplitText';
import { Particles } from '@/components/react-bits/Particles';
import type { SiteConfig } from '@/config/types';

interface HeroSectionProps { config: SiteConfig }

export function HeroSection({ config }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [headlineDone, setHeadlineDone] = useState(false);
  const [showScroll, setShowScroll] = useState(true);
  const { scrollY } = useScroll();
  const sublineY = useTransform(scrollY, [0, 400], [0, -80]);

  useMotionValueEvent(scrollY, 'change', (y) => setShowScroll(y < 100));
  useEffect(() => { if (shouldReduceMotion) setHeadlineDone(true); }, [shouldReduceMotion]);

  const after = (d: number) => headlineDone ? d : 0;

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: 'var(--bg-base)', paddingTop: '9rem' }}>

      {/* ── Light beam — top right, sweeps diagonally ─────────────────────── */}
      {!shouldReduceMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Primary beam */}
          <motion.div
            className="absolute"
            style={{
              top: '-10%', right: '-5%',
              width: '55%', height: '70%',
              background: `conic-gradient(from 200deg at 100% 0%, transparent 0deg, color-mix(in srgb, var(--brand-primary) 35%, transparent) 18deg, transparent 36deg)`,
              filter: 'blur(1px)',
              transformOrigin: 'top right',
            }}
            animate={{ rotate: [-3, 3, -3] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Secondary softer beam */}
          <motion.div
            className="absolute"
            style={{
              top: '-5%', right: '5%',
              width: '40%', height: '55%',
              background: `conic-gradient(from 210deg at 100% 0%, transparent 0deg, color-mix(in srgb, var(--brand-accent) 15%, transparent) 12deg, transparent 24deg)`,
              filter: 'blur(2px)',
              transformOrigin: 'top right',
            }}
            animate={{ rotate: [2, -2, 2] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          />
          {/* Radial glow at source */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full"
            style={{
              background: `radial-gradient(circle at 100% 0%, color-mix(in srgb, var(--brand-primary) 20%, transparent) 0%, transparent 70%)`,
              filter: 'blur(30px)',
            }}
          />
          {/* Star particles */}
          <Particles count={35} opacity={0.25} />
        </div>
      )}

      {/* ── Content ───────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">

        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="inline-flex items-center gap-2 mb-8 px-3 py-1.5 rounded-full text-xs font-medium border"
          style={{
            backgroundColor: 'rgba(255,255,255,0.05)',
            borderColor: 'rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.7)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--brand-primary)' }} />
          {config.name}
          <ArrowRight size={11} className="opacity-60" />
        </motion.div>

        {/* Headline */}
        <h1 className="font-display font-bold leading-[1.0] tracking-tight mb-6"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', color: '#fff' }}>
          {shouldReduceMotion ? (
            config.hero.headline.split('\n').map((l, i) => <span key={i} className="block">{l}</span>)
          ) : (
            <SplitText text={config.hero.headline} delay={0.2} staggerDelay={0.065} duration={0.55}
              onAnimationComplete={() => setHeadlineDone(true)} />
          )}
        </h1>

        {/* Subline */}
        <motion.p
          className="text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-10"
          style={{ y: shouldReduceMotion ? 0 : sublineY, color: 'rgba(255,255,255,0.5)' }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: headlineDone ? 1 : 0, y: headlineDone ? 0 : 16 }}
          transition={{ duration: 0.6, delay: after(0.1) }}
        >
          {config.hero.subline}
        </motion.p>

        {/* CTAs */}
        <motion.div className="flex flex-col sm:flex-row items-center justify-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: headlineDone ? 1 : 0, y: headlineDone ? 0 : 16 }}
          transition={{ duration: 0.5, delay: after(0.25) }}>
          <motion.a
            href={config.nav[config.nav.length - 1].href}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            className="px-6 py-3 rounded-full text-sm font-semibold text-white"
            style={{ backgroundColor: 'var(--brand-primary)' }}
          >
            {config.hero.cta}
          </motion.a>
          <motion.a
            href="#services"
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            className="px-6 py-3 rounded-full text-sm font-medium border transition-colors"
            style={{
              borderColor: 'rgba(255,255,255,0.15)',
              color: 'rgba(255,255,255,0.7)',
              backgroundColor: 'rgba(255,255,255,0.04)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
          >
            {config.hero.ctaSecondary}
          </motion.a>
        </motion.div>
      </div>

      {/* Bottom fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: `linear-gradient(to bottom, transparent, var(--bg-base))` }} />

      {/* Scroll indicator */}
      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5"
        style={{ color: 'rgba(255,255,255,0.25)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: showScroll && headlineDone ? 1 : 0 }}
        transition={{ duration: 0.4 }}>
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </motion.div>
    </section>
  );
}