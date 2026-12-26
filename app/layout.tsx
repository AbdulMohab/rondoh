import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

const base = process.env.NEXT_PUBLIC_SITE_URL || (process.env.NETLIFY && process.env.URL) || 'http://localhost:3020';
export const metadata: Metadata = {
  metadataBase: new URL(base), title: { default: 'Rondoh | Glazed rings, made this morning', template: '%s | Rondoh' },
  description: 'Five glazed rings made fresh every morning. Build a box, collect it warm. An example donut shop website by Progriso.',
  openGraph: { images: ['/img/share.jpg'], siteName: 'Rondoh' }, twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#FF7A9F' };
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth"><head><link rel="preload" href="/fonts/anton.woff2" as="font" type="font/woff2" crossOrigin="" /><link rel="preload" href="/fonts/figtree.woff2" as="font" type="font/woff2" crossOrigin="" /></head><body>{children}</body></html>;
}
