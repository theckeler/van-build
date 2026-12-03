# Van site: handoff for Claude Code

**Last updated:** 2026-12-02

Todd's 2023 Mercedes Sprinter 2500 AWD (VS30, 144" high roof) DIY overland build. This repo started as a single static page called "Sprinter Build Sheet" (plain HTML/CSS/JS in this folder, hosted as a Claude artifact). It is being rebuilt as a Next.js site that grows into an adventure site but stays van-focused.

## Start here, every session
1. Read `STATUS.md`, then `docs/plan.md` (the roadmap: Phase 1 Next.js rebuild, Phase 2 trip data gathered in Chrome from Todd's signed-in accounts, Phase 3 trip pages and stats, Phase 4 polish).
2. Run `bin/doc-dates.sh`. Review anything it flags against `docs/decisions.md` before relying on it. A doc more than 30 days past its date: ask Todd to review it first.
3. Tell Todd in a few lines where things stand and what is next, then ask what he wants to do.

Todd is a senior front-end developer (React, TypeScript, Tailwind, design systems, WCAG). Skip basic explanations. He dislikes heavy use of em dashes in prose, so avoid them in copy and comments. His writing voice is in `~/websites/ai-workspace-playbook/playbook/voice.md` (style only; the playbook is read-only for this repo).

## How Todd wants Claude to work
Process comes from his playbook and his other repos. Private details from those repos never come into this public one.
- **Be straight with him.** If an idea costs speed, works against the site's goals or is a smaller win than it sounds, say so and recommend. Don't just list options.
- **Decisions carry a status** in `docs/decisions.md`: Proposed (Claude's call), Agreed (Todd), Superseded. Date every one.
- **Git.** While planning, edit on `main`, uncommitted, and commit or push only when Todd says, each one. Once the `next` build starts: one piece per PR, and Todd merges. Claude never merges. Docs, decisions and `STATUS.md` updates go with the PR, not during the work.
- **Small, checked edits** to shared files, not scripts that rewrite a whole file (a rewrite script once emptied a decisions log on another project).
- **Say what was not verified.** The agent is never the only check. Todd reviews the code.
- **Docs Claude writes** are plain and neutral: no "I", no sign-off, no em dashes, no Oxford commas, real numbers.
- **Component code lives with the component.** Its CSS and functions sit in the file that owns the markup. Shared files hold only tokens and utilities more than one component uses. Deleting a component's file removes its code too.
- **End of each session:** update `STATUS.md`.

## Frontend conventions
Same rules as Todd's van control panel, so the two stay consistent.
- **Tokens in one place** (CSS variables plus `tailwind.config`). No raw hex and no raw Tailwind palette colors in components. Use semantic tokens.
- **No UI component libraries.** Small own components. Native `<dialog>`, `<details>` and the popover API for lightbox, menus and drawers.
- **One key per component, in every hook.** Example: `ThemeToggle` is `ui/ThemeToggle.tsx`, the root has `data-vb="theme-toggle"`, and any CSS class is `.vb-theme-toggle`. One search finds all of it.
- **Mobile first.** Design and test at 375px, then 768 and 1280. Tap targets at least 44px, gutters from the shared `--pad`.
- **Every input, select and textarea is 16px** at every width, or iPhones zoom on tap.
- **Let the layout flow.** No negative margins. No explicit heights or widths unless really needed (images, icons, full-height drawers).
- **Accessibility.** Icon-only buttons have an `aria-label` and a visible focus ring. Color is never the only signal.
- **Performance budget, measured with real throttling:** mobile LCP under 2.5s, CLS under 0.05, small JS on content pages. Set it before the photos are ported, not after.
- Pick the Tailwind major version deliberately and record it in `docs/decisions.md`.

## Target stack
- Next.js App Router, TypeScript, Tailwind CSS, static export (`output: "export"`), deployed on Vercel.
- Content as data files in the repo (JSON or MDX per trip). No CMS.
- Images: keep the existing pipeline (pre-sized JPEGs, EXIF stripped). `next/image` with `unoptimized: true` for static export, or a build-time step.

## Information architecture
- `/` home: hero, What's installed (build cards, then a build photo teaser), Control panel, What's next, Adventures (trip cards).
- `/build-log` build progress photos (masonry + lightbox). There is no home gallery.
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
- Sticky top bar: fixed, transparent over the hero, solid once past it. Section links highlight the active section (orange). In the Next build, phones get a hamburger and a drawer from the left in place of the inline links.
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
- Publish trail systems and towns only. Never campsites, dispersed spots, GPS tracks, exact coordinates or home location. Map links may point at the rough centre of a public area (one decimal, county zoom), never taken from activity data.
- Strip EXIF from every published image. Blur license plates on rear shots.
- No photos of people: not Todd and not friends or riding partners. Legs, feet and hands with no face are fine. Never name friends in the repo or on the site.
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
- STATUS.md: where it stands and what is next. Read first.
- bin/doc-dates.sh: flags docs that may have drifted.
- docs/plan.md: the roadmap and the Chrome sign-in workflow.
- docs/trip-data-plan.md: sources, privacy and trips to verify for the trip pages.
- docs/decisions.md: why the site is built the way it is.
- docs/garage-bed-build.md: the next van build (garage + queen bed), parts and cut list.

## Open questions
- Site name now that it is more than a build sheet (and a domain).
- Trip write-ups: Todd drafts, or Claude drafts from data for Todd to edit.
