'use client';

// src/components/layout/Navbar.tsx — Dark redesign (Gcore-inspired)
// Two-tier nav:
//   Top bar — scrolling announcement ticker, ultra-dark
//   Main nav — transparent → frosted dark glass on scroll
// Brand accent: solid colored pill CTA only, everything else white

import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SiteConfig } from '@/config/types';

interface NavbarProps { config: SiteConfig }

export function Navbar({ config }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 60));

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const lenis = (window as unknown as { lenis?: { scrollTo: (t: string, o?: object) => void } }).lenis;
    lenis ? lenis.scrollTo(href, { offset: -80 }) : document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const ctaItem = config.nav[config.nav.length - 1];
  const mainNav = config.nav.slice(0, -1);

  return (
    <>
      {/* ── Announcement bar ──────────────────────────────────────────────── */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-9 flex items-center overflow-hidden border-b"
        style={{ backgroundColor: '#000', borderColor: 'rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-2 px-4 whitespace-nowrap text-xs"
          style={{ color: 'rgba(255,255,255,0.5)' }}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--brand-primary)' }} />
          <span>{config.tagline}</span>
          <ArrowRight size={11} className="opacity-50" />
        </div>
      </div>

      {/* ── Main navbar ───────────────────────────────────────────────────── */}
      <motion.header
        className={cn(
          'fixed top-9 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'border-b'
            : 'bg-transparent'
        )}
        style={scrolled ? {
          backgroundColor: 'rgba(8,8,8,0.85)',
          backdropFilter: 'blur(20px)',
          borderColor: 'rgba(255,255,255,0.07)',
        } : {}}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <a href="#" onClick={(e) => { e.preventDefault(); const l = (window as unknown as { lenis?: { scrollTo: (t: number) => void } }).lenis; l ? l.scrollTo(0) : window.scrollTo({ top: 0 }); }}
              className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold transition-all group-hover:scale-105"
                style={{ backgroundColor: 'var(--brand-primary)' }}>
                {config.name.charAt(0)}
              </div>
              <span className="font-display font-bold text-base text-white">{config.name}</span>
            </a>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-0.5" onMouseLeave={() => setHoveredHref(null)}>
              {mainNav.map((item) => (
                <a key={item.href} href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  onMouseEnter={() => setHoveredHref(item.href)}
                  className="relative px-4 py-2 text-sm rounded-lg transition-colors"
                  style={{ color: hoveredHref === item.href ? '#fff' : 'rgba(255,255,255,0.55)' }}
                >
                  {hoveredHref === item.href && (
                    <motion.span layoutId="nav-hover-bg"
                      className="absolute inset-0 rounded-lg"
                      style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
                      transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a href={`#${ctaItem.href.replace('#', '')}`}
                onClick={(e) => handleNavClick(e, ctaItem.href)}
                className="text-sm px-4 py-2 rounded-lg font-medium transition-colors"
                style={{ color: 'rgba(255,255,255,0.55)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
              >
                Contact us
              </a>
              <motion.a
                href={ctaItem.href}
                onClick={(e) => handleNavClick(e, ctaItem.href)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="text-sm px-4 py-2 rounded-full font-semibold text-white"
                style={{ backgroundColor: 'var(--brand-primary)' }}
              >
                {ctaItem.label}
              </motion.a>
            </div>

            {/* Mobile hamburger */}
            <button onClick={() => setMobileOpen(v => !v)}
              className="md:hidden p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Toggle menu">
              <motion.div animate={{ rotate: mobileOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={mobileOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
        transition={{ duration: 0.2 }}
        className={cn('fixed top-[5.25rem] left-0 right-0 z-40 md:hidden border-b',
          !mobileOpen && 'pointer-events-none')}
        style={{ backgroundColor: 'rgba(8,8,8,0.97)', backdropFilter: 'blur(20px)', borderColor: 'rgba(255,255,255,0.07)' }}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
          {config.nav.map((item, i) => (
            <motion.a key={item.href} href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              initial={{ opacity: 0, x: -12 }}
              animate={mobileOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
              transition={{ delay: i * 0.04 }}
              className="px-3 py-2.5 rounded-lg text-sm transition-colors"
              style={{ color: 'rgba(255,255,255,0.6)' }}
            >
              {item.label}
            </motion.a>
          ))}
        </div>
      </motion.div>

      {mobileOpen && <div className="fixed inset-0 z-30 md:hidden" onClick={() => setMobileOpen(false)} />}
    </>
  );
}