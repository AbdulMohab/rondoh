import { randomInt } from 'node:crypto';
import type { ObjectId, WithId } from 'mongodb';
import { getDb } from './db';
import type { FlavorId, When } from './menu';
import type { AdminOrder, PublicOrder, Status } from './types';

export type OrderDoc = { _id?: ObjectId; code: string; requestId: string; status: Status; items: FlavorId[]; total: number; shop: string; when: When; name: string; phone: string; note: string; steps: { status: Status; at: Date }[]; createdAt: Date };
export const orders = async () => (await getDb()).collection<OrderDoc>('orders');
export const settings = async () => (await getDb()).collection<{ _id: string; open: boolean }>('settings');
export const isOpen = async () => (await (await settings()).findOne({ _id: 'shop' }))?.open ?? true;

const ABC = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // no 0, 1, I or O, so a code is easy to read out
export const newCode = () => { const c = Array.from({ length: 10 }, () => ABC[randomInt(ABC.length)]).join(''); return `RON-${c.slice(0, 5)}-${c.slice(5)}`; };
export const tidyCode = (s: string) => { const c = s.toUpperCase().replace(/[^A-Z0-9]/g, ''); return /^RON[2-9A-HJ-NP-Z]{10}$/.test(c) ? `RON-${c.slice(3, 8)}-${c.slice(8)}` : ''; };
export const toPublic = (o: OrderDoc): PublicOrder => ({ code: o.code, status: o.status, items: o.items, total: o.total, shop: o.shop, when: o.when, steps: o.steps.map((s) => ({ status: s.status, at: s.at.toISOString() })), createdAt: o.createdAt.toISOString() });
export const toAdmin = (o: WithId<OrderDoc>): AdminOrder => ({ ...toPublic(o), id: o._id.toHexString(), name: o.name, phone: o.phone, note: o.note });
