# Status

**Last updated:** 2026-12-02

**Where it stands:** static site is live in the repo. Docs, plan and trip data schema are in place. Six sites (Garmin, Ride with GPS, onX, Gaia, LighterPack, Amazon Photos) were signed in on 12/2 for the trip data work. Nothing has been scaffolded yet.

**Next, in order (Agreed (Todd), 2026-12-02, reordered the same day to spend the heavy quota on design):**
1. Scaffold session (Opus): `next` branch in its own worktree. Next.js + Tailwind static export, tokens, typed data, one finished component, a per-component checklist with acceptance checks, and a Vercel preview check. Local commits only.
2. Todd clicks the free usage reset (Settings > Usage), before the Dec 10 5:00 PM EST promo deadline.
3. Chrome data session (Sonnet): Phase 2 in `docs/plan.md`, after a quick read-only check that the six sites are still signed in. Candidate trip list into `data/trips/`, uncommitted, for Todd to confirm.
4. Port session (Sonnet): works through the checklist, one PR per component. Todd merges.

**Vercel:** project `van-build` (team todd-heckelers-projects) is created and connected to `theckeler/van-build` on 12/2 (Agreed (Todd), created by Claude through the CLI after the MCP returned a 403). The framework is unset (static) until the scaffold switches it to Next.js. Deployment protection is on for the default `.vercel.app` URLs, so previews need a Vercel login. Review notes for the scaffold are in `docs/plan.md` Phase 1.

**Open questions for Todd:**
- Site name and domain.
- Trip write-ups: Todd drafts, or Claude drafts from data for Todd to edit.
