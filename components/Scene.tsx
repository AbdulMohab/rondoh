'use client';
import { useEffect, useRef, type RefObject } from 'react';
import type { FlavorId } from '@/lib/menu';

/** Runs `start` once the element is close to the screen, and its clean-up when the page goes. */
export function useNear(host: RefObject<HTMLElement | null>, start: (el: HTMLElement) => Promise<() => void>) {
  const run = useRef(start); run.current = start;
  useEffect(() => {
    const el = host.current!; let end = () => {}, gone = false;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); run.current(el).then((f) => { if (gone) f(); else end = f; }).catch(() => { /* no 3D here: the page works without it */ }); }, { rootMargin: '700px' });
    io.observe(el); return () => { gone = true; io.disconnect(); end(); };
  }, [host]);
}
/** The open box. It always follows the bag. */
export function BoxScene({ items, shut = false, box = 0 }: { items: FlavorId[]; shut?: boolean; box?: number }) {
  const host = useRef<HTMLDivElement>(null), state = useRef({ items, shut, box }); Object.assign(state.current, { items, shut, box });
  useNear(host, async (el) => (await import('@/scene/small')).mountBox(el, state.current));
  return <div className="scene boxscene" ref={host} aria-hidden="true" />;
}
export function RingScene({ step, id }: { step: number; id: FlavorId }) {
  const host = useRef<HTMLDivElement>(null), state = useRef({ step, id }); state.current.step = step;
  useNear(host, async (el) => (await import('@/scene/small')).mountRing(el, state.current));
  return <div className="scene" ref={host} aria-hidden="true" />;
}
