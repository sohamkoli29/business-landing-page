'use client';

// src/components/sections/StatsRow.tsx — Dark redesign
// Dark section, stats in a horizontal row separated by vertical brand-colored lines
// Numbers in white, labels in muted. Subtle top border separates from above.

import { useRef } from 'react';
import { useInView, motion } from 'framer-motion';
import { useCountUp, parseStatValue } from '@/hooks/useCountUp';
import type { SiteConfig } from '@/config/types';

export function StatsRow({ config }: { config: SiteConfig }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-16 md:py-20 overflow-hidden"
      style={{ backgroundColor: 'var(--bg-surface)', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x"
          style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          {config.stats.map((stat, i) => {
            const { num, suffix } = parseStatValue(stat.value);
            return (
              <StatItem key={stat.label} stat={stat} num={num} suffix={suffix} index={i} enabled={isInView} />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function StatItem({ stat, num, suffix, index, enabled }: {
  stat: { value: string; label: string };
  num: number; suffix: string; index: number; enabled: boolean;
}) {
  const count = useCountUp({ end: num, duration: 1800, delay: index * 120, enabled });
  const hasDecimal = stat.value.includes('.');

  return (
    <motion.div
      className="flex flex-col items-center text-center px-6 py-2"
      initial={{ opacity: 0, y: 16 }}
      animate={enabled ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] as const }}
    >
      <div className="font-display font-bold leading-none mb-2"
        style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#fff' }}>
        {hasDecimal ? count.toFixed(1) : count}
        <span style={{ color: 'var(--brand-primary)' }}>{suffix}</span>
      </div>
      <p className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>
        {stat.label}
      </p>
    </motion.div>
  );
}