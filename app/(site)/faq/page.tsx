import type { Metadata } from 'next';
import Faq from '@/components/Faq';
import { ASKS } from '@/lib/questions';
export const metadata: Metadata = { title: 'Questions', description: 'Freshness, allergens, boxes and orders.' };
export default function Page() { return <main className="page"><h1>Questions</h1><Faq list={ASKS} /></main>; }
