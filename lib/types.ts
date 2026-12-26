import type { FlavorId, When } from './menu';
export type Status = 'placed' | 'glazing' | 'ready' | 'collected' | 'cancelled';
/** What anyone holding the order code may see. No name or phone number. */
export type PublicOrder = { code: string; status: Status; items: FlavorId[]; total: number; shop: string; when: When; steps: { status: Status; at: string }[]; createdAt: string };
/** What the kitchen page sees. */
export type AdminOrder = PublicOrder & { id: string; name: string; phone: string; note: string };
export type MessageKind = 'contact' | 'party';
export type Message = { id: string; kind: MessageKind; name: string; email: string; company: string; detail: string; text: string; handled: boolean; createdAt: string };
export const LABEL: Record<Status, string> = { placed: 'Order in', glazing: 'Being glazed', ready: 'Ready to collect', collected: 'Collected', cancelled: 'Cancelled' };
