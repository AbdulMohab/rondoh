'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { empty, useBag } from '@/lib/bag';
import { flavor, total, usd, WHEN } from '@/lib/menu';
import { SHOPS, shop } from '@/lib/shop';
import { LABEL, type PublicOrder, type Status } from '@/lib/types';
import { boxOf, Items, Lines, Sum } from './Bag';
import { Field, useForm } from './Form';
import { BoxScene, RingScene } from './Scene';

export function OrderForm() {
  const bag = useBag(), router = useRouter(), id = useRef(''), [shut, setShut] = useState(false), { b, items } = boxOf(bag), [held, setHeld] = useState(items);
  const f = useForm<{ code: string }>('/api/orders', ({ code }) => { setHeld(items); setShut(true); if (innerWidth < 821) scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(() => { empty(); router.push('/order/' + code); }, 1700); });
  // a new bag is a new order, so it gets a new request number
  useEffect(() => { id.current = crypto.randomUUID(); }, [bag]);
  return (
    <div className="order">
      <div className="order-art"><BoxScene items={shut ? held : items} box={b} shut={shut} /></div>
      <form className="form" onSubmit={(e) => { if (shut) { e.preventDefault(); return; } f.send(e, { items: bag, expected: total(bag), requestId: id.current }); }} noValidate>
        <h2>{shut ? 'Boxed up.' : 'What are you having?'}</h2><Lines /><Sum />
        <div className="half"><label className="field">Shop<select name="shop">{SHOPS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label><label className="field">Ready<select name="when">{Object.entries(WHEN).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label></div>
        <div className="half"><Field label="Name on the bag" autoComplete="given-name" maxLength={80} {...f.bind('name')} /><Field label="Phone" type="tel" autoComplete="tel" maxLength={30} {...f.bind('phone')} /></div>
        <Field label="Note for the kitchen (optional)" maxLength={200} {...f.bind('note')} />
        {f.error && <p className="warn" role="alert">{f.error}</p>}
        <button className="btn" disabled={f.busy || shut || !bag.length}>{shut ? 'Order sent' : f.busy ? 'Sending' : bag.length ? `Place order, ${usd(total(bag))}` : 'Pick a ring first'}</button>
        <p className="hint">Demo shop: please use made-up details. Nothing is baked and no payment is taken.</p>
      </form>
    </div>
  );
}
const WAY: Status[] = ['placed', 'glazing', 'ready', 'collected'];
export function OrderStatus({ first }: { first: PublicOrder }) {
  const [o, setO] = useState(first), step = WAY.indexOf(o.status), over = o.status === 'cancelled' || o.status === 'collected', place = shop(o.shop);
  useEffect(() => { if (over) return; const t = setInterval(async () => { if (document.hidden) return; try { const r = await fetch('/api/orders/' + o.code); if (r.ok) setO(await r.json()); } catch { /* try again next time */ } }, 5000); return () => clearInterval(t); }, [o.code, over]);
  const f = flavor(o.items[0])!;
  return (
    <main className="status" style={{ background: `radial-gradient(circle at 30% 45%, ${f.light}, ${f.deep})`, color: f.ink }}>
      <div className="status-art">{o.status !== 'cancelled' && <RingScene id={f.id} step={step >= 2 ? 2 : step} />}</div>
      <div><h1>{LABEL[o.status]}.</h1><p className="lead">{o.status === 'cancelled' ? 'This order was cancelled. Nothing was charged.' : o.status === 'collected' ? 'Enjoy. Napkins are in the bag.' : o.status === 'ready' ? `Your donuts are waiting at ${place?.name}. Show this code at the counter.` : `${WHEN[o.when]}, at ${place?.name}. Show this code at the counter.`}</p>
        <div className="form"><p className="code">{o.code}</p>{o.status !== 'cancelled' && <ol className="way">{WAY.map((s, i) => <li key={s} data-on={i <= step} aria-current={i === step ? 'step' : undefined}>{LABEL[s]}</li>)}</ol>}<Items list={o.items} /><p className="paid"><span>Pay at the counter</span><strong>{usd(o.total)}</strong></p><div className="row"><Link className="btn" href="/menu">Order more</Link><Link className="btn line" href="/shops">Find the shop</Link></div></div></div>
    </main>
  );
}
export function Find() {
  const router = useRouter(), [bad, setBad] = useState('');
  return <form className="form" noValidate onSubmit={async (e) => { e.preventDefault(); const c = String(new FormData(e.currentTarget).get('code')).trim(); if (!c) { setBad('Type the code from your order.'); return; } try { const r = await fetch('/api/orders/' + encodeURIComponent(c)); const j = await r.json(); if (r.ok) router.push('/order/' + j.code); else setBad(j.error); } catch { setBad('No connection. Please try again.'); } }}><Field label="Order code" name="code" autoComplete="off" maxLength={24} placeholder="RON-7K2MQ-4XW9C" error={bad} clear={() => setBad('')} /><button className="btn">Find it</button></form>;
}
