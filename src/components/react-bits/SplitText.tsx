'use client';

// src/components/react-bits/SplitText.tsx
// Matches the React Bits SplitText API exactly.
// Splits a string into words (or chars), animates each with a stagger delay.
// Uses Framer Motion — no canvas, no heavy deps. < 1 KB runtime overhead.

import { motion, useReducedMotion, Variants } from 'framer-motion';

interface SplitTextProps {
  text: string;
  className?: string;
  /** 'words' (default) or 'chars' */
  splitBy?: 'words' | 'chars';
  /** Delay between each word/char in seconds. Default: 0.06 */
  staggerDelay?: number;
  /** Initial delay before the first word starts. Default: 0 */
  delay?: number;
  /** Duration of each word's animation. Default: 0.5 */
  duration?: number;
  /** Called when all words have finished animating */
  onAnimationComplete?: () => void;
}

export function SplitText({
  text,
  className = '',
  splitBy = 'words',
  staggerDelay = 0.06,
  delay = 0,
  duration = 0.5,
  onAnimationComplete,
}: SplitTextProps) {
  const shouldReduceMotion = useReducedMotion();

  // Split on newlines first, then on the splitBy unit
  const lines = text.split('\n');
  const tokens: string[] = [];
  lines.forEach((line, li) => {
    const parts = splitBy === 'words' ? line.split(' ') : line.split('');
    parts.forEach((part) => tokens.push(part));
    if (li < lines.length - 1) tokens.push('\n'); // preserve line breaks
  });

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: staggerDelay,
      },
    },
  };

  const item: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 24, filter: 'blur(4px)' },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { duration, ease: [0.22, 1, 0.36, 1] },
        },
      };

  let tokenIndex = 0;

  return (
    <motion.span
      className={`inline ${className}`}
      variants={container}
      initial="hidden"
      animate="visible"
      onAnimationComplete={onAnimationComplete}
      aria-label={text}
    >
      {lines.map((line, lineIndex) => {
        const parts = splitBy === 'words' ? line.split(' ') : line.split('');
        return (
          <span key={lineIndex} className="block">
            {parts.map((part, partIndex) => {
              const key = `${lineIndex}-${partIndex}`;
              tokenIndex++;
              return (
                <motion.span
                  key={key}
                  variants={item}
                  className="inline-block"
                  style={{ marginRight: splitBy === 'words' ? '0.25em' : undefined }}
                >
                  {part}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </motion.span>
  );
}