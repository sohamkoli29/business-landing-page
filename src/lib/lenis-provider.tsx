'use client';

// src/lib/lenis-provider.tsx
// Wraps the entire app in Lenis smooth scroll.
// Initialised once here — every page benefits automatically.
// Works seamlessly with Framer Motion's useScroll hook.

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

interface LenisProviderProps {
  children: React.ReactNode;
}

export function LenisProvider({ children }: LenisProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, // easeInOutCubic
      orientation: 'vertical',
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    // RAF loop — drives the smooth scroll engine
    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Expose lenis instance on window for smooth-scroll anchor clicks
    // (used by Navbar links: lenis.scrollTo('#services'))
    (window as unknown as { lenis: Lenis }).lenis = lenis;

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}