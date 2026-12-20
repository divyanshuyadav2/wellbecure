# Wellbecure Pharmaceuticals — website

Next.js 16 (App Router, TypeScript, Tailwind CSS 4) with a 3D, animated front end built on
three.js / React Three Fiber. It replaces the earlier Angular site and keeps its content, links,
Google verification tag and Organization JSON-LD.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000 (add -- -p 3005 to use another port)
npm run build      # production build
npm start          # serve the production build
```

## Pages

| Route | What is on it |
| --- | --- |
| `/` | Hero (3D DNA helix, capsules, bloom) → product ribbon → About (Pan India city network) → Journey timeline → Why Wellbecure → Vision & Mission → Divisions (3D stomach) → Best products → New launches teaser → Contact |
| `/products` | All products, category filter, 3D tilt cards, "View in 3D" pack viewer |
| `/new-launches` | New products with large rotating 3D packs |

`sitemap.xml` and `robots.txt` are generated from `src/app/sitemap.ts` and `src/app/robots.ts`.

## Changing content

Everything the site says lives in **`src/data/company.ts`**:

- `COMPANY` – name, year established, phone, email, address, Facebook URL (shown in the footer once set), Google verification code.
- `ABOUT`, `JOURNEY`, `PILLARS`, `VISION`, `MISSION`, `MOTTO` – section text.
- `DIVISIONS` – add an entry and the home page shows another division card.
- `PRODUCTS` – one entry per product. Useful fields:
  - `featured: true` → shown under **Best products** on the home page.
  - `isNew: true` → shown on **New Launches**.
  - `buyUrl` → "Buy on 1mg" button; `null` shows "Enquire" (opens an email).
  - `pack: "box" | "jar"` → depth of the 3D pack; `size` is the photo's pixel size.
  - `accent` → glow colour behind the pack.
- Product photos go in `public/img/products/`.

## Changing colours, speed and 3D

- **Site colours**: the `@theme` block at the top of `src/app/globals.css` (`--color-brand`, `--color-aqua`, `--color-accent`, …).
- **3D colours**: `PALETTE` in `src/components/three/shared.tsx`.
- **Hero 3D** (`src/components/three/BackgroundScene.tsx`):
  - helix spin speed: `helix.current.rotation.y += dt * 0.45`
  - number of capsules / molecules: `Capsules count={compact ? 5 : 9}`, `Molecules count={compact ? 28 : 60}`
  - bloom strength: `<Bloom intensity={0.7} … />`
- **City network** (`NetworkScene.tsx`): the `CITIES` list (latitude, longitude). No country outline is drawn on purpose.
- **Stomach model** (`StomachScene.tsx`): shape points in `stomachGeometry()`, hover spin speed `hovered ? 1.1 : 0.3`.
- **Card tilt**: `<Tilt max={10}>` (degrees). **Scroll reveals**: `Reveal` / `FlipIn` in `src/components/animations/index.tsx`.
- **Smooth scroll**: `lerp` in `src/components/animations/SmoothScroll.tsx` (lower = smoother/slower).

All models are procedural (built in code), so there are no 3D model files or licences to manage.

## Performance and accessibility

- three.js (~1 MB) is **not** downloaded during the first page load. Each scene loads after the
  visitor's first interaction (mouse move, tap, wheel or key) and only when it is near the screen
  (`src/components/three/index.tsx`). Before that, a soft gradient / the product photo is shown.
- Canvases stop rendering when off screen; pixel ratio is capped at 1.5; phones get fewer
  objects and no bloom.
- `prefers-reduced-motion`: 3D is drawn once (static), smooth scroll and looping animations are off.
- No WebGL: the gradient background and product photos are shown instead.
- All text is real HTML (never inside the canvas); headings are in order; colours meet WCAG AA contrast.

## Deploying on Vercel

No `vercel.json` is needed. If the Vercel project was set up for the old Angular site, open
**Project → Settings → Build & Deployment** and set **Framework Preset = Next.js**, and clear any
custom Build Command / Output Directory (`dist/...`) so the defaults are used.
