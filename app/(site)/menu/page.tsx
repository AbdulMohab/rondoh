/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import Link from 'next/link';
import { AddButton } from '@/components/Bag';
import { BOX, MENU, usd } from '@/lib/menu';
export const metadata: Metadata = { title: 'Menu', description: 'Five glazed rings made fresh every morning, with prices and allergens.' };
export default function Page() { return <main className="menu"><header className="page-top"><h1>The menu</h1><p>Any six for {usd(BOX)}. <Link href="/order">Build a box</Link></p></header>{MENU.map((f) => <article key={f.id} id={f.id} style={{ background: `radial-gradient(circle at 28% 50%, ${f.light}, ${f.deep} 80%)`, color: f.ink }}><img src={`/img/ring-${f.id}.webp`} alt={`${f.name} ring`} width={640} height={640} /><div><h2>{f.name}</h2><p>{f.about}</p><p className="has">Contains {f.contains.toLowerCase()}</p><AddButton id={f.id} /></div></article>)}</main>; }
