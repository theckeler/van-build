# Decisions

**Last updated:** 2026-12-02

Short log of choices made for this site, newest last.

- **Static first.** Started as one HTML page with a masonry gallery, light and dark themes, and an orange accent matching Todd's other recent builds.
- **Public site, public repo.** No purchase history or installer names. Photos EXIF-stripped and plates blurred. Git history was restarted from one clean commit before going public so earlier photo versions never ship.
- **Grow into an adventure site, van-focused.** Van trips lead, trip pages carry a "How the van did" section, pre-van trips are tagged and secondary.
- **Next.js App Router + Tailwind, static export, on Vercel.** Todd's preferred stack, already on Vercel, preview deploys per branch. The repo on GitHub is the portfolio piece; Vercel hosts the site.
- **Control panel shares the palette.** Its dark theme uses this site's warm charcoal and orange; its light theme keeps lime green.
- **Real data over plans.** Trip stops and stats come from recorded activities (Garmin Connect, Ride with GPS, onX), browsed directly. Apple Notes itineraries are context only.
- **Prices and client names are fine. Agreed (Todd), 2026-12-02.** Ballpark prices in the garage build doc stay public (they are estimates). Client names in git history are not a concern, so no history rewrite. The working tree stays free of client names anyway.
- **Trip origins show the destination only. Agreed (Todd), 2026-12-02.** Trail systems and towns visited, no start point or route from home.
- **Trip data scope. Agreed (Todd), 2026-12-02.** All big adventures, not only van trips. Trips are found by crossing Garmin and Ride with GPS activity dates with Amazon Photos album dates, skipping family albums. Routes and other users' content are never proof. Data goes in `data/trips/` on `main`.
- **Session order. Agreed (Todd), 2026-12-02.** Scaffold on Opus first, then Todd's free usage reset, then the Chrome data and port sessions on Sonnet. Reason: the Chrome page reads are token-heavy and the heavy-model quota is better spent on design. Supersedes the same-day order that put Chrome data first.
- **Start after the weekly reset. Agreed (Todd), 2026-12-02.** Usage was 91% weekly and 67% on the 5-hour window, so an Opus scaffold would have stalled. The chain starts after the 10:00 AM EST reset. The free promo reset (expires Dec 10, 5:00 PM EST) is kept for mid-week.
- **Staged runs with check-ins. Agreed (Todd), 2026-12-02.** Scaffold alone first, then the port in batches of 2 to 3 components, then time-boxed Chrome data, with a usage report after each stage. No parallel sessions. Reason: the Chrome page reads and the Opus scaffold are the big token costs, and check-ins let Todd redirect. Supersedes the one-continuous-run idea from earlier the same day.
- **Tailwind v4. Proposed (Claude), 2026-12-02.** v4 over v3 (the control panel is v3, Boots Off is v4). Tokens are already CSS variables and v4 maps them with `@theme` in `app/globals.css`, so that block is the Tailwind config and there is no `tailwind.config` file. The default palette is cleared, so a raw palette class produces no CSS. No autoprefixer or content globs to maintain. Cost: browser floor of Safari 16.4 and Chrome 111, close to what `color-mix()` on the static site already needs, and the control panel's v3 config cannot be shared as is.
- **Framework preset in `vercel.json`. Proposed (Claude), 2026-12-02.** Set on the `next` branch instead of in the Vercel project settings, so `main` keeps deploying as a plain static site until the merge.
- **Image copy at build. Proposed (Claude), 2026-12-02.** `images/` stays where the static site reads it and `scripts/prepare-images.mjs` copies it to the untracked `public/images`. Once the static files are removed, move `images/` to `public/images` and drop the copy.
- **Gallery columns hide until measured, with a timed reveal. Agreed (Todd), 2026-12-02.** At 640px and up the 2 column server layout stays invisible until JavaScript picks the column count, because opening `/#gallery` with late scripts scored CLS 0.39 without it. A CSS animation reveals the columns after 3 seconds even if no script runs. Trade-off: wide screens see no photos for up to 3 seconds when the script bundle fails, and scripts slower than that show 2 columns and then repack with a visible shift.
