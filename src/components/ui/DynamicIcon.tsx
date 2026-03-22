'use client';

// src/components/ui/DynamicIcon.tsx
// Resolves a Lucide icon name (string from config) to the actual React component.
// Keeps configs clean — store "UtensilsCrossed" as a string, render the real SVG here.
// Tree-shakeable: only the icons listed here are bundled.

import {
  UtensilsCrossed,
  ShoppingBag,
  CalendarDays,
  ChefHat,
  Scissors,
  Sparkles,
  Star,
  Heart,
  Dumbbell,
  Flame,
  Trophy,
  Zap,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  LucideProps,
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  UtensilsCrossed,
  ShoppingBag,
  CalendarDays,
  ChefHat,
  Scissors,
  Sparkles,
  Star,
  Heart,
  Dumbbell,
  Flame,
  Trophy,
  Zap,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
};

interface DynamicIconProps extends LucideProps {
  name: string;
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const Icon = iconMap[name];
  if (!Icon) return null;
  return <Icon {...props} />;
}