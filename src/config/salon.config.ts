// src/config/salon.config.ts
import { SiteConfig } from './types';

export const salonConfig: SiteConfig = {
  name: 'Luxe Studio',
  tagline: 'Your confidence, elevated',
  description:
    'Luxe Studio — a premium hair and beauty salon offering cuts, colouring, nails, and skincare by award-winning stylists.',
  primaryColor: '#C2185B',
  accentColor: '#E91E8C',
  contactEmail: 'hello@luxestudio.com',

  nav: [
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'Book', href: '#contact' },
  ],

  hero: {
    headline: 'Your Confidence,\nElevated',
    subline:
      'Expert stylists. Premium products. A space designed entirely around you. Walk in and leave feeling like the best version of yourself.',
    cta: 'Book an Appointment',
    ctaSecondary: 'Explore Services',
  },

  services: [
    {
      title: 'Haircut & Style',
      description:
        'Precision cuts tailored to your face shape, lifestyle, and personality. From classic bobs to bold transformations.',
      icon: 'Scissors',
    },
    {
      title: 'Colouring',
      description:
        'Balayage, highlights, full colour, and toning — using only Kerastase and Olaplex to keep your hair healthy and radiant.',
      icon: 'Sparkles',
    },
    {
      title: 'Nail Art',
      description:
        'Gel manicures, sculptured acrylics, and intricate nail art. Your hands deserve the same attention as your hair.',
      icon: 'Star',
    },
    {
      title: 'Skincare',
      description:
        'Hydrafacials, brow shaping, and personalised skincare consultations. Glow from the inside out.',
      icon: 'Heart',
    },
  ],

  testimonials: [
    {
      name: 'Amelia Torres',
      role: 'Loyal Client, 4 Years',
      quote:
        'I\'ve tried every salon in the city. Luxe Studio is the only place I trust with my colour. The results are consistently flawless.',
      rating: 5,
    },
    {
      name: 'Nadine Okafor',
      role: 'Bridal Client',
      quote:
        'They did my entire bridal party. Every single person looked incredible. The team is incredibly skilled and so calming on the day.',
      rating: 5,
    },
    {
      name: 'Chloe Bennett',
      role: 'Regular Client',
      quote:
        'The blowout I get here lasts a full week. I\'ve never had a bad experience. It\'s genuinely the highlight of my month.',
      rating: 5,
    },
  ],

  stats: [
    { value: '8+', label: 'Years in Business' },
    { value: '15K+', label: 'Happy Clients' },
    { value: '99%', label: 'Rebooking Rate' },
    { value: '5★', label: 'Average Rating' },
  ],

  about: {
    heading: 'A Sanctuary Built for You',
    body: 'Luxe Studio was born from a simple belief: every person deserves to feel extraordinary. Founded in 2017 by celebrity stylist Isabelle Fontaine, our studio blends a minimalist, spa-like environment with world-class technical skill. We invest in ongoing education so our team is always ahead of every trend — but our real obsession is understanding you, your hair, your routine, and your goals.',
  },

  contact: {
    heading: 'Book Your Appointment',
    address: '22 Bloom Lane, Soho, NY 10013',
    phone: '+1 (212) 555-0247',
    email: 'book@luxestudio.com',
  },

  social: {
    instagram: 'https://instagram.com/luxestudio',
    facebook: 'https://facebook.com/luxestudio',
    twitter: 'https://twitter.com/luxestudio',
  },
};