# business-landing

A config-driven Next.js landing page that renders three completely different sites from a single codebase. Swap one file → new brand, colors, copy, and icons. Zero component changes.

Built as a Fiverr portfolio piece — three live demos, one 10-day sprint.

---

## The idea

Most agency landing pages are one-offs. This one isn't. A single `SiteConfig` TypeScript interface drives every string, color, and icon across the entire page. The dynamic route `[variant]/page.tsx` maps a URL slug to a config object and passes it as props. CSS variables injected at the layout level mean brand colors propagate everywhere without a single hardcoded hex.

```
/restaurant  →  restaurantConfig  →  #C0392B  →  Bella Cucina
/salon       →  salonConfig       →  #C2185B  →  Luxe Studio
/gym         →  gymConfig         →  #1565C0  →  Iron Peak Fitness
```

---

## Stack

```
Next.js 16        App Router, Turbopack, generateStaticParams
TypeScript 5      Strict mode, path aliases (@/*)
Tailwind CSS v4   @theme config in CSS, no tailwind.config.ts
Framer Motion 12  motion.create(), useScroll, useTransform, useSpring
Lenis             Smooth scroll, exposed on window.lenis for anywhere-access
Swiper.js         Coverflow carousel, custom nav refs
Lucide React      Tree-shakeable SVGs via DynamicIcon resolver
Sonner            Toast notifications, dark theme
Web3Forms         Zero-backend contact form delivery
next/font         Inter + Playfair Display, zero CLS
```

---

## Architecture

### Config system

```ts
// src/config/types.ts
export interface SiteConfig {
  name: string
  tagline: string
  description: string
  primaryColor: string      // '#C0392B'
  accentColor: string       // '#E74C3C'
  contactEmail: string
  nav: NavItem[]
  hero: HeroConfig
  services: ServiceItem[]   // icon: string — resolved by DynamicIcon
  testimonials: TestimonialItem[]
  stats: StatItem[]
  about: AboutConfig
  contact: ContactConfig
  social: SocialConfig
}
```

```ts
// src/config/index.ts
export const configs: Record<string, SiteConfig> = {
  restaurant: restaurantConfig,
  salon: salonConfig,
  gym: gymConfig,
};
```

```tsx
// src/app/[variant]/page.tsx
export default async function VariantPage({ params }: VariantPageProps) {
  const { variant } = await params;  // Next.js 15+: params is a Promise
  const config = configs[variant];
  if (!config) notFound();
  return <PageLayout config={config} variant={variant} />;
}
```

### CSS variable injection

Brand colors are injected as CSS custom properties on the root div. Every component reads `var(--brand-primary)` — none hardcode hex values.

```tsx
// src/components/layout/PageLayout.tsx
<div style={{
  '--brand-primary': config.primaryColor,
  '--brand-accent': config.accentColor,
} as React.CSSProperties}>
```

Tailwind v4 can't resolve CSS variables at JIT time, so brand-colored elements use `style={{ backgroundColor: 'var(--brand-primary)' }}` rather than utility classes.

### Lenis smooth scroll

Initialised once in `LenisProvider`, exposed on `window.lenis` so any component can trigger programmatic scroll without React context or prop drilling:

```ts
const lenis = (window as unknown as { lenis?: Lenis }).lenis;
lenis?.scrollTo('#contact', { offset: -80 });
```

Works automatically with Framer Motion's `useScroll` for parallax — no adapter needed.

---

## Project structure

```
src/
├── app/
│   ├── [variant]/page.tsx        ← dynamic route, async params (Next 15+)
│   ├── layout.tsx                ← fonts, LenisProvider, Sonner Toaster
│   ├── page.tsx                  ← redirects / → /restaurant
│   └── globals.css               ← @import "tailwindcss" + @theme block
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx            ← announcement bar, transparent → glass scroll
│   │   ├── Footer.tsx
│   │   └── PageLayout.tsx        ← CSS var injection, section composition
│   ├── sections/
│   │   ├── HeroSection.tsx       ← SplitText + conic-gradient beam + Particles
│   │   ├── ServicesSection.tsx   ← staggerChildren variants, spring card hover
│   │   ├── AboutSection.tsx      ← x-axis slide-in both columns, useInView
│   │   ├── StatsRow.tsx          ← useCountUp hook, parseStatValue
│   │   ├── TestimonialsSection.tsx ← Swiper coverflow, SpotlightCard pattern
│   │   └── ContactSection.tsx    ← floating labels, validation, Web3Forms
│   ├── ui/
│   │   ├── Button.tsx            ← motion.a / motion.button, spring physics
│   │   ├── SectionWrapper.tsx    ← whileInView fade+lift, once viewport
│   │   ├── DynamicIcon.tsx       ← string → Lucide component map
│   │   ├── ScrollProgressBar.tsx ← useScroll + useSpring scaleX
│   │   └── BackToTop.tsx         ← 50% scroll threshold, AnimatePresence
│   └── react-bits/
│       ├── SplitText.tsx         ← word tokeniser, stagger Variants
│       ├── Aurora.tsx            ← CSS blob animation, mix-blend-mode screen
│       ├── Particles.tsx         ← client-only (useEffect), seededRandom
│       └── BlurIn.tsx            ← motion.create(Tag), useInView blur→sharp
│
├── config/
│   ├── types.ts
│   ├── restaurant.config.ts
│   ├── salon.config.ts
│   ├── gym.config.ts
│   └── index.ts
│
├── hooks/
│   ├── useCountUp.ts             ← rAF loop, ease-out-cubic, stagger delay
│   └── useContactForm.ts         ← Web3Forms POST, sanitise, in-memory rate limit
│
└── lib/
    ├── lenis-provider.tsx        ← rAF loop, window.lenis, cleanup on unmount
    └── utils.ts                  ← cn() via clsx + tailwind-merge
```

---

## A few implementation notes

**`Particles.tsx` is client-only.** SSR produces full-precision floats; the browser serialises them with rounding. Rather than fight the hydration mismatch, particles are `useState(null)` on mount — server and initial client render both output an empty container, React is happy, particles populate after hydration.

**`BlurIn.tsx` uses `motion.create(Tag)`.** Framer Motion 12 deprecated `motion(Tag)` in favour of `motion.create()`. The `as` prop is typed as `ElementType` — not `keyof JSX.IntrinsicElements` — to avoid the JSX namespace error in strict TS.

**Variants type and `ease` arrays.** Framer Motion's `Variants` type requires `ease` to be typed as a tuple, not `number[]`. Use `[0.22, 1, 0.36, 1] as const` everywhere you pass a bezier curve inside a `Variants` object.

**`params` is a Promise in Next.js 15+.** Both `generateMetadata` and the page component are `async`, and `params` is awaited before accessing `.variant`.

**Web3Forms rate limit is client-side only.** A module-level `lastSubmitTime` variable enforces a 60s cooldown per browser session. Resets on page refresh. Sufficient for a portfolio project — move to Redis/Upstash for production at scale.

---

## Local setup

```bash
git clone https://github.com/yourusername/business-landing.git
cd business-landing
npm install

cp .env.local.example .env.local
# Add your Web3Forms key — get one free at https://web3forms.com
```

```bash
npm run dev
# → http://localhost:3000/restaurant
# → http://localhost:3000/salon
# → http://localhost:3000/gym
```

---

## Adding a variant

1. Create `src/config/myclient.config.ts` implementing `SiteConfig`
2. Register it in `src/config/index.ts`
3. Visit `/myclient`

That's the entire surface area of change for a new site.

---

## Environment variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Access key from [web3forms.com](https://web3forms.com) — ties form submissions to an email address |

---

## Known gotchas

- `color-mix(in srgb, ...)` requires a modern browser (Chrome 111+, Firefox 113+, Safari 16.2+). Falls back gracefully.
- Swiper CSS must be imported inside the component file, not globally, to avoid hydration issues with Turbopack.
- `transpilePackages: ['swiper']` may be required in `next.config.ts` depending on your Node version.
- Tailwind v4 drops `tailwind.config.ts` entirely. All theme customisation lives in the `@theme {}` block inside `globals.css`.

---

## Scripts

```bash
npm run dev      # Turbopack dev server
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # ESLint
```