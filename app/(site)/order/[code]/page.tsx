import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { OrderStatus } from '@/components/Order';
import { orders, tidyCode, toPublic } from '@/lib/orders';
export const metadata: Metadata = { title: 'Your order', robots: { index: false } };
export default async function Page({ params }: { params: Promise<{ code: string }> }) { const code = tidyCode((await params).code), o = code ? await (await orders()).findOne({ code }) : null; if (!o) notFound(); return <OrderStatus first={toPublic(o)} />; }
