import { body, fail, guard, isEmail, sameOrigin, str, tooMany } from '@/lib/http';
import { messages } from '@/lib/messages';
import type { MessageKind } from '@/lib/types';

export const POST = (req: Request) => guard(async () => {
  if (!sameOrigin(req)) return fail(403, 'Request refused.');
  const b = await body(req), fields: Record<string, string> = {}, kind: MessageKind = b?.kind === 'party' ? 'party' : 'contact';
  const name = str(b?.name, 80), email = str(b?.email, 120), text = str(b?.text, 1000), date = str(b?.date, 10);
  if (name.length < 2) fields.name = 'Add your name.';
  if (!isEmail(email)) fields.email = 'Add an email address, like sam@example.com.';
  if (kind === 'party' && !/^\d{4}-\d\d-\d\d$/.test(date)) fields.date = 'Choose the date of the event.';
  if (kind === 'contact' && text.length < 5) fields.text = 'Write a short message.';
  if (Object.keys(fields).length) return fail(400, 'Please check the marked fields.', { fields });
  if (await tooMany(req, 'message', 6, 30)) return fail(429, 'You have sent a few already. Please try again later.');
  await (await messages()).insertOne({ kind, name, email, company: '', detail: kind === 'party' ? `${date}, ${str(b?.rings, 40)}` : '', text, handled: false, createdAt: new Date() });
  return Response.json({ ok: true }, { status: 201 });
});
