'use client';

// src/components/sections/TestimonialsSection.tsx — Dark redesign
// Dark bg, dark cards with subtle border. Spotlight glow on hover.

import { useRef, useState, useCallback } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { BlurIn } from '@/components/react-bits/BlurIn';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import React from 'react';
import type { SiteConfig } from '@/config/types';

import 'swiper/css';
import 'swiper/css/effect-coverflow';

export function TestimonialsSection({ config }: { config: SiteConfig }) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  return (
    <section id="testimonials" className="py-24 md:py-32 overflow-hidden" style={{ backgroundColor: 'var(--bg-base)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionWrapper className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full text-xs border"
            style={{ backgroundColor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}>
            <span className="w-1 h-1 rounded-full" style={{ backgroundColor: 'var(--brand-primary)' }} />
            What Clients Say
          </div>
          <BlurIn as="h2" className="font-display font-bold text-4xl md:text-5xl text-white" duration={0.75}>
            Real Stories
          </BlurIn>
        </SectionWrapper>

        <SectionWrapper delay={0.1}>
          <Swiper
            modules={[Autoplay, EffectCoverflow, Navigation]}
            effect="coverflow" grabCursor centeredSlides loop slidesPerView="auto"
            coverflowEffect={{ rotate: 0, stretch: 0, depth: 100, modifier: 2, slideShadows: false }}
            autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
            onBeforeInit={(s) => {
              if (typeof s.params.navigation === 'object') {
                s.params.navigation.prevEl = prevRef.current;
                s.params.navigation.nextEl = nextRef.current;
              }
            }}
            className="!pb-8"
          >
            {[...config.testimonials, ...config.testimonials].map((t, i) => (
              <SwiperSlide key={`${t.name}-${i}`} style={{ width: '340px', maxWidth: '88vw' }}>
                <TestimonialCard testimonial={t} />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="flex items-center justify-center gap-3 mt-6">
            <NavBtn ref={prevRef} dir="prev" />
            <NavBtn ref={nextRef} dir="next" />
          </div>
        </SectionWrapper>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: SiteConfig['testimonials'][number] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 0, y: 0, opacity: 0 });

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    setSpot({ x: e.clientX - r.left, y: e.clientY - r.top, opacity: 1 });
  }, []);

  const initials = testimonial.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div ref={cardRef} onMouseMove={onMove} onMouseLeave={() => setSpot(s => ({ ...s, opacity: 0 }))}
      className="relative rounded-2xl p-6 overflow-hidden select-none"
      style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid rgba(255,255,255,0.07)', minHeight: '260px' }}>
      {/* Spotlight */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: spot.opacity,
          background: `radial-gradient(350px circle at ${spot.x}px ${spot.y}px, color-mix(in srgb, var(--brand-primary) 8%, transparent) 0%, transparent 65%)`,
        }} />

      <Quote size={24} className="mb-3 opacity-20" style={{ color: 'var(--brand-primary)' }} />
      <div className="flex gap-0.5 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={12}
            className={i < testimonial.rating ? 'fill-current' : 'opacity-20'}
            style={{ color: i < testimonial.rating ? 'var(--brand-primary)' : undefined }} />
        ))}
      </div>
      <p className="text-sm leading-relaxed mb-5 italic" style={{ color: 'rgba(255,255,255,0.55)' }}>
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold"
          style={{ backgroundColor: 'var(--brand-primary)' }}>
          {initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{testimonial.name}</p>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}

const NavBtn = React.forwardRef<HTMLButtonElement, { dir: 'prev' | 'next' }>(({ dir }, ref) => (
  <motion.button ref={ref} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
    className="w-10 h-10 rounded-full flex items-center justify-center focus:outline-none transition-colors"
    style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' }}
    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff'; }}
    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
    aria-label={dir === 'prev' ? 'Previous' : 'Next'}>
    {dir === 'prev' ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
  </motion.button>
));
NavBtn.displayName = 'NavBtn';