// src/components/layout/PageLayout.tsx — Dark redesign FINAL
// Pure black (#080808) base, all sections in dark theme

import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar';
import { BackToTop } from '@/components/ui/BackToTop';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { StatsRow } from '@/components/sections/StatsRow';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import type { SiteConfig } from '@/config/types';

interface PageLayoutProps {
  config: SiteConfig;
  variant: string;
}

export function PageLayout({ config, variant }: PageLayoutProps) {
  return (
    <div
      style={
        {
          '--brand-primary': config.primaryColor,
          '--brand-accent': config.accentColor,
        } as React.CSSProperties
      }
    >
      <ScrollProgressBar />
      <BackToTop />
      <Navbar config={config} />

      {/* pt-[calc(36px+64px)] = announcement bar + navbar height */}
      <main style={{ paddingTop: '0' }}>
        <HeroSection config={config} />
        <ServicesSection config={config} />
        <AboutSection config={config} />
        <StatsRow config={config} />
        <TestimonialsSection config={config} />
        <ContactSection config={config} variant={variant} />
      </main>

      <Footer config={config} />
    </div>
  );
}