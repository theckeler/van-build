# Status

**Last updated:** 2026-12-02

**Where it stands:** `next` holds the Next.js port plus the 12/2 trip work: Adventures cards on the home page, ten trip pages with places and stats, 57 new photos, pack lists, Gaia area links, a phone nav drawer, a van home icon and a one button theme toggle. A pull request from `next` into `main` was opened on 12/2. Once Todd merges it, production serves the Next.js site in place of the static one. The home page LCP was over budget before this work and has not been measured since.

**Plate fix (12/2):** three photos (`pg-09`, `pg-11`, `mi-11`) had readable license plates, including on the live site. Todd merged the blur into `main` (PR #12) and `next` (PR #13, `8c75571`). The production deploy of `main` reached READY. The live URL was not opened to view the photos. The old files remain in git history and the earlier Claude artifact copy of the site has not been checked.

**Open from the pre-launch check** (full report in `.claude/prelaunch-report.md`, untracked, this machine only; list in `docs/plan.md` Phase 1):
- Home page mobile LCP is 4.73s against a 2.5s budget. CLS passes.
- Gallery and trip photos take about 9s on a throttled phone connection.
- "View the code" (light theme) and some top bar links over the hero are below 4.5:1 contrast.
- Smaller items: tab order, sticky titles over focused tiles, 21px inline links, 404 page, skip link.

Todd put the LCP and contrast fixes off on 12/2.

**Trip data (12/2):** read from Garmin, Ride with GPS, Amazon Photos album names, Gaia folder names and shared LighterPack lists. Choices are in `data/trips/candidates.json` (not loaded by the site). onX was not read. Published photos show no faces.

**Next (order Proposed (Claude), 2026-12-02), best started in a fresh session:**
1. Schematic trip maps (on the to-do, Agreed (Todd)): an SVG per trip drawn from `where[].area`, places in the order visited, no tracks, camps or tiles.
2. Home gallery: the cards now cover the trips, so decide whether the gallery shrinks to build progress. It holds 148 photos.
3. LCP and contrast fixes, then measure again.
4. After the merge into `main`: open the live site on a real phone and work through "Before production".
5. Captions, trip notes and write-ups are drafts for Todd. Recheck the 91 older photos for people at about 600px.

Todd's free usage reset (expires Dec 10, 5:00 PM EST) is unused. No parallel sessions.

**Before production (carried past the release if Todd merges first):** LCP is over budget (above). Not yet checked are real phones, real touch, Safari (including iOS scroll lock), screen readers, Lighthouse scores and 200% text zoom. Deployment protection is on for the default `.vercel.app` URLs. The static files (`index.html`, `css/`, `js/`) are still in the tree as the reference.

**Local note:** the main folder is on `next-view`, which tracks `origin/next`. The `next` branch is checked out in a session worktree under `.claude/worktrees/`. `git switch main` goes back. `.claude/` is untracked.

**Vercel:** project `van-build` (team todd-heckelers-projects) is created and connected to `theckeler/van-build` on 12/2 (Agreed (Todd), created by Claude through the CLI after the MCP returned a 403). The framework is unset in the project; `vercel.json` on `next` sets Next.js for that branch only. Deployment protection is on for the default `.vercel.app` URLs, so previews need a Vercel login. Review notes for the scaffold are in `docs/plan.md` Phase 1.

**Port stage notes:** the checklist is in `docs/plan.md` Phase 1. In the Claude sandbox, use `npm run build -- --webpack` (Turbopack needs a local port) and run `npm run shots` outside it (Chromium will not start inside).

**Open questions for Todd:**
- Tailwind v4, `vercel.json` and the image copy are Proposed (Claude) in `docs/decisions.md`.
- The AT trip is marked not a van trip, but its note says the van was shuttle and basecamp. `vanTrip` is unset (null) on the other trips until confirmed.
- Site name and domain.
- Trip write-ups: Todd drafts, or Claude drafts from data for Todd to edit.
