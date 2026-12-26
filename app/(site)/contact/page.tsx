import type { Metadata } from 'next';
import MessageForm from '@/components/Forms';
import { CO } from '@/lib/shop';
export const metadata: Metadata = { title: 'Contact', description: 'Call, email or write to Rondoh.' };
export default function Page() { return <main className="page two"><div><h1>Say hello</h1><p className="reach"><a href={`tel:${CO.tel}`}>{CO.phone}</a><a href={`mailto:${CO.email}`}>{CO.email}</a></p></div><MessageForm kind="contact" /></main>; }
