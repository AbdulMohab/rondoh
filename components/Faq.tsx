import type { QA } from '@/lib/questions';
export default function Faq({ list, name = 'faq' }: { list: QA[]; name?: string }) { return <div className="faq">{list.map(([q, a]) => <details key={q} name={name}><summary>{q}</summary><p>{a}</p></details>)}</div>; }
