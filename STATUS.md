# Status

**Last updated:** 2026-12-02

**Where it stands:** static site is live in the repo. Docs, plan and trip data schema are in place. Six sites (Garmin, Ride with GPS, onX, Gaia, LighterPack, Amazon Photos) were signed in on 12/2 for the trip data work. The scaffold is done on branch `next`: Next.js 16, Tailwind v4, tokens, theme toggle, top bar, typed trip data and a screenshot script. The other sections are placeholders.

**Start:** after the weekly reset at 10:00 AM EST on 12/2 (Agreed (Todd)). Usage was 91% weekly and 67% on the 5-hour window when checked, so an Opus scaffold would have stalled. Todd says "go" in a separate message.

**Next, staged with a check-in after each stage (Agreed (Todd), 2026-12-02):**
1. Done 2026-12-02, waiting for Todd's check-in. Scaffold session (Opus), alone: `next` branch in its own worktree. Next.js + Tailwind static export, tokens, typed data, one finished component, a per-component checklist with acceptance checks, and a Vercel preview check. Pushes only the `next` branch, never `main`. Then report usage.
2. Port sessions (Sonnet), batches of 2 to 3 components, one PR each into `next`. Usage check between batches. Todd merges.
3. Chrome data session (Sonnet), last and time-boxed: read-only check that the six sites are signed in, skip LighterPack, one trip window at a time, small screenshots. Candidate trip list into `data/trips/`, uncommitted, for Todd to confirm. If a site is signed out, the Chrome stage waits and the rest continues.
4. Todd's free usage reset (expires Dec 10, 5:00 PM EST) stays unused unless he runs low mid-week.

No parallel sessions, and the build runs in fresh sessions, not in the long planning chat.

**Vercel:** project `van-build` (team todd-heckelers-projects) is created and connected to `theckeler/van-build` on 12/2 (Agreed (Todd), created by Claude through the CLI after the MCP returned a 403). The framework is unset in the project; `vercel.json` on `next` sets Next.js for that branch only. Deployment protection is on for the default `.vercel.app` URLs, so previews need a Vercel login. Review notes for the scaffold are in `docs/plan.md` Phase 1.

**Port stage notes:** the checklist is in `docs/plan.md` Phase 1. In the Claude sandbox, use `npm run build -- --webpack` (Turbopack needs a local port) and run `npm run shots` outside it (Chromium will not start inside).

**Open questions for Todd:**
- Tailwind v4, `vercel.json` and the image copy are Proposed (Claude) in `docs/decisions.md`.
- `b-13` caption names a state. Check it against the home area rule.
- The AT trip is marked not a van trip, but its note says the van was shuttle and basecamp. `vanTrip` is unset (null) on the other trips until confirmed.
- Site name and domain.
- Trip write-ups: Todd drafts, or Claude drafts from data for Todd to edit.
