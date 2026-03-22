// src/config/restaurant.config.ts
import { SiteConfig } from './types';

export const restaurantConfig: SiteConfig = {
  name: 'Bella Cucina',
  tagline: 'Where every meal is a memory',
  description:
    'Bella Cucina — authentic Italian dining in the heart of the city. Dine in, takeaway, private events and catering.',
  primaryColor: '#C0392B',
  accentColor: '#E74C3C',
  contactEmail: 'hello@bellacucina.com',

  nav: [
    { label: 'Menu', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    headline: 'Where Every Meal\nIs a Memory',
    subline:
      'Hand-rolled pasta, wood-fired pizzas, and a wine list curated with love. Experience Italy without leaving the city.',
    cta: 'Reserve a Table',
    ctaSecondary: 'View Menu',
  },

  services: [
    {
      title: 'Dine In',
      description:
        'Immerse yourself in a warm, candlelit atmosphere crafted to make every meal feel like a celebration.',
      icon: 'UtensilsCrossed',
    },
    {
      title: 'Takeaway',
      description:
        'Bring Bella Cucina home. Our full menu — including freshly baked bread and desserts — is available to go.',
      icon: 'ShoppingBag',
    },
    {
      title: 'Private Events',
      description:
        'Host your anniversary, birthday, or corporate dinner in our exclusive private dining room. Seats up to 40 guests.',
      icon: 'CalendarDays',
    },
    {
      title: 'Catering',
      description:
        'Let us bring the feast to you. Full-service catering for weddings, galas, and corporate events across the city.',
      icon: 'ChefHat',
    },
  ],

  testimonials: [
    {
      name: 'Sophia Marchetti',
      role: 'Food Critic, City Bites',
      quote:
        'The truffle tagliatelle alone is worth crossing the city for. Bella Cucina is the real deal — every detail is perfect.',
      rating: 5,
    },
    {
      name: 'James Harrington',
      role: 'Regular Guest',
      quote:
        'We celebrated our anniversary here and the team made it absolutely magical. The tasting menu was extraordinary.',
      rating: 5,
    },
    {
      name: 'Priya Nair',
      role: 'Wedding Client',
      quote:
        'Their catering team handled our 200-guest wedding flawlessly. Food was stunning, presentation even better.',
      rating: 5,
    },
  ],

  stats: [
    { value: '12+', label: 'Years of Excellence' },
    { value: '40K+', label: 'Happy Diners' },
    { value: '98%', label: 'Satisfaction Rate' },
    { value: '3', label: 'Awards Won' },
  ],

  about: {
    heading: 'Crafted with Passion, Served with Heart',
    body: 'Founded in 2012 by Chef Marco Conti, Bella Cucina began as a small trattoria with a big dream — to bring the honest, generous cooking of his grandmother\'s Emilian kitchen to the city. Today it\'s a beloved institution, but the heart remains the same: the finest seasonal ingredients, recipes perfected over generations, and a team that treats every guest like family.',
  },

  contact: {
    heading: 'Make a Reservation',
    address: '14 Via Roma, Midtown, NY 10001',
    phone: '+1 (212) 555-0182',
    email: 'reservations@bellacucina.com',
  },

  social: {
    instagram: 'https://instagram.com/bellacucina',
    facebook: 'https://facebook.com/bellacucina',
  },
};