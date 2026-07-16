import type { Metadata } from 'next';
import { Space_Grotesk, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: 'Mohsin Kamran — Tech Lead & Software Architect',
  description:
    'Tech Lead and Software Architect in Riyadh — 6+ years shipping web, mobile, desktop and AI-powered automation across ecommerce, fintech and enterprise.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={grotesk.variable + ' ' + mono.variable}>
      <body style={{ fontFamily: 'var(--font-sans), sans-serif' }}>{children}</body>
    </html>
  );
}
