import { adminOnly } from '@/lib/auth';
import { settings } from '@/lib/orders';
import { body, fail } from '@/lib/http';

export const PATCH = (req: Request) => adminOnly(req, async () => {
  const open = (await body(req))?.open;
  if (typeof open !== 'boolean') return fail(400, 'That change is not possible.');
  await (await settings()).updateOne({ _id: 'shop' }, { $set: { open } }, { upsert: true });
  return Response.json({ open });
});
