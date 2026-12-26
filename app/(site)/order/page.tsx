import type { Metadata } from 'next';
import { OrderForm } from '@/components/Order';
export const metadata: Metadata = { title: 'Order', description: 'Fill a box and collect it from the counter.' };
export default function Page() { return <main className="page wide"><h1 className="sr">Order</h1><OrderForm /></main>; }
