'use client';

// src/components/layout/Footer.tsx — Dark redesign
// Ultra-dark footer, thin top border, muted text

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, ArrowUp } from 'lucide-react';
import type { SiteConfig } from '@/config/types';

export function Footer({ config }: { config: SiteConfig }) {
  const scrollToTop = () => {
    const l = (window as unknown as { lenis?: { scrollTo: (t: number) => void } }).lenis;
    l ? l.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ backgroundColor: '#000', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">

          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: 'var(--brand-primary)' }}>
                {config.name.charAt(0)}
              </div>
              <span className="font-display font-bold text-white">{config.name}</span>
            </div>
            <p className="text-xs leading-relaxed max-w-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
              {config.tagline}
            </p>
            <div className="flex items-center gap-2 pt-1">
              {config.social.instagram && <SLink href={config.social.instagram} label="Instagram"><Instagram size={14} /></SLink>}
              {config.social.facebook && <SLink href={config.social.facebook} label="Facebook"><Facebook size={14} /></SLink>}
              {config.social.twitter && <SLink href={config.social.twitter} label="Twitter"><Twitter size={14} /></SLink>}
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="text-[11px] uppercase tracking-widest mb-4 font-medium" style={{ color: 'rgba(255,255,255,0.25)' }}>Quick Links</p>
            <ul className="space-y-2.5">
              {config.nav.map(item => (
                <li key={item.href}>
                  <a href={item.href} className="text-xs transition-colors" style={{ color: 'rgba(255,255,255,0.4)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[11px] uppercase tracking-widest mb-4 font-medium" style={{ color: 'rgba(255,255,255,0.25)' }}>Contact</p>
            <ul className="space-y-3">
              {[
                { icon: <MapPin size={13} />, val: config.contact.address },
                { icon: <Phone size={13} />, val: config.contact.phone, href: `tel:${config.contact.phone}` },
                { icon: <Mail size={13} />, val: config.contact.email, href: `mailto:${config.contact.email}` },
              ].map(({ icon, val, href }) => (
                <li key={val} className="flex items-start gap-2">
                  <span className="mt-0.5 shrink-0" style={{ color: 'var(--brand-primary)' }}>{icon}</span>
                  {href
                    ? <a href={href} className="text-xs leading-relaxed transition-colors" style={{ color: 'rgba(255,255,255,0.4)' }}
                        onMouseEnter={e => (e.currentTarget.style.color = '#fff')} onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}>{val}</a>
                    : <span className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>{val}</span>
                  }
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
            © {new Date().getFullYear()} {config.name}. All rights reserved.
          </p>
          <motion.button onClick={scrollToTop} whileHover={{ y: -2 }} whileTap={{ scale: 0.94 }}
            className="flex items-center gap-1.5 text-xs transition-colors"
            style={{ color: 'rgba(255,255,255,0.3)' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.3)')}>
            Back to top
            <span className="w-6 h-6 rounded-full flex items-center justify-center border"
              style={{ borderColor: 'rgba(255,255,255,0.12)' }}>
              <ArrowUp size={11} />
            </span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}

function SLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <motion.a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
      whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.92 }}
      className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
      style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.5)' }}
      onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}>
      {children}
    </motion.a>
  );
}