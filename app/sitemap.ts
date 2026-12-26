import type { MetadataRoute } from 'next';
const base = process.env.NEXT_PUBLIC_SITE_URL || (process.env.NETLIFY && process.env.URL) || 'http://localhost:3020';
export default function sitemap(): MetadataRoute.Sitemap { return ['', '/menu', '/order', '/track', '/parties', '/shops', '/about', '/faq', '/contact', '/privacy', '/terms'].map((p) => ({ url: base + p })); }
