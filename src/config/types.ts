// src/config/types.ts
// Master type definition for the site configuration system.
// Every component reads from a SiteConfig — swapping the config = new site.

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroConfig {
  headline: string;
  subline: string;
  cta: string;
  ctaSecondary: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string; // Lucide icon name, e.g. "UtensilsCrossed"
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  rating: number; // 1–5
}

export interface StatItem {
  value: string;
  label: string;
}

export interface AboutConfig {
  heading: string;
  body: string;
}

export interface ContactConfig {
  heading: string;
  address: string;
  phone: string;
  email: string;
}

export interface SocialConfig {
  instagram?: string;
  facebook?: string;
  twitter?: string;
}

export interface SiteConfig {
  // Identity
  name: string;           // e.g. 'Bella Cucina'
  tagline: string;        // e.g. 'Where every meal is a memory'
  description: string;    // meta description for SEO

  // Branding
  primaryColor: string;   // e.g. '#C0392B'
  accentColor: string;    // e.g. '#E74C3C'

  // Email
  contactEmail: string;   // where contact form emails are sent

  // Navigation
  nav: NavItem[];

  // Sections
  hero: HeroConfig;
  services: ServiceItem[];
  testimonials: TestimonialItem[];
  stats: StatItem[];
  about: AboutConfig;
  contact: ContactConfig;

  // Social links (all optional)
  social: SocialConfig;
}