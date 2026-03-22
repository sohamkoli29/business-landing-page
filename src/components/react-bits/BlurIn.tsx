'use client';

// src/components/react-bits/BlurIn.tsx
// Matches the React Bits BlurIn API.
// Text starts blurred + slightly transparent, sharpens when in viewport.
// Used on all section headings for a premium editorial entrance.
// Respects useReducedMotion — renders static if true.

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef, ElementType } from 'react';
import { cn } from '@/lib/utils';

interface BlurInProps {
  children: React.ReactNode;
  className?: string;
  /** Delay in seconds before the blur starts clearing. Default: 0 */
  delay?: number;
  /** Duration of the blur-to-sharp transition. Default: 0.7 */
  duration?: number;
  /** How blurry the text starts. Default: '8px' */
  blur?: string;
  /** Render as any valid HTML tag. Default: 'div' */
  as?: ElementType;
}

export function BlurIn({
  children,
  className,
  delay = 0,
  duration = 0.7,
  blur = '8px',
  as: Tag = 'div',
}: BlurInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  if (shouldReduceMotion) {
    // Use a plain div wrapper — avoids all dynamic tag typing issues
    return (
      <div ref={ref} className={cn(className)}>
        {children}
      </div>
    );
  }

  const MotionTag = motion.create(Tag as ElementType);

  return (
    <MotionTag
      ref={ref}
      className={cn(className)}
      initial={{ opacity: 0, filter: `blur(${blur})`, y: 16 }}
      animate={
        isInView
          ? { opacity: 1, filter: 'blur(0px)', y: 0 }
          : { opacity: 0, filter: `blur(${blur})`, y: 16 }
      }
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
    >
      {children}
    </MotionTag>
  );
}