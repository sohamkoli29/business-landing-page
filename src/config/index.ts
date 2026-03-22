// src/config/index.ts
// Central registry — maps URL slugs to their config objects.
// The dynamic route [variant]/page.tsx imports from here.

import { restaurantConfig } from './restaurant.config';
import { salonConfig } from './salon.config';
import { gymConfig } from './gym.config';
import { SiteConfig } from './types';

export const configs: Record<string, SiteConfig> = {
  restaurant: restaurantConfig,
  salon: salonConfig,
  gym: gymConfig,
};

export type Variant = keyof typeof configs;

export { restaurantConfig, salonConfig, gymConfig };
export type { SiteConfig };