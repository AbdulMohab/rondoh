/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import Link from 'next/link';
import { CO, SHOPS } from '@/lib/shop';
export const metadata: Metadata = { title: 'Shops', description: 'Two shops, with opening hours.' };
export default function Page() { return <main className="page"><h1>Two shops,<br />one smell.</h1><div className="shops">{SHOPS.map((s, i) => <article key={s.id} data-n={i}><img src={`/img/ring-${i ? 'berry' : 'lemon'}.webp`} alt="" width={640} height={640} /><h2>{s.name}</h2><p>{s.about}</p><p><b>{s.street}</b></p><dl>{s.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl><div className="row"><Link className="btn" href="/order">Order to collect</Link><a className="btn line" href={`tel:${CO.tel}`}>{CO.phone}</a></div></article>)}</div></main>; }
