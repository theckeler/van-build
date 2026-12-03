# Plan

**Last updated:** 2026-12-02

Work in this order. Check off as phases land.

## Phase 1: Next.js rebuild (branch `next`)
- [x] Scaffold Next.js App Router + TypeScript + Tailwind, static export. Record the Tailwind version choice in `docs/decisions.md`.
- [x] Confirm the static export builds and previews on Vercel before porting components.
- [x] Write a per-component checklist here: source files, acceptance check (screenshots light and dark, desktop and 390px), gotchas (`--pad` edge, masonry repacks only when the column count changes). Build one finished component as the pattern. Follow the frontend conventions in `CLAUDE.md`.
- [x] Ship one component per PR. Todd merges.

Scaffold notes from the 2026-12-02 review (Proposed, Claude):
- **Vercel project.** None exists for van-build yet (the team has other van projects). Todd links the repo, or says Claude may create it, before the preview check can run.
- **Fonts.** The static site loads Geist from Google Fonts. Self-host it (`next/font` or the `geist` package) to drop the third-party request and help LCP.
- **Aspect ratios.** Measured 2026-12-02: the hand-kept values were right, apart from a stale `mi-up-02` with no photo. Ratios now come from the files at build time. Original note: `js/ratios.js` has 92 entries, 83 of them 1.333 and 9 of them 0.75, which looks like a default, not measured values. Generate real ratios from the image files at build time and delete the hand-kept file, or tiles reserve the wrong space and CLS suffers. The file's header comment also says "justified rows", but the gallery is shortest-column masonry.
- **Social image.** `og:image` is a relative path, which most scrapers ignore. Use an absolute URL via `metadataBase` (the domain is still an open question, so fall back to the Vercel URL).
- **Theme flash.** Keep the inline head script that sets `data-theme` before paint, and add `suppressHydrationWarning` on `<html>`.
- **Static export.** `/trips/[slug]` needs `generateStaticParams`. Use `images.unoptimized`, and avoid anything that needs a server. Give the hero image `priority`.
- **`.gitignore`** only holds `.DS_Store`. Add `node_modules`, `.next`, `out`, `.vercel` and `.env*`.
- [x] Port design tokens (light/dark, orange accent, Geist, shared `--pad` edge) into CSS variables + tailwind.config.
- [x] Port components: top bar, hero with fade, build cards, control panel section, What's next, gallery (masonry + lightbox + sticky trip titles), theme toggle.
- [x] Move trip data from `js/photos.js` + `js/ratios.js` into typed data files.
- [ ] Match the current static site exactly (screenshot both, light and dark, desktop and 390px).
- [ ] Deploy preview on Vercel, then merge to `main`.

### Pre-launch fixes (from the 2026-12-02 check of `next`)
- [x] Blur readable license plates in `pg-09`, `pg-11` and `mi-11` (PRs #12 and #13, merged).
- [ ] Home page mobile LCP from 4.73s to under 2.5s. Responsive hero variants with a portrait phone crop in AVIF or WebP, near 60 to 80KB, with `srcset` or `<picture>` and a high priority preload. An 800px, 117KB test copy still measured 2.95s, so measure again after.
- [ ] Contrast: "View the code" is 4.39 in light theme. Top bar links over the hero dip to 4.0, so raise the chip fill from `bg-scrim/35` to about `/50`.
- [ ] Smaller thumbnails (about 400px) with `srcset` and `sizes`. Photos take about 9s to finish on a throttled phone connection.
- [ ] Photo grid tab order runs down columns (trip pages and `/build-log`). Fix with grid row spans or record it as accepted.
- [x] Sticky titles covering a focused tile: gone with the home gallery.
- [ ] 12 inline product links are 21px tall. Pad them or record the exception.
- [ ] Add `app/not-found.tsx` and a skip link.

### Component checklist (one PR each into `next`)
Written 2026-12-02 for the port stage. Work top to bottom. Follow the entry literally; if something is not covered, copy what the static site does and note it in the PR.

Rules for every entry:
- One file per component under `ui/`. Root has `data-vb="<key>"` and class `vb-<key>`. Copy the shape of `ui/TopBar.tsx`.
- Tailwind utilities in the markup, semantic tokens only (`app/globals.css`). No raw hex, no default palette classes (they are removed from the theme and will not compile).
- Copy text exactly from `index.html`, unless the entry says otherwise. Build facts in `CLAUDE.md` win over `index.html`.
- Breakpoints match the static CSS: `sm` 601px, `md` 701px, `lg` 901px, `xl` 1240px. A static `max-width: 600px` rule is the unprefixed style, with `sm:` restoring the wide one.
- Section edge is `px-(--pad)`. `--pad` uses `100%`, so the padded element must be full width. Never put it inside a narrower parent.
- Server component by default. `"use client"` only where the entry says so.
- Tap targets at least 44px even where the static site is smaller. This is the one allowed visual difference, plus the differences each entry names.
- Replace the matching placeholder in `app/page.tsx` and keep the section `id`.

Acceptance check for every entry:
1. `npm run build` passes.
2. `npm run shots` captures static and Next at 1280x800 and 390x844, light and dark, into `.shots/` (untracked). Compare the pairs for the section: same text, order, columns, spacing, colors and edges.
3. No horizontal scroll at 375px, 768px and 1280px. Every link and button is reachable by keyboard with a visible focus ring.
4. `rg -n '#[0-9a-fA-F]{3,8}\b' ui app --glob '*.tsx'` finds no color values (in-page links such as `#build` are fine).

- [ ] **1. Top bar + theme toggle** (`ui/TopBar.tsx`, `ui/ThemeToggle.tsx`, keys `top-bar`, `theme-toggle`). Built in the scaffold as the pattern, so check it, do not rebuild it.
  - Source: `index.html` `.topbar`; `css/style.css` "Sticky top bar" plus the 600px and 420px blocks; `js/app.js` last two blocks.
  - Check: transparent over the hero, solid once past it. Active section is filled orange. Labels are Build, Panel, Next, Gallery up to 600px and The build, Panel, What's next, Gallery above. Reload with Dark saved: no light flash. Works with localStorage blocked.
  - Gotchas: the theme is set before paint by the inline script in `app/layout.tsx`, Auto means no `data-theme` attribute. The bar sets `--bar-h` on `<html>` for the sticky trip titles. It finds the hero through `[data-vb="hero"]`. A page with no hero gets a solid bar.
- [x] **2. Hero** (`ui/Hero.tsx`, key `hero`). Ported 2026-12-02. Matches the static site at 1280 and 390, light and dark. Not measured: LCP and CLS with throttling. Note for the next stage: `next build` with Turbopack fails inside the Claude sandbox (PostCSS worker cannot bind a port), so builds here were checked with `next build --webpack`.
  - Source: `index.html` `<header class="hero">`; `css/style.css` "Hero".
  - Build: `next/image` with `fill`, `priority`, `sizes="100vw"`, src `/images/full/pg-05.jpg`, object position 60% 50%. Min height `min(86vh, 820px)`. Two overlays: the dark scrim, then the bottom fade into `bg` at `clamp(90px, 14vw, 180px)`. Kicker uses the `photo-accent` tokens. Use the `photo` and `scrim` tokens for text and overlays.
  - Check: both themes fade into the page with no visible line at the bottom. Text is readable over the photo at 390px. Mobile LCP under 2.5s with real throttling.
  - Gotchas: keep `data-vb="hero"` on the root or the top bar never goes transparent. The fade sits above the scrim and below the text. The fade overlaps the edge by 1px in the static site (`bottom: -1px`); this is an inset, not a margin, so it is allowed.
- [x] **3. Build cards** (`ui/BuildCards.tsx`, key `build-cards`; content in `data/build.ts`). Ported 2026-12-02. Matches the static site apart from the corrected relay line and the 44px icon. The Control card heading has `pr-14` so it clears the icon. Not measured: real phones.
  - Source: `index.html` `#build`; `css/style.css` "Specs".
  - Build: typed array of `{ title, items, repoUrl? }`. An item is a list of parts, plain text or `{ text, href }`, so links inside a sentence survive. 1 column to 600px, 2 to 900px, 3 above, 14px gap. Section id `build`.
  - Check: 6 cards, orange 23px headings, every link has `target="_blank" rel="noopener"` and the same URL as the static page. GitHub icon in an orange circle, top right of the Control card, with its `aria-label`, 44px instead of 38px.
  - Gotchas: the static Control card says "fan, lights, USB, spare". `CLAUDE.md` is correct: "Four Shelly 1 Gen4 smart relays: USB, garage lights and two not assigned yet". The heading must not run under the icon at 390px. The `wide` class on the last card has no style, so drop it.
- [x] **4. Control panel section** (`ui/ControlPanel.tsx`, key `control-panel`). Ported 2026-12-02. Matches the static site at 1280 and 390. Copy lives in a const in the component file (no data file). The primary button uses `accent-ink`, so its text is dark in dark mode. Next stage: What's next, then the gallery.
  - Source: `index.html` `#panel`; `css/style.css` "Control panel".
  - Build: section id `panel`, `bg-surface`. Grid 5fr / 7fr above 900px, one column below. Plain `<picture>` with the phone webp at `max-width: 700px`, `loading="lazy"`, width 1082 and height 840. Buttons use `accent` and `accent-ink`.
  - Check: phone crop at 390px (max 340px wide, centered), desktop crop at 1280px. Bullets are 5px orange dots. Both buttons at least 44px.
  - Gotchas: `next/image` cannot swap crops, so use `<picture>`. The static button text is white in both themes and fails AA in dark; use `accent-ink`. Reserve the phone crop's own aspect ratio under 700px: put its real `width` and `height` on the `<source>`.
- [x] **5. What's next** (`ui/WhatsNext.tsx`, key `whats-next`; content in `data/next.ts`). Ported 2026-12-02. Text, boxes and colors measured identical to the static site at 375, 390, 768 and 1280, light and dark. Next batch: `npm ci` may need `--cache "$TMPDIR/npm-cache"` in the sandbox.
  - Source: `index.html` `#next`; `css/style.css` "Next".
  - Build: section id `next`, `<ol>` of 6, max width 860px, 10px gap, number chip 30px with `soft` background and `accent` text.
  - Check: 6 items in the same order, bold lead-ins kept.
  - Gotchas: keep the real `<ol>` and make the chips `aria-hidden` or CSS counters, so numbers are not read twice.
- [x] **6. Gallery** (split into four PRs if it grows; each can land alone). Section id `gallery`, data from `data/trips.ts`.
  - [x] **6a. Masonry** (`ui/Gallery.tsx`, `ui/Masonry.tsx`, `ui/PhotoTile.tsx`, keys `gallery`, `masonry`, `photo-tile`; client). Source: `js/app.js` "Trips + masonry columns" through "A photo that fails to load"; `css/style.css` `.rows`, `.col`, `.tile`. Columns 5 / 4 / 3 / 2 at 1240 / 900 / 640 / below (these are min-widths). Each photo goes in the shortest column, height added is `1 / ratio`. Gap 10px, 6px up to 600px. Thumbs from `/images/thumb/`, `loading="lazy"`.
    - Gotchas: repack only when the column count changes, never on every resize. Use `matchMedia` listeners. Server render has no width: render 2 columns on the server and repack in a layout effect, and measure that CLS stays under 0.05. A failed image hides its tile; also check `img.complete && img.naturalWidth === 0` on mount, since the error can fire before hydration. Use `ratio` from the data, never a 1.333 default.
    - Ported 2026-12-02. Same photo in the same column as the static site from 375 to 1280, 91 tiles, positions within 1px. CLS with JS delayed 1.5s: 0.00 at 390 and 1280, from the top and from `/#gallery`. The unpacked columns are invisible at 640px and up until measured (scripting only), because the deep link scored 0.39 without that. Not measured: LCP, network and CPU throttling, real phones, Safari.
    - Timed reveal added 2026-12-02: with the script bundle blocked at 1280 the columns appear after about 3 seconds. Normal and 1.5s delayed loads of `/#gallery` still score 0.00.
    - Note for 6c and 6d: trip title markup is inline in `ui/Gallery.tsx`. Tiles carry `data-index` (flat across trips) and `Masonry` takes an optional `onOpen(index)`, which nothing passes yet. A repack remounts tiles that change column, so return focus by looking up `data-index`, not by holding the element.
  - [x] **6b. Filters** (`ui/TripFilters.tsx`, key `trip-filters`). Source: `js/app.js` "Filters". Buttons with `aria-pressed`, first is "All trips", label is the trip name up to the first `:` then up to the first `,`. Filtering hides trips and limits lightbox stepping to visible photos.
    - Ported 2026-12-02. All filter states match the static site at 375, 390, 768, 1000 and 1280, light and dark. `Gallery` is now a client component and holds `selected` (a slug or `ALL_TRIPS`). Filtered trips stay mounted with `hidden`.
    - Note for 6d: lightbox stepping must use only photos from visible trips, derived from `selected`. Not built yet, since there is no lightbox to read it.
  - [x] **6c. Sticky trip titles** (`ui/TripSection.tsx`, key `trip-section`). Source: `css/style.css` `.trip`, `.trip-head`, `.when`. `position: sticky; top: var(--bar-h)`.
    - Gotchas: no ancestor may have `overflow: hidden` or `auto`, or sticky breaks (`overflow-x: clip` on body is fine). Title sits under the bar (z 4 against 6).
    - Ported 2026-12-02. In headless Chromium at 1280 light and 390 dark the title sits flush under the bar mid section and scrolls away at the section end. Not measured: real phones, Safari.
  - [x] **6d. Lightbox** (`ui/Lightbox.tsx`, key `lightbox`; client). Source: `js/app.js` "Lightbox" and "Swipe"; `css/style.css` "Lightbox". Use native `<dialog>` with `showModal()`. Arrow keys, Escape, swipe over 50px, click on the backdrop closes, focus returns to the tile, body scroll locked. Wraps at both ends. Caption is `caption · trip name up to ":", when`.
    - Ported 2026-12-02. Checked in headless Chromium at 1280 and 390: keyboard open and close, wrap at both ends, filtered stepping, swipe, backdrop click, scroll lock and focus return after a repack. Differences from the static viewer: empty space beside the photo also closes it, and phones keep room under the caption for the arrows. Not measured: real touch devices, Safari, screen readers.
  - Check: 91 tiles in total (`js/ratios.js` has a stale 92nd entry, `mi-up-02`, with no photo). Same column count as the static site at 390, 768, 1000 and 1280. Columns end close to even. Portrait photos are portrait. Lightbox works by keyboard only, with the prev, next and close buttons labelled.
- [x] **7. Trip pages** (`app/trips/[slug]/page.tsx`, plus `ui/TripHeader.tsx`, key `trip-header`). New, no static source. Last.
  - Build: `generateStaticParams` from `trips` where `isTrip` is true (4 pages, not `build`), `dynamicParams = false`, `generateMetadata` with the trip name and note. Page is top bar, `h1` name, `when` chip, note, then the gallery's masonry and lightbox with that trip only. No hero.
  - Render where, stats, write-up and "How the van did" only when the data has them and `confirmedByTodd` is true. Today none do, so those blocks do not appear. Do not write copy.
  - Check: `out/trips/<slug>.html` exists for each trip. Screenshots light and dark at both sizes, no static pair to compare, so check against the gallery section's styling. No coordinates, campsites or home area anywhere in the output.
  - Gotchas: static export needs `generateStaticParams`. Top bar links must become `/#build` and so on when off the home page: add an optional `base` prop (default `""`) to `TopBar`. `params` is a Promise in current Next.
  - Ported 2026-12-02. Four pages (`pisgah`, `adk`, `michigan`, `at`), with `ui/TripPhotos.tsx` for the masonry and viewer and `ui/TripDetails.tsx` for the confirmed-data blocks (checked once with temporary test data, then restored). CLS 0.00 on all four at 1280 and 390, normal and with scripts delayed 1.5s. Nothing links to the pages yet: that waits for the home Adventures cards in Phase 3. Not measured: LCP, real phones, Safari.

## Phase 2: Trip data from Todd's accounts, in Chrome
How it works:
1. Use Claude in Chrome (Todd's real Chrome). Open a new tab per site; do not reuse Todd's tabs.
2. If a site shows a sign-in page, stop and ask Todd to sign in. Never type passwords, 2FA codes or solve CAPTCHAs.
3. Read only. Ask before any download, export request, form submit or settings change.
4. Go trip by trip: open the activities for the trip's date range, note sport, date, distance, elevation, trail system and nearest town.
5. Routes are plans, and some are imported from other users (a "by <other user>" line). Only recorded activities and photos count as proof. Never use another user's route, name or email.
6. Write findings to `data/trips/<slug>.json` (or MDX). Never store GPS tracks, coordinates, campsite names or anything about the home area.
7. Show Todd a per-trip summary to confirm before it goes on the site.

Scope (decided):
- Drop the unconfirmed list (Tsali, Land Between the Lakes, ferry trip, NW Michigan 2023). Instead, find trips from the data: Garmin and Ride with GPS activities plus Amazon Photos albums, crossing photo dates with activity dates.
- Cover all big adventures, not only van trips. Van trips lead; others are tagged and smaller.
- Skip any Amazon Photos album that has family in it. Todd left an album open in the Amazon tab.
- Output goes to `data/trips/` on `main`.

Sites, in order:
- [ ] Garmin Connect: rides, paddles, hikes, bikepacking. Main source of proof.
- [ ] Ride with GPS: recorded rides and routes.
- [ ] onX: recorded tracks and off-road roads (names only).
- [ ] Gaia GPS and other planners: route names and context only, not proof.
- [ ] LighterPack: gear lists per trip (profile URL from Todd).
- [ ] Amazon Photos: more trip photos (run them through the photo pipeline).

Trips to confirm: see `docs/trip-data-plan.md`.

## Phase 3: Adventure features
- [ ] Trip pages `/trips/[slug]`: photos, where, stats, write-up, "How the van did". Ten pages have photos, where and stats (2026-12-02). Write-ups and "How the van did" are empty.
- [x] Home Adventures cards; pre-van trips tagged and smaller.
- [x] Home gallery replaced by a `/build-log` page and a teaser under What's installed (2026-12-02). The gallery, filter and trip section entries in the Phase 1 checklist are history.
- [ ] Stats row: van (trips, states, nights) and adventure (miles ridden, paddled, hiked).
- [ ] Schematic map on each trip page: a drawn SVG from `where[].area`, places in the order visited, with labels. Same idea as a hand drawn loop map. No tracks, camps or map tiles. Todd added it on 2026-12-02.
- [ ] State-level map (state dots only).
- [ ] Trailhead FAQ.

## Phase 4: Polish
- [ ] Site name and domain.
- [ ] Swap the control panel screenshot for the dark orange theme once that branch is merged.
- [ ] Link from the consumedesign.com portfolio.
