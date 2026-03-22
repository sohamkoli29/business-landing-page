'use client';

// src/components/sections/AboutSection.tsx — Dark redesign
// Left: text slides from left. Right: dark card visual with grid pattern + floating stat pills

import { useRef } from 'react';
import { useInView, motion } from 'framer-motion';
import { BlurIn } from '@/components/react-bits/BlurIn';
import type { SiteConfig } from '@/config/types';

export function AboutSection({ config }: { config: SiteConfig }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="py-24 md:py-32 overflow-hidden" style={{ backgroundColor: 'var(--bg-base)' }}>
      {/* Thin separator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px w-full mb-24" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }} />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -48 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full text-xs border"
              style={{ backgroundColor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}>
              <span className="w-1 h-1 rounded-full" style={{ backgroundColor: 'var(--brand-primary)' }} />
              Our Story
            </div>

            <BlurIn as="h2"
              className="font-display font-bold text-4xl md:text-5xl text-white leading-tight mb-6"
              delay={0.15} duration={0.75}
            >
              {config.about.heading}
            </BlurIn>

            {/* Brand accent line */}
            <div className="h-px w-12 mb-8" style={{ backgroundColor: 'var(--brand-primary)' }} />

            <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.5)' }}>
              {config.about.body}
            </p>

            <motion.a
              href={config.nav[config.nav.length - 1].href}
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              {config.nav[config.nav.length - 1].label}
            </motion.a>
          </motion.div>

          {/* Right — dark visual card */}
          <motion.div
            initial={{ opacity: 0, x: 48 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] as const }}
            className="relative h-[400px] lg:h-[480px]"
          >
            {/* Main card */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden"
              style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid rgba(255,255,255,0.07)' }}>
              {/* Subtle grid */}
              <div className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage: `repeating-linear-gradient(0deg, white 0px, white 1px, transparent 1px, transparent 48px),
                    repeating-linear-gradient(90deg, white 0px, white 1px, transparent 1px, transparent 48px)`,
                }} />
              {/* Brand glow from corner */}
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full"
                style={{
                  background: `radial-gradient(circle, color-mix(in srgb, var(--brand-primary) 20%, transparent) 0%, transparent 70%)`,
                  filter: 'blur(30px)',
                }} />
              {/* Large letter */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display font-bold select-none"
                  style={{ fontSize: 'clamp(120px, 22vw, 220px)', color: 'rgba(255,255,255,0.03)', lineHeight: 1 }}>
                  {config.name.charAt(0)}
                </span>
              </div>
              {/* Bottom tagline */}
              <div className="absolute bottom-0 left-0 right-0 p-6"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }}>
                <p className="font-semibold text-base text-white">{config.tagline}</p>
                <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>{config.name}</p>
              </div>
            </div>

            {/* Floating stat top-right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="absolute -top-3 -right-3 rounded-xl px-4 py-3 z-10"
              style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <p className="font-display font-bold text-xl" style={{ color: 'var(--brand-primary)' }}>
                {config.stats[0].value}
              </p>
              <p className="text-[11px] mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>{config.stats[0].label}</p>
            </motion.div>

            {/* Floating stat bottom-left */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.65, duration: 0.4 }}
              className="absolute -bottom-3 -left-3 rounded-xl px-4 py-3 z-10"
              style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <p className="font-display font-bold text-xl" style={{ color: 'var(--brand-primary)' }}>
                {config.stats[2].value}
              </p>
              <p className="text-[11px] mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>{config.stats[2].label}</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}