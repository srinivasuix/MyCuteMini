# MyCuteMini® — Homepage Redesign Concept

A standalone, mobile-first homepage concept for **MyCuteMini** (Chennai, India · Since 2014), built as an interactive client demonstration. This preview does not modify the live Shopify store or process real orders, uploads, or payments.

## Run Locally

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run lint
npm run build
npm run preview
```

## Architecture

- **Stack:** Vite + React 19 + TypeScript, self-hosted `@fontsource/fraunces` & `@fontsource/manrope` WOFF2 fonts, `lucide-react` icons, and modular CSS custom properties (`src/styles/tokens.css`, `src/styles/base.css`).
- **Components:**
  - `Header` — sticky editorial header with text-only brand wordmark and accessible mobile drawer (`Escape`, focus trap, scroll lock).
  - `Hero` — 45/55 asymmetrical split with immediate headline, CTA, trust note, and `heroSculpture` slot.
  - `Collection` & `ProductDialog` — all 5 verified categories with persistent INR starting prices, quick-look modal, official store links, and direct `"Select this mini"` builder prefill.
  - `Transformation` — honest side-by-side `"Reference photograph"` and `"Finished miniature"` showcase slots.
  - `Process` — 4-step commission flow with published 6–10 week delivery guidance and shipping policy link.
  - `CommissionBuilder` — interactive enquiry organiser with dynamic category/configuration reset, date validation, live summary, `"Demo — no message will be sent automatically"` review box, clipboard copy with `aria-live` feedback, and explicit official WhatsApp link.
  - `StudioStory` — Chennai 2014 narrative and verified press coverage links (The News Minute, Hindustan Times).
  - `FAQ` — 8-item accessible accordion covering pricing, photos, timelines, approvals, international orders, and return/cancellation policy.
  - `SocialGallery` — native horizontal `scroll-snap` gallery with accessible previous/next controls and official Instagram links.
  - `Footer` — deep berry CTA band, verified studio contacts, official links, and unofficial-concept notice.

## Replacing Concept Placeholders with Approved Assets

No external media is hotlinked or scraped. All image slots are managed in `src/data/assetManifest.ts` and rendered via `src/components/AssetFrame.tsx`.

To activate owner-approved photography:
1. Place optimised local `.webp` or `.avif` files inside `public/assets/`.
2. In `src/data/assetManifest.ts`, set `localPath` (e.g. `'/assets/couple-mini.webp'`) and change `status: 'placeholder'` to `status: 'approved'`.
3. For the brand logo (`brandLogo`), provide a high-resolution `1.9:1` ratio asset (e.g. `388 × 204 px`).

## SEO & Privacy Posture

- `index.html` sets `<meta name="robots" content="noindex, follow" />` so this private pitch never competes with `https://mycutemini.com/`.
- Zero third-party trackers, analytics scripts, or external font requests.
- Customer inputs in the Commission Builder stay strictly in local component state for the session and are never transmitted or stored.
