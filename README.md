# Rondoh

Live: https://rondoh.netlify.app

A full stack 3D donut shop website (example brand) by Progriso: a flavor slider with liquid color changes, a scroll story that makes a donut from dough to sprinkles, a 3D box builder, ordering, live order status and a kitchen page.

Built with Next.js, React, three.js and MongoDB. Every donut, topping and ingredient is made in code. No photos, no downloaded models.

## Run it

```bash
npm install
npm run dev -- -p 3020
```

The first run makes `.env.local` with an admin password inside, and starts a small local database. Open http://localhost:3020, and `/admin` for the kitchen.

## Put it online

Set `MONGODB_URI`, `MONGODB_DB=rondoh`, `ADMIN_PASSWORD` (10+ characters) and `SESSION_SECRET` (32+ characters) in your host, then deploy. `netlify.toml` is ready for Netlify.

## Where things are

| Change | File |
|---|---|
| Flavors, words, prices, colors | `lib/menu.ts` |
| Shops, phone, email, hours | `lib/shop.ts` |
| Questions and answers | `lib/questions.ts` |
| Colors and layout | `app/globals.css` |
| Logo | `components/Logo.tsx` |
| 3D donuts, glaze and ingredients | `scene/donut.js` |
| Home page story | `scene/main.js` |
| Dripping color change | `scene/pour.js` |
| Box, order status and ending | `scene/small.js` |

If you change the 3D donuts, the small pictures in `public/img` stay as they were until you make new ones.

Fonts: Anton and Figtree (SIL Open Font License). Orders and messages delete themselves after 30 days.
