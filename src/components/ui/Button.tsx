'use client';

// src/components/ui/Button.tsx
// Day 7 update: whileHover scale 1.03 + whileTap scale 0.97 spring physics.
// The snap-back spring is what buyers notice — it feels physical, not tweened.

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
}

const springConfig = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 22,
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  href,
  disabled,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-semibold rounded-full transition-colors duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const variants = {
    primary: 'text-white shadow-md hover:shadow-lg hover:opacity-90',
    outline: 'bg-transparent border-2 hover:text-white',
  };

  const classes = cn(base, sizes[size], variants[variant], className);

  const style: React.CSSProperties =
    variant === 'primary'
      ? { backgroundColor: 'var(--brand-primary)' }
      : { borderColor: 'var(--brand-primary)', color: 'var(--brand-primary)' };

  const motionProps = {
    whileHover: disabled ? {} : { scale: 1.03 },
    whileTap: disabled ? {} : { scale: 0.97 },
    transition: springConfig,
  };

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        style={style}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={classes}
      style={style}
      disabled={disabled}
      {...motionProps}
      {...(props as object)}
    >
      {children}
    </motion.button>
  );
}