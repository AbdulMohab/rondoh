'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';
import { CO, SHOPS } from '@/lib/shop';
import { BagLink } from './Bag';
import Logo from './Logo';

const NAV = [['/menu', 'Menu'], ['/order', 'Order'], ['/parties', 'Parties'], ['/shops', 'Shops'], ['/about', 'About']];
export default function Shell({ children }: { children: ReactNode }) {
  const path = usePathname(), nav = useRef<HTMLDialogElement>(null); useEffect(() => { nav.current?.close(); }, [path]);
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <header className="head">
        <Link className="chip brand" href="/" aria-label="Rondoh, home"><Logo /></Link>
        <nav className="chip" aria-label="Main">{NAV.map(([h, t]) => <Link key={h} href={h} aria-current={path.startsWith(h) ? 'page' : undefined}>{t}</Link>)}</nav>
        <div className="tools"><BagLink /><button type="button" className="chip burger" onClick={() => nav.current?.showModal()} aria-label="Open the menu"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16" /></svg></button></div>
      </header>
      <dialog ref={nav} className="sheet" aria-label="Menu" onClick={(e) => { if ((e.target as HTMLElement).closest('a')) nav.current?.close(); }}>
        <div><Logo /><button type="button" className="btn line" onClick={() => nav.current?.close()}>Close</button></div>
        <nav>{[['/', 'Home'], ...NAV, ['/track', 'Find my order'], ['/contact', 'Contact']].map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}</nav>
      </dialog>
      <div id="content">{children}</div>
      <footer className="foot">
        <svg className="drips" viewBox="0 0 1440 150" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h1440v38c-30 0-34 40-62 40s-30-34-60-34-26 84-62 84-34-78-70-78-32 30-62 30-34-26-66-26-26 92-64 92-32-88-66-88-34 26-62 26-34-34-66-34-30 66-64 66-34-62-68-62-30 28-60 28-32-22-62-22-28 78-64 78-30-72-64-72-34 34-66 34-32-40-62-40-28 58-62 58-32-52-64-52-32 22-60 22-30-18-54-18-20 30-40 30S30 40 0 40z" /></svg>
        <div className="cols">
          <div><Logo /><p>{CO.phone}<br />{CO.email}</p></div>
          <nav aria-label="Eat"><h3>Eat</h3><Link href="/menu">Menu</Link><Link href="/order">Order</Link><Link href="/parties">Parties</Link><Link href="/track">Find my order</Link></nav>
          <nav aria-label="Rondoh"><h3>Rondoh</h3><Link href="/shops">Shops</Link><Link href="/about">About</Link><Link href="/faq">Questions</Link><Link href="/contact">Contact</Link></nav>
          {SHOPS.map((s) => <div key={s.id}><h3>{s.name}</h3>{s.hours.map(([d, h]) => <p key={d}>{d}<br /><b>{h}</b></p>)}</div>)}
        </div>
        <p className="legal"><span>Rondoh is an example brand. The shops, prices and addresses are made up.</span><span><Link href="/privacy">Privacy</Link> <Link href="/terms">Terms</Link> Designed and built by <a href="https://progriso.com">Progriso</a>.</span></p>
      </footer>
    </>
  );
}
