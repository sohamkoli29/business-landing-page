'use client';

// src/components/sections/ServicesSection.tsx — Dark redesign
// Dark surface cards (#111) with subtle border, icon in brand-tinted square
// Hover: card border brightens + brand glow shadow + icon scales

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { BlurIn } from '@/components/react-bits/BlurIn';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import type { SiteConfig } from '@/config/types';

export function ServicesSection({ config }: { config: SiteConfig }) {
  const shouldReduceMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.09, delayChildren: 0.05 } },
  };

  const card: Variants = {
    hidden: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section id="services" className="py-24 md:py-32 overflow-hidden" style={{ backgroundColor: 'var(--bg-base)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <SectionWrapper className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full text-xs border"
            style={{ backgroundColor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}>
            <span className="w-1 h-1 rounded-full" style={{ backgroundColor: 'var(--brand-primary)' }} />
            What We Offer
          </div>
          <BlurIn as="h2" className="font-display font-bold text-4xl md:text-5xl text-white mb-4 leading-tight" duration={0.7}>
            Our Services
          </BlurIn>
          <p className="text-base max-w-md mx-auto" style={{ color: 'rgba(255,255,255,0.4)' }}>
            Everything you need, crafted to the highest standard.
          </p>
        </SectionWrapper>

        {/* Grid */}
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={container} initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}>
          {config.services.map((svc) => (
            <motion.div key={svc.title} variants={card}
              whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              className="group relative flex flex-col rounded-2xl p-6 overflow-hidden cursor-default transition-all duration-300"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                e.currentTarget.style.boxShadow = `0 0 40px -10px color-mix(in srgb, var(--brand-primary) 25%, transparent)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Top accent line on hover */}
              <div className="absolute top-0 left-0 right-0 h-px scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                style={{ backgroundColor: 'var(--brand-primary)' }} />

              {/* Icon */}
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <DynamicIcon name={svc.icon} size={18} style={{ color: 'var(--brand-primary)' }} />
              </div>

              <h3 className="font-semibold text-base text-white mb-2 leading-snug">{svc.title}</h3>
              <p className="text-sm leading-relaxed flex-1" style={{ color: 'rgba(255,255,255,0.4)' }}>
                {svc.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}