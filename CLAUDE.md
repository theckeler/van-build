# Van site: handoff for Claude Code

Todd's 2023 Mercedes Sprinter 2500 AWD (VS30, 144" high roof) DIY overland build. This repo started as a single static page called "Sprinter Build Sheet" (plain HTML/CSS/JS in this folder, hosted as a Claude artifact). It is being rebuilt as a Next.js site that grows into an adventure site but stays van-focused.

**Start with `docs/plan.md`.** It is the roadmap: Phase 1 Next.js rebuild, Phase 2 trip data gathered in Chrome from Todd's signed-in accounts (Garmin Connect first), Phase 3 trip pages and stats, Phase 4 polish.

Todd is a senior front-end developer (React, TypeScript, Tailwind, design systems, WCAG). Skip basic explanations. He dislikes heavy use of em dashes in prose, so avoid them in copy and comments.

## Target stack
- Next.js App Router, TypeScript, Tailwind CSS, static export (`output: "export"`), deployed on Vercel.
- Content as data files in the repo (JSON or MDX per trip). No CMS.
- Images: keep the existing pipeline (pre-sized JPEGs, EXIF stripped). `next/image` with `unoptimized: true` for static export, or a build-time step.

## Information architecture
- `/` home: hero, What's installed (build cards), Control panel, What's next, Adventures (trip cards).
- `/trips/[slug]` trip pages: photos (masonry + lightbox), where (trail systems and towns), stats, short write-up, "How the van did" section.
- Van trips lead. Pre-van or on-foot trips (AT section 2024, NW Michigan bikepacking 2023) are tagged and shown smaller, after the van trips.
- Stats row split into van numbers (trips, states, nights out) and adventure numbers (miles ridden, paddled, hiked).
- Later ideas: state-level trips map (state dots only), trailhead FAQ.

## Design tokens (port as CSS variables, map into tailwind.config)
Light:
- bg #f6f5f2, surface #eeece7, card #ffffff, ink #1c1b19, muted #5f5b55, line #dcd8d0
- accent #c2410c (white text on it passes AA), accent-ink #ffffff, soft #fbeee6
Dark:
- bg #171615, surface #1d1c1a, card #222120, ink #f1efea, muted #b0aba2, line #3a3835
- accent #ea6a2a, accent-ink #1a0f08, soft #33241b
Other:
- Font Geist. Radius 6px. Tap target 44px.
- One shared content edge for every section: `--pad: max(5vw, 16px, calc((100% - 1220px) / 2))`.
- Theme toggle Auto / Light / Dark, stored in localStorage (wrap in try/catch), set `data-theme` before paint with an inline head script to avoid a flash.
- The van control panel repo (github.com/theckeler/van-control-panel) uses this same warm charcoal + orange as its dark theme (patch on branch `dark-orange-theme`, not yet pushed). Light mode there stays lime green.

## Components in the current site (see index.html, css/style.css, js/app.js)
- Sticky top bar: fixed, transparent over the hero, solid once past it. Section links highlight the active section (orange). Short labels on mobile ("Build", "Next").
- Hero: full-bleed photo (images/full/pg-05.jpg), dark scrim for text, bottom fades into the page background in both themes.
- Build cards: 3-column grid (2 at <=900px, 1 at <=600px), orange headings, product names link out (new tab, rel=noopener, subtle orange underline). Control card has a GitHub icon in an orange circle, top right.
- Control panel section: text + bullets + "Try the live demo" (https://van-control-panel.vercel.app/) and "View the code" buttons, demo screenshot (desktop crop, phone crop under 700px via <picture>).
- Gallery: trip filter chips, sticky trip titles under the top bar, JS shortest-column masonry (5/4/3/2 columns at 1240/900/640/else), repack only when column count changes, tiles use aspect-ratio from js/ratios.js, failed images hide themselves, lightbox with keys and swipe.

## Build facts (current, keep accurate)
- Suspension, wheels & tires: Agile Off-Road RIP Kit with Bilstein B6, Agile rear differential cover, Agile Off-Road full skid plate (orange), Black Rhino Overland wheel and tire package.
- Exterior: Owl Vans side ladder, Roambuilt side steps, Nilight LED light bar (NOT KC; a KC Pro6 may be a future upgrade, unconfirmed), orange accents (ditch lights, steps, badge, recovery shackle), Garmin PowerSwitch.
- Roof: White Top Adventures rack, crossbars and deck panels, Renogy 200W ShadowFlux, Starlink Mini, Maxxfan Deluxe.
- Interior & rear doors: Dometic CFX2 28L fridge (not on slides), 12V USB-C PD outlets, floor L-track (working, not permanently mounted yet), WTA MOLLE panel, WTA upper storage panels. No interior lights yet.
- Power: Power Queen LiFePO4, Victron SmartSolar MPPT, Victron Blue Smart IP22 shore charger, Victron Orion-Tr 30A DC-DC (auto on engine run), Blue Sea distribution, Anderson SB50.
- Control: self-hosted control panel (React + FastAPI) on a Raspberry Pi 4B, four Shelly 1 Gen4 relays (currently USB and garage lights; the other two not assigned yet), Shelly BLU RC Button 4.
- Never mention installers or purchase history (public site).

## Privacy rules (hard)
- Publish trail systems and towns only. Never campsites, dispersed spots, GPS tracks, exact coordinates or home location.
- Strip EXIF from every published image. Blur license plates on rear shots.
- Location shown only for trips away from home. The home area is never named on the site or in the repo.

## Photo pipeline (Python, PIL + pillow-heif)
- `ImageOps.exif_transpose`, save without EXIF, full 1600px long edge, thumbs max 900x700 uncropped.
- Plate blur: GaussianBlur on a crop box.
- Check orientation and caption mapping with a contact sheet before publishing. Several mis-mapped and upside-down photos happened before.

## Trip data plan (next phase)
Sources, read through Claude in Chrome (Todd's real Chrome, already signed in). Todd handles passwords, 2FA and CAPTCHAs. Ask before downloads, form submits or settings changes.
- Recorded (proof of what happened): Garmin Connect (browse directly), Ride with GPS, onX tracks.
- Planning context: Gaia GPS, other route tools, Apple Notes itineraries (ChatGPT-made, treat as plans, not proof).
- Gear: LighterPack (profile URL still needed).
- Photos: Amazon Photos.
Only stops confirmed by a recorded activity or photos go on the site.

Trips in the gallery now (js/photos.js):
- Build progress, 2024 to 2026
- Pisgah National Forest & Max Patch, NC (April, September & October 2025). April trip started at New River Gorge, WV.
- Adirondacks, NY (Summer 2025)
- Michigan's UP: Copper Harbor, Pictured Rocks & Mackinac (October 2024). Notes planned Glacial Hills (Bellaire), Copper Harbor, Valley Spur (Munising), Marquette.
- Appalachian Trail section hike, GA to NC (June 2024)
Unconfirmed: Tsali & Pisgah May 2025, Land Between the Lakes, Michigan + Wisconsin ferry trip, NW Michigan bikepacking 2023.

## Docs
- docs/plan.md: the roadmap and the Chrome sign-in workflow. Read first.
- docs/trip-data-plan.md: sources, privacy and trips to verify for the trip pages.
- docs/decisions.md: why the site is built the way it is.
- docs/garage-bed-build.md: the next van build (garage + queen bed), parts and cut list.

## Open questions
- Site name now that it is more than a build sheet (and a domain).
- Trip write-ups: Todd drafts, or Claude drafts from data for Todd to edit.
