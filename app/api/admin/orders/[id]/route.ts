import { ObjectId } from 'mongodb';
import { adminOnly } from '@/lib/auth';
import { body, fail, str } from '@/lib/http';
import { orders, toAdmin } from '@/lib/orders';
import type { Status } from '@/lib/types';

// an order only moves one step forward, or is cancelled before it is collected
const FROM: Partial<Record<Status, Status[]>> = { glazing: ['placed'], ready: ['glazing'], collected: ['ready'], cancelled: ['placed', 'glazing', 'ready'] };
export const PATCH = (req: Request, { params }: { params: Promise<{ id: string }> }) => adminOnly(req, async () => {
  const { id } = await params, status = str((await body(req))?.status, 20) as Status, from = Object.hasOwn(FROM, status) ? FROM[status] : undefined;
  if (!/^[a-f\d]{24}$/.test(id) || !from) return fail(400, 'That change is not possible.');
  const o = await (await orders()).findOneAndUpdate({ _id: new ObjectId(id), status: { $in: from } }, { $set: { status }, $push: { steps: { status, at: new Date() } } }, { returnDocument: 'after' });
  return o ? Response.json(toAdmin(o)) : fail(409, 'That order has already moved on. The list is up to date now.');
});
