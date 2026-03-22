// src/app/layout.tsx — Dark redesign
// Sonner Toaster in dark theme to match site

import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Toaster } from 'sonner';
import { LenisProvider } from '@/lib/lenis-provider';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' });

export const metadata: Metadata = {
  title: 'Business Landing Page',
  description: 'A config-driven business landing page.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased" style={{ backgroundColor: '#080808' }}>
        <LenisProvider>
          {children}
        </LenisProvider>
        <Toaster
          position="bottom-right"
          theme="dark"
          richColors
          duration={5000}
          closeButton
        />
      </body>
    </html>
  );
}