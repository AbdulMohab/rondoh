import { fail, guard, tooMany } from '@/lib/http';
import { orders, tidyCode, toPublic } from '@/lib/orders';
export const GET = (req: Request, { params }: { params: Promise<{ code: string }> }) => guard(async () => {
  const code = tidyCode((await params).code);
  if (await tooMany(req, 'look', 200, 10)) return fail(429, 'Please wait a few minutes and try again.');
  const o = code ? await (await orders()).findOne({ code }) : null;
  return o ? Response.json(toPublic(o), { headers: { 'cache-control': 'no-store' } }) : fail(404, 'We cannot find that order.');
});
