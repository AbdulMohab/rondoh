'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { useNear } from './Scene';
export default function End() {
  const root = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  useNear(host, async (el) => (await import('@/scene/small')).mountEnd(el, [...root.current!.querySelectorAll<HTMLElement>('.hole')], root.current!));
  return <section className="end" ref={root}><div className="end-top"><h2>Go on, then.</h2><Link className="btn dark" href="/#box">Build your box</Link></div><p className="mega" aria-hidden="true">R<span className="hole" />ND<span className="hole" />H</p><div className="scene endscene" ref={host} aria-hidden="true" /></section>;
}
