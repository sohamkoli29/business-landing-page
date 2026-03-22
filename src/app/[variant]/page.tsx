// src/app/[variant]/page.tsx
// Day 8: passes variant string to PageLayout so ContactSection
// can include it in the form submission payload.

import { notFound } from 'next/navigation';
import { configs } from '@/config';
import { PageLayout } from '@/components/layout/PageLayout';
import type { Metadata } from 'next';

interface VariantPageProps {
  params: Promise<{ variant: string }>;
}

export function generateStaticParams() {
  return Object.keys(configs).map((variant) => ({ variant }));
}

export async function generateMetadata({ params }: VariantPageProps): Promise<Metadata> {
  const { variant } = await params;
  const config = configs[variant];
  if (!config) return {};
  return {
    title: `${config.name} — ${config.tagline}`,
    description: config.description,
    openGraph: {
      title: `${config.name} — ${config.tagline}`,
      description: config.description,
      type: 'website',
    },
  };
}

export default async function VariantPage({ params }: VariantPageProps) {
  const { variant } = await params;
  const config = configs[variant];
  if (!config) notFound();
  return <PageLayout config={config} variant={variant} />;
}