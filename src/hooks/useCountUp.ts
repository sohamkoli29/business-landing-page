'use client';

// src/hooks/useCountUp.ts
// Custom hook: animates a number from 0 to `end` when the element enters viewport.
// Handles suffixes like "K+", "%" by splitting the numeric part from the label.
// Uses requestAnimationFrame for buttery smooth counting.

import { useState, useEffect, useRef } from 'react';

interface UseCountUpOptions {
  end: number;
  duration?: number; // ms — default 1800
  delay?: number;    // ms before counting starts — default 0
  enabled?: boolean; // only counts when true (tied to inView)
}

export function useCountUp({
  end,
  duration = 1800,
  delay = 0,
  enabled = true,
}: UseCountUpOptions) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) return;

    // Reset on re-trigger
    setCount(0);
    startTimeRef.current = null;

    const delayTimer = setTimeout(() => {
      function step(timestamp: number) {
        if (!startTimeRef.current) startTimeRef.current = timestamp;
        const elapsed = timestamp - startTimeRef.current;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(eased * end));

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          setCount(end);
        }
      }
      rafRef.current = requestAnimationFrame(step);
    }, delay);

    return () => {
      clearTimeout(delayTimer);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [end, duration, delay, enabled]);

  return count;
}

// ── Helper: parse a stat value string like "40K+" into { num: 40, suffix: "K+" }
export function parseStatValue(value: string): { num: number; suffix: string } {
  const match = value.match(/^([\d.]+)(.*)$/);
  if (!match) return { num: 0, suffix: value };
  return {
    num: parseFloat(match[1]),
    suffix: match[2] ?? '',
  };
}