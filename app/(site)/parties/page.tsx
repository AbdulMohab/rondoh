/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import MessageForm from '@/components/Forms';
export const metadata: Metadata = { title: 'Parties', description: 'Glazed rings for birthdays, offices and weddings.' };
export default function Page() { return <main className="page two party"><div><h1>More rings than a wedding.</h1><p className="lead">Birthdays, offices, actual weddings. Pick any glaze color, add names in icing, and we will bring them over on the day.</p><ul className="ticks"><li>From 24 rings</li><li>Your colors, mixed to match</li><li>Three days of notice is enough</li></ul><div className="trio">{['berry', 'straw', 'pista'].map((k) => <img key={k} src={`/img/ring-${k}.webp`} alt="" width={640} height={640} />)}</div></div><MessageForm kind="party" /></main>; }
