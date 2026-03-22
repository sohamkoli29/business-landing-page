// src/lib/utils.ts
// Utility helper for conditional Tailwind class merging.
// Prevents duplicate class conflicts in variant-aware components.
// Usage: cn('px-4 py-2', isActive && 'bg-brand', className)

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}