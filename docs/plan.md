# Plan

**Last updated:** 2026-12-02

Work in this order. Check off as phases land.

## Phase 1: Next.js rebuild (branch `next`)
- [ ] Scaffold Next.js App Router + TypeScript + Tailwind, static export. Record the Tailwind version choice in `docs/decisions.md`.
- [ ] Confirm the static export builds and previews on Vercel before porting components.
- [ ] Write a per-component checklist here: source files, acceptance check (screenshots light and dark, desktop and 390px), gotchas (`--pad` edge, masonry repacks only when the column count changes). Build one finished component as the pattern. Follow the frontend conventions in `CLAUDE.md`.
- [ ] Ship one component per PR. Todd merges.

Scaffold notes from the 2026-12-02 review (Proposed, Claude):
- **Vercel project.** None exists for van-build yet (the team has other van projects). Todd links the repo, or says Claude may create it, before the preview check can run.
- **Fonts.** The static site loads Geist from Google Fonts. Self-host it (`next/font` or the `geist` package) to drop the third-party request and help LCP.
- **Aspect ratios.** `js/ratios.js` has 92 entries, 83 of them 1.333 and 9 of them 0.75, which looks like a default, not measured values. Generate real ratios from the image files at build time and delete the hand-kept file, or tiles reserve the wrong space and CLS suffers. The file's header comment also says "justified rows", but the gallery is shortest-column masonry.
- **Social image.** `og:image` is a relative path, which most scrapers ignore. Use an absolute URL via `metadataBase` (the domain is still an open question, so fall back to the Vercel URL).
- **Theme flash.** Keep the inline head script that sets `data-theme` before paint, and add `suppressHydrationWarning` on `<html>`.
- **Static export.** `/trips/[slug]` needs `generateStaticParams`. Use `images.unoptimized`, and avoid anything that needs a server. Give the hero image `priority`.
- **`.gitignore`** only holds `.DS_Store`. Add `node_modules`, `.next`, `out`, `.vercel` and `.env*`.
- [ ] Port design tokens (light/dark, orange accent, Geist, shared `--pad` edge) into CSS variables + tailwind.config.
- [ ] Port components: top bar, hero with fade, build cards, control panel section, What's next, gallery (masonry + lightbox + sticky trip titles), theme toggle.
- [ ] Move trip data from `js/photos.js` + `js/ratios.js` into typed data files.
- [ ] Match the current static site exactly (screenshot both, light and dark, desktop and 390px).
- [ ] Deploy preview on Vercel, then merge to `main`.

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
- [ ] Trip pages `/trips/[slug]`: photos, where, stats, write-up, "How the van did".
- [ ] Home Adventures cards; pre-van trips tagged and smaller.
- [ ] Stats row: van (trips, states, nights) and adventure (miles ridden, paddled, hiked).
- [ ] State-level map (state dots only).
- [ ] Trailhead FAQ.

## Phase 4: Polish
- [ ] Site name and domain.
- [ ] Swap the control panel screenshot for the dark orange theme once that branch is merged.
- [ ] Link from the consumedesign.com portfolio.
