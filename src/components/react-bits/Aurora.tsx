'use client';

// src/components/react-bits/Aurora.tsx
// Matches the React Bits Aurora API.
// Pure CSS animated gradient mesh — no canvas, no WebGL, no Three.js.
// Bundle cost: ~0 KB (it's just CSS keyframes + a div).
// Color is driven by --brand-primary CSS variable injected by PageLayout.

import { useEffect, useRef } from 'react';

interface AuroraProps {
  /** Extra className for the container */
  className?: string;
  /**
   * Speed multiplier for the animation. Default: 1.
   * Pass 0 to pause (useful for reduced-motion users).
   */
  speed?: number;
  /** Opacity of the aurora overlay. Default: 0.85 */
  opacity?: number;
}

export function Aurora({ className = '', speed = 1, opacity = 0.85 }: AuroraProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Sync animation speed via CSS custom property
  useEffect(() => {
    if (ref.current) {
      ref.current.style.setProperty('--aurora-speed', `${12 / speed}s`);
    }
  }, [speed]);

  return (
    <div
      ref={ref}
      className={`aurora-root ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      {/* Three overlapping gradient blobs animate at different speeds/paths */}
      <div className="aurora-blob aurora-blob-1" />
      <div className="aurora-blob aurora-blob-2" />
      <div className="aurora-blob aurora-blob-3" />

      <style>{`
        .aurora-root {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          --aurora-speed: 12s;
        }

        .aurora-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          will-change: transform;
          mix-blend-mode: screen;
        }

        /* Blob 1 — large, primary color, drifts diagonally */
        .aurora-blob-1 {
          width: 80%;
          height: 80%;
          top: -20%;
          left: -10%;
          background: radial-gradient(
            ellipse at center,
            var(--brand-primary) 0%,
            transparent 70%
          );
          animation: aurora-drift-1 var(--aurora-speed) ease-in-out infinite alternate;
        }

        /* Blob 2 — medium, accent color, counter-rotates */
        .aurora-blob-2 {
          width: 65%;
          height: 65%;
          bottom: -15%;
          right: -5%;
          background: radial-gradient(
            ellipse at center,
            var(--brand-accent) 0%,
            transparent 65%
          );
          animation: aurora-drift-2 calc(var(--aurora-speed) * 1.3) ease-in-out infinite alternate;
        }

        /* Blob 3 — small, near-white highlight, fast movement */
        .aurora-blob-3 {
          width: 45%;
          height: 45%;
          top: 30%;
          left: 35%;
          background: radial-gradient(
            ellipse at center,
            rgba(255, 255, 255, 0.18) 0%,
            transparent 60%
          );
          animation: aurora-drift-3 calc(var(--aurora-speed) * 0.8) ease-in-out infinite alternate;
        }

        @keyframes aurora-drift-1 {
          0%   { transform: translate(0%, 0%) scale(1); }
          33%  { transform: translate(8%, -5%) scale(1.08); }
          66%  { transform: translate(-5%, 8%) scale(0.95); }
          100% { transform: translate(10%, 5%) scale(1.05); }
        }

        @keyframes aurora-drift-2 {
          0%   { transform: translate(0%, 0%) scale(1); }
          40%  { transform: translate(-10%, 6%) scale(1.1); }
          80%  { transform: translate(6%, -8%) scale(0.92); }
          100% { transform: translate(-8%, -4%) scale(1.06); }
        }

        @keyframes aurora-drift-3 {
          0%   { transform: translate(0%, 0%) scale(1) rotate(0deg); }
          50%  { transform: translate(-12%, 10%) scale(1.15) rotate(20deg); }
          100% { transform: translate(12%, -10%) scale(0.88) rotate(-15deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .aurora-blob { animation: none; }
        }
      `}</style>
    </div>
  );
}