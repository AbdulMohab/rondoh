'use client';
import { useSyncExternalStore } from 'react';
import { items as check, MAX, type FlavorId } from './menu';

// The bag lives in this browser only, until the order is sent.
const KEY = 'rondoh-bag', NONE: FlavorId[] = [], subs = new Set<() => void>(); let bag: FlavorId[] | null = null;
const read = () => { if (!bag) { try { bag = check(JSON.parse(localStorage.getItem(KEY) ?? '[]')) ?? NONE; } catch { bag = NONE; } } return bag; };
const save = (next: FlavorId[]) => { bag = next; try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private window: keep it for this visit */ } subs.forEach((f) => f()); };
if (typeof window !== 'undefined') addEventListener('storage', (e) => { if (e.key === KEY) { bag = null; subs.forEach((f) => f()); } });
export const add = (...ids: FlavorId[]) => save([...read(), ...ids].slice(0, MAX));
export const drop = (id: FlavorId) => { const i = read().lastIndexOf(id); if (i >= 0) save(read().filter((_, j) => j !== i)); };
export const empty = () => save(NONE);
export const useBag = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, read, () => NONE);
