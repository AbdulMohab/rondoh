'use client';
/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { add, drop, empty, useBag } from '@/lib/bag';
import { BOX, count, flavor, MAX, MENU, total, usd, type FlavorId } from '@/lib/menu';
import { BoxScene } from './Scene';

export const BagIcon = () => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8h14l1 12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500" /></svg>;
export function BagLink() { const n = useBag().length; return <Link className="chip bag" href="/order" aria-label={`Your bag, ${n} ${n === 1 ? 'ring' : 'rings'}`}><BagIcon /><b key={n}>{n}</b></Link>; }

export function AddButton({ id, short = false }: { id: FlavorId; short?: boolean }) {
  const n = useBag().length, [done, setDone] = useState(false), f = flavor(id)!;
  useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(false), 1400); return () => clearTimeout(t); }, [done]);
  return <button type="button" className="btn" disabled={n >= MAX} onClick={() => { add(id); setDone(true); }}><span aria-live="polite">{n >= MAX ? 'Bag is full' : done ? 'In the bag' : short ? 'Add' : 'Add to bag'}</span><em>{usd(f.price)}</em></button>;
}
export function Lines() {
  const bag = useBag();
  return <ul className="lines">{MENU.map((f) => { const n = bag.filter((x) => x === f.id).length; return <li key={f.id} data-on={n > 0} style={{ '--c': f.light, '--d': f.deep } as React.CSSProperties}><img src={`/img/top-${f.id}.webp`} alt="" width={256} height={256} loading="lazy" /><p><b>{f.name}</b>{usd(f.price)}</p><button type="button" onClick={() => drop(f.id)} disabled={!n} aria-label={`One less ${f.name}`}>&minus;</button><output aria-label={`${f.name} in your bag`}>{n}</output><button type="button" onClick={() => add(f.id)} disabled={bag.length >= MAX} aria-label={`One more ${f.name}`}>+</button></li>; })}</ul>;
}
export const boxOf = (bag: FlavorId[]) => { const b = Math.max(0, Math.ceil(bag.length / 6) - 1); return { b, items: bag.slice(b * 6, b * 6 + 6) }; };
export function Sum() {
  const bag = useBag(), sum = total(bag), full = bag.reduce((s, x) => s + flavor(x)!.price, 0), left = (6 - bag.length % 6) % 6;
  return <div className="sum" aria-live="polite"><strong>{usd(sum)}</strong><p>{!bag.length ? `Any six rings for ${usd(BOX)}.` : left ? `${left} more ${left === 1 ? 'fills' : 'fill'} this box. Any six for ${usd(BOX)}.` : full > sum ? `You save ${usd(full - sum)} with the box price.` : 'Your box is full.'}</p></div>;
}
/** The builder on the home page. */
export function Builder() {
  const bag = useBag(), { b, items } = boxOf(bag);
  return (
    <section className="build" id="box">
      <div className="build-art"><BoxScene items={items} box={b} />{bag.length > 6 && <p className="boxno">Box {b + 1}</p>}</div>
      <div className="build-list"><h2>Build your box.</h2><Lines /><Sum /><div className="row"><Link className="btn dark" href="/order">Order this box</Link>{bag.length ? <button type="button" className="btn line" onClick={empty}>Empty it</button> : <button type="button" className="btn line" onClick={() => add('straw', 'cocoa', 'pista', 'lemon', 'berry', 'straw')}>Fill it for me</button>}</div></div>
    </section>
  );
}
export const Items = ({ list }: { list: readonly string[] }) => <ul className="items">{count(list).map(({ f, n }) => <li key={f.id}><img src={`/img/top-${f.id}.webp`} alt="" width={256} height={256} /><span>{f.name}</span><b>{n}</b></li>)}</ul>;
