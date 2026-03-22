'use client';

// src/components/react-bits/Particles.tsx
// Fixed: particles are generated and rendered ONLY on the client (useEffect + useState)
// This eliminates the SSR/client float-precision hydration mismatch entirely.

import { useState, useEffect } from 'react';

interface ParticlesProps {
  count?: number;
  className?: string;
  opacity?: number;
  useBrandColor?: boolean;
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

interface Particle {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
  driftX: number;
  driftY: number;
}

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: seededRandom(i * 3) * 100,
    top: seededRandom(i * 7) * 100,
    size: 1 + seededRandom(i * 13) * 3,
    delay: seededRandom(i * 17) * 8,
    duration: 4 + seededRandom(i * 11) * 6,
    driftX: (seededRandom(i * 5) - 0.5) * 60,
    driftY: -(seededRandom(i * 9) * 80 + 20),
  }));
}

export function Particles({
  count = 40,
  className = '',
  opacity = 0.6,
  useBrandColor = false,
}: ParticlesProps) {
  // Start with null — server renders nothing, client populates after mount
  const [particles, setParticles] = useState<Particle[] | null>(null);

  useEffect(() => {
    setParticles(generateParticles(count));
  }, [count]);

  // Server + first client render: render the container but no particles
  // This guarantees SSR HTML matches the initial client HTML (both empty)
  if (!particles) {
    return (
      <div
        className={`particles-root ${className}`}
        aria-hidden="true"
        style={{ opacity }}
      >
        <style>{particleStyles}</style>
      </div>
    );
  }

  return (
    <div
      className={`particles-root ${className}`}
      aria-hidden="true"
      style={{ opacity }}
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={
            {
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              '--drift-x': `${p.driftX}px`,
              '--drift-y': `${p.driftY}px`,
              background: useBrandColor ? 'var(--brand-primary)' : 'white',
            } as React.CSSProperties
          }
        />
      ))}
      <style>{particleStyles}</style>
    </div>
  );
}

const particleStyles = `
  .particles-root {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
  }
  .particle {
    position: absolute;
    border-radius: 50%;
    opacity: 0;
    animation: particle-float linear infinite;
    will-change: transform, opacity;
  }
  @keyframes particle-float {
    0%   { opacity: 0; transform: translate(0, 0) scale(0); }
    10%  { opacity: 0.8; transform: translate(calc(var(--drift-x) * 0.1), calc(var(--drift-y) * 0.1)) scale(1); }
    90%  { opacity: 0.3; transform: translate(calc(var(--drift-x) * 0.9), calc(var(--drift-y) * 0.9)) scale(0.8); }
    100% { opacity: 0; transform: translate(var(--drift-x), var(--drift-y)) scale(0); }
  }
  @media (prefers-reduced-motion: reduce) {
    .particle { animation: none; opacity: 0.3; }
  }
`;