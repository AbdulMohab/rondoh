import Link from 'next/link';
import { Builder } from '@/components/Bag';
import End from '@/components/End';
import Story from '@/components/Story';
import { SHOPS } from '@/lib/shop';
export default function Page() {
  return <main><Story /><Builder />
    <section className="duo"><Link className="pink" href="/parties"><h2>Feeding<br />a crowd?</h2><p>From 24 rings to a whole wedding, in any colors you like.</p><span className="btn">Plan a party</span></Link><Link className="blue" href="/shops"><h2>Come and<br />watch.</h2><p>{SHOPS.map((s) => s.name).join(' and ')}. The glazing table faces the street.</p><span className="btn">Find a shop</span></Link></section>
    <End /></main>;
}
