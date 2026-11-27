# NOIRÉ PARFUMS — “Wear the Presence.”

A fictional premium men's fragrance e-commerce demonstration by RS Technology Group. **Every product, price, character and transaction is fictional.** No payments, card details, emails or orders are processed.

## Install and launch

Requires Node.js 20.9+ and Bun (version in `package.json`). No environment variables are needed.

```sh
bun install --frozen-lockfile
bun run dev          # http://localhost:3000
```

Checks and production:

```sh
bun run lint
bun run typecheck
bun run build
bun run start
```

## Routes

`/` Home · `/shop` Shop (search, filters, sort, favourites; supports `?collection=` and `?favourites=1`) · `/shop/[slug]` Product details for six fragrances · `/collections` · `/finder` Fragrance Finder quiz · `/about` · `/cart` · `/checkout` (simulated) · `/checkout/confirmation` (simulated order) · `/contact` (simulated form) · `/faq` · `/privacy` · `/terms`.

## Major interactions

| Experience | Where | How to trigger |
| --- | --- | --- |
| 3D bottle (Three.js / React Three Fiber) | Home hero, every product page | Drag to rotate 360°, scroll/pinch to zoom. Buttons: rotate left/right, zoom in/out, reset view. Focus the viewer and use ←/→/↑/↓ to rotate, `+`/`-` to zoom, `R` to reset, `S` to spray. |
| Cinematic spray | Same viewer | **Spray** button (or `S`): cap lifts, the atomiser presses, and a lit GPU particle mist leaves the nozzle and fills the scene. You can replay it. |
| Scroll story (GSAP ScrollTrigger) | Home, “The Ritual” | Scroll through ~3 screens: the bottle appears, the camera approaches, the cap lifts, the atomiser sprays, the mist spreads, the room warms to burgundy, the notes appear, then the product is revealed. Scrolling back reverses everything, including the mist, which is computed purely from scroll position. **Skip story ↓** is visible throughout, so users never need to scroll to the end. |
| Film “A Different Presence” | Home, film section | Plays when scrolled into view. Controls: play/pause, restart, captions toggle, scrubber, scene chapter buttons and a **Storyboard** view. |
| Fragrance pyramid | Home and product pages | Click/tap a tier, hover to preview, or use arrow keys / Home / End (ARIA tabs). Keyboard and click always override a hover preview, so the panel matches the selected tier. |
| Commerce | Shop → product → cart → checkout | Size variants, quantity, favourites and cart are persisted in `localStorage` (Zustand). Checkout uses React Hook Form + Zod and creates a simulated order. |

### About the film

The film is **original 2D vector animation (SVG), silent with captions**. It has one rigged character, Adrian, drawn by a single `Man` component. The same body, face, hair and pose rig are used in every scene. The tailored outfit is revealed over that same body with a clip mask, so his identity never changes. The guests (Camille and Marcus) are visibly different fictional characters. The film is stylised, not photoreal: generating photoreal footage of a consistent person wasn't practical locally. It is aspirational fiction and makes no product-effect claims.

## Fallbacks and accessibility

- **3D loading:** the still image (poster) shows until the first 3D frame is drawn. 3D controls appear only once the scene is ready, and Spray reads “Loading…” and stays disabled until then.
- **No WebGL, scene error, lost GPU context or a 15 s initialisation timeout:** the viewer switches to the accessible still-image state. The 3D controls are hidden, a short notice explains why, and **Spray** (or `S`) replays a light mist effect on the still. The scroll story keeps the campaign still as its backdrop, and its captions and notes still play in both directions.
- **Bottle materials:** the amber liquid is the refracting (transmission) volume, with a lit meniscus and an opaque dip tube refracted through it. The glass is a thin clear-coated outer shell and inner wall with a heavy transmissive base, catching strip-softbox reflections on its edges. A warm backlight card behind the bottle, echoing the campaign still, gives the liquid its glow.
- **GPU budget:** canvases mount only near the viewport and render frames only while in view. Device pixel ratio is capped at 1.5, the contact shadow is drawn once at 256 px, and phones use fewer mist particles.
- **Reduced motion** (`prefers-reduced-motion`): the scroll story becomes a static captioned 8-step sequence. The film opens in Storyboard mode, showing seven frames of the same character with captions, plus an opt-in “Play animated film”. Camera moves are instant and CSS animations are disabled.
- 3D scenes are code-split (`next/dynamic`, `ssr: false`) and mounted only when they come near the viewport. Lighting uses local Lightformers, so no HDR files are downloaded.
- No remote assets are loaded; all imagery is local (see “Imagery” below).

## Imagery

- **Campaign photography:** `public/images/noire-signature-campaign.webp` (1440×960, ~125 KB) is an AI-generated campaign still of the fictional NOIRÉ SIGNATURE. It appears as the editorial split section after the Home hero, delivered responsively through `next/image`. It is also the fast-loading poster behind the Signature 3D viewer and the scroll story while the 3D scenes initialise, and the still image if 3D is unavailable. It depicts a fictional product.
- **Illustration:** the six product images, ingredient artwork and the film are original vector illustrations generated in code. Each fragrance has its own liquid colour, cap form and backdrop, so all six are recognisable.
- The site also has visible focus styles, a skip link, keyboard access to every control and live-region status messages.

## Structure

- `src/lib`: product catalogue, Zustand store, cart totals, Zod resolver
- `src/components/three`: bottle model, mist shader, studio lighting, viewer and story scenes
- `src/components/film`: character rig, timeline and player
- `src/components/home/ScrollStory.tsx`: GSAP ScrollTrigger sequence
