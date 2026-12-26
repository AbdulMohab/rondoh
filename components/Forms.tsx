'use client';
import { useState } from 'react';
import type { MessageKind } from '@/lib/types';
import { Field, useForm } from './Form';
export default function MessageForm({ kind }: { kind: MessageKind }) {
  const [ok, setOk] = useState(false), f = useForm('/api/messages', () => setOk(true)), party = kind === 'party';
  if (ok) return <div className="form" role="status"><h2>{party ? 'Request sent.' : 'Message sent.'}</h2><p>It is waiting on the kitchen page. This is a demo, so nobody will reply.</p></div>;
  return (
    <form className="form" onSubmit={(e) => f.send(e, { kind })} noValidate>
      <h2>{party ? 'Tell us the date' : 'Send a message'}</h2>
      <Field label="Name" autoComplete="name" maxLength={80} {...f.bind('name')} /><Field label="Email" type="email" autoComplete="email" maxLength={120} {...f.bind('email')} />
      {party && <div className="half"><Field label="Date" type="date" {...f.bind('date')} /><label className="field">How many rings?<select name="rings">{['24 to 48', '48 to 100', '100 to 200', 'More than 200'].map((o) => <option key={o}>{o}</option>)}</select></label></div>}
      <Field label={party ? 'Anything else? (optional)' : 'Message'} area maxLength={1000} {...f.bind('text')} />
      {f.error && <p className="warn" role="alert">{f.error}</p>}<button className="btn" disabled={f.busy}>{f.busy ? 'Sending' : party ? 'Ask for a price' : 'Send message'}</button>
      <p className="hint">Demo form: please use made-up details. They are deleted after 30 days.</p>
    </form>
  );
}
