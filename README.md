# Prestige Hair Studio — Website

Premium website for **Prestige Hair Studio**, 1717 Locust St, Reno, NV 89502 (est. 2022).
Built by [Nexora Digital LLC](https://www.nexoradigital.live).

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide · self-hosted fonts (Oswald, Inter, Playfair Display).

## Run locally
```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

## Deploy on Vercel
1. Import the GitHub repo in Vercel — framework preset **Next.js**, no other settings needed.
2. Add the environment variables from `.env.example` (Project → Settings → Environment Variables).
3. Set `NEXT_PUBLIC_SITE_URL` to the final domain once it's connected, then redeploy.

## Edit content (no code knowledge needed)
| What | File |
|---|---|
| Address, hours, rating & review count, links, partners | `lib/site.ts` |
| Services & pricing | `lib/services.ts` |
| Barber profiles (photo, Instagram, bio, specialties, likes, portfolio) | `lib/barbers.ts` |
| Gallery, reels, community photos, social grid, reviews | `lib/media.ts` |
| Upcoming events (auto-hide after `endsAt`) | `lib/events.ts` |

- **Barber bios / likes:** add `bio`, `specialties` and `likes` to a barber in `lib/barbers.ts` — they appear on `/barbers/<slug>` automatically.
- **Reviews:** paste real Google reviews (with permission) into `reviews` in `lib/media.ts` — the carousel shows up automatically.
- **Photos:** drop `.webp`/`.jpg` files into `public/images/...` and reference them in the files above.

## Pages
- `/` — home: hero video, about, event, services (filters), barbers, appointment planner, experience, reels, gallery (filters + lightbox), community, reviews, FAQ, social, contact, CTA
- `/barbers/mikey`, `/barbers/aron`, `/barbers/daniel`, `/barbers/jaime` — individual profiles
- `/privacy`, custom 404, `/sitemap.xml`, `/robots.txt`, `/api/contact`

## Booking
SQUIRE remains the official booking system. The on-site planner only helps customers pick a service and barber, then sends them to SQUIRE. No availability is stored or shown on this site.

## Confirm with the owner before launch
- Hours (taken from the studio's own Instagram reel: Tue–Sat 9 AM–6 PM)
- Aron = @king_kutzzz and Jaime = @pablurrs (matched from the supplied list order)
- Map pin coordinates in `lib/site.ts`, current Google rating/count, individual SQUIRE links per barber
- The hero background video is a produced brand commercial (not footage of the actual studio); all other photos and reels are real Prestige content.
