import { body, fail, guard, sameOrigin, str, tooMany } from '@/lib/http';
import { items, total, WHEN, type When } from '@/lib/menu';
import { isOpen, newCode, orders, type OrderDoc } from '@/lib/orders';
import { shop } from '@/lib/shop';

export const POST = (req: Request) => guard(async () => {
  if (!sameOrigin(req)) return fail(403, 'Request refused.');
  const b = await body(req), requestId = str(b?.requestId, 60);
  if (!b || requestId.length < 16) return fail(400, 'We could not read that order.');
  const col = await orders();
  // the same click sent twice gives the same order back
  const before = await col.findOne({ requestId });
  if (before) return Response.json({ code: before.code });

  const list = items(b.items), name = str(b.name, 80), phone = str(b.phone, 30), note = str(b.note, 200), place = shop(b.shop), when = str(b.when, 20);
  if (!list) return fail(400, 'Your bag is empty, or has more than 24 rings in it.');
  const fields: Record<string, string> = {};
  if (name.length < 2) fields.name = 'Add a name for the bag.';
  if (phone.replace(/\D/g, '').length < 7) fields.phone = 'Add a phone number with at least 7 digits.';
  if (!place) fields.shop = 'Choose a shop.';
  if (!Object.hasOwn(WHEN, when)) fields.when = 'Choose a time.';
  if (!place || Object.keys(fields).length) return fail(400, 'Please check the marked fields.', { fields });

  // the price is always worked out here, never taken from the browser
  const sum = total(list);
  if (b.expected !== sum) return fail(409, 'The price has changed. Please reload the page and check the new total.');
  if (await tooMany(req, 'order', 8, 10)) return fail(429, 'That is a lot of orders. Please wait ten minutes and try again.');
  if (!(await isOpen())) return fail(409, 'We have sold out for now, so online orders are paused. Please call the shop.');

  const now = new Date(), doc: OrderDoc = { code: newCode(), requestId, status: 'placed', items: list, total: sum, shop: place.id, when: when as When, name, phone, note, steps: [{ status: 'placed', at: now }], createdAt: now };
  try { await col.insertOne(doc); } catch (e) {
    const twin = (e as { code?: number }).code === 11000 ? await col.findOne({ requestId }) : null;
    if (twin) return Response.json({ code: twin.code });
    throw e;
  }
  return Response.json({ code: doc.code }, { status: 201 });
});
