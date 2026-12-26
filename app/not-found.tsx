import Link from 'next/link';
import Logo from '@/components/Logo';
export default function NotFound() { return <main className="page lost"><Link href="/" aria-label="Rondoh, home"><Logo /></Link><h1>Just a hole here.</h1><p className="lead">That page or order code does not exist. Demo orders are removed after 30 days.</p><div className="row"><Link className="btn dark" href="/">Go home</Link><Link className="btn line" href="/track">Try another code</Link></div></main>; }
