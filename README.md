# visualshot-support

Next.js app with:
- **`/`** — VisualShot iOS app support page
- **`/animation`** — Three.js "Nebula Drift" demo (R3F)
- **`/stroved`** — Stroved promo landing page with embedded 30s Remotion video

## Run locally

```bash
npm install
npm run dev          # Next.js at http://localhost:3000
npm run build        # production build
npm run remotion:studio   # Remotion preview UI at http://localhost:3001
```

## Re-render the Stroved promo video

The 30s promo lives at `public/videos/stroved-30s.mp4` and is committed so Vercel can serve it directly from the CDN.

```bash
npm run remotion:render          # 1080×1920 H.264, CRF 18, ~5–10 min
npm run remotion:render:fast     # CRF 28, ~3–5 min, for previews
```

Three of the seven scenes (brand reveal, weekly chart, habit grid) use real Three.js via `@remotion/three`. If renders crash mid-way (OOM with WebGL contexts), lower the concurrency: `--concurrency=1`.

## Swap in real Stroved content

Every Stroved-specific string, color, and data point lives in **`lib/content.ts`** — one file. Edit it, re-run `npm run remotion:render`, and the entire promo (video + landing page) updates.

Sections in `lib/content.ts`:
- `brand` — name, tagline, palette
- `hook` — second-scene headline
- `features` — 3 feature scenes (headline, screen UI data: ring/chart/streak)
- `proof` — testimonials + star rating
- `cta` — final-scene wordmark and button
- `landing` / `featureCards` — copy for the `/stroved` page

## Remotion license

Free for individuals and companies up to 3 people. See https://remotion.dev/license — buy a commercial license before shipping if your team is larger.

## Hosting

GitHub repository connected to Vercel. Pushes to any branch get a preview deployment automatically.
