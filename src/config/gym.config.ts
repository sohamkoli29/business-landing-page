// src/config/gym.config.ts
import { SiteConfig } from './types';

export const gymConfig: SiteConfig = {
  name: 'Iron Peak Fitness',
  tagline: 'Built different. Every rep.',
  description:
    'Iron Peak Fitness — elite personal training, group classes, nutrition coaching, and recovery services. Built for those who refuse to settle.',
  primaryColor: '#1565C0',
  accentColor: '#1E88E5',
  contactEmail: 'hello@ironpeakfitness.com',

  nav: [
    { label: 'Programs', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Results', href: '#testimonials' },
    { label: 'Join', href: '#contact' },
  ],

  hero: {
    headline: 'Built Different.\nEvery Rep.',
    subline:
      'No fluff. No filler. Just elite coaching, science-backed programming, and a community that pushes you past what you thought was possible.',
    cta: 'Start Training',
    ctaSecondary: 'View Programs',
  },

  services: [
    {
      title: 'Personal Training',
      description:
        'One-on-one sessions with certified coaches who build your programme around your exact goals, schedule, and body.',
      icon: 'Dumbbell',
    },
    {
      title: 'Group Classes',
      description:
        'HIIT, strength circuits, and functional fitness. 20 classes a week. The energy of a team with the results of 1-on-1.',
      icon: 'Flame',
    },
    {
      title: 'Nutrition Coaching',
      description:
        'Performance nutrition plans built by registered dietitians. Fuel your training, accelerate your recovery, and see results faster.',
      icon: 'Trophy',
    },
    {
      title: 'Recovery',
      description:
        'Cold plunge, infrared sauna, sports massage, and mobility sessions. Train harder by recovering smarter.',
      icon: 'Zap',
    },
  ],

  testimonials: [
    {
      name: 'Marcus Reid',
      role: 'Member, 2 Years',
      quote:
        'I lost 24 kg in 9 months with the nutrition + training combo. The coaches are genuinely invested in your success. Best decision I\'ve ever made.',
      rating: 5,
    },
    {
      name: 'Tasha Williams',
      role: 'Marathon Runner',
      quote:
        'My 5K time dropped by 4 minutes in 3 months. The programming here is on a completely different level. Science-backed, no bro-science.',
      rating: 5,
    },
    {
      name: 'Devon Clarke',
      role: 'Competitive Powerlifter',
      quote:
        'Added 30 kg to my total in one prep cycle. The coaching staff here knows exactly what they\'re doing. The facilities are world class too.',
      rating: 5,
    },
  ],

  stats: [
    { value: '5+', label: 'Years of Results' },
    { value: '2,400+', label: 'Members Trained' },
    { value: '94%', label: 'Goal Achievement Rate' },
    { value: '12', label: 'Certified Coaches' },
  ],

  about: {
    heading: 'Where Average Goes to Die',
    body: 'Iron Peak Fitness was built in 2019 by former professional athlete and S&C coach Devon Mercer with one obsession: results. Not the "feel-good participation trophy" kind — the measurable, photograph-able, PR-breaking kind. We built the facility, hired the best coaches in the city, and created a system that works for absolute beginners and competitive athletes alike. If you\'re serious about change, you\'ve found your home.',
  },

  contact: {
    heading: 'Start Your Journey',
    address: '8 Steel Avenue, Chelsea, NY 10011',
    phone: '+1 (212) 555-0391',
    email: 'join@ironpeakfitness.com',
  },

  social: {
    instagram: 'https://instagram.com/ironpeakfitness',
    facebook: 'https://facebook.com/ironpeakfitness',
    twitter: 'https://twitter.com/ironpeakfitness',
  },
};