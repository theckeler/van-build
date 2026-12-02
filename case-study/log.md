# Log

**Last updated:** 2026-12-02

One entry per working session, newest last. Held while work is in progress and finalised at PR time. Decisions live in `docs/decisions.md` with their status.

## 2026-12-02: Session 1, review, Chrome sign-in test and the build plan

**Asked for:** review the `CLAUDE.md` handoff, pull the new docs from `main`, set up Claude in Chrome to gather real trip data, then plan the Next.js rebuild as chained sessions: Opus to scaffold, a cheaper model to build. Todd wanted to be prompted with questions instead of long prose.

**Done**
- Reviewed `CLAUDE.md` and the three commits that landed on `main` (docs, a roadmap, a style-comment scrub). Found the README out of date (cropped thumbnails, missing `js/ratios.js` and `images/panel/`, no-framework Vercel note) and fixed it.
- Connected Claude in Chrome. It failed twice until Todd clicked the extension icon, which was signed out. After that it connected on the next call.
- Opened six sites in their own tabs and Todd signed in himself: Garmin Connect, Ride with GPS, onX Offroad, Gaia GPS, LighterPack and Amazon Photos. Each was read-only. Nothing was clicked, downloaded or changed.
- Read the Garmin activity list and the Ride with GPS routes list as a test of access.
- Set the scope with Todd: all big adventures (not only van trips), trips found by crossing activity dates with Amazon Photos album dates, family albums skipped, destination-only origins, output in `data/trips/`.
- Added `data/trips/example.json` (a schema with no coordinate or campsite fields), `STATUS.md`, `bin/doc-dates.sh`, a start-here block, working rules and frontend conventions in `CLAUDE.md`, all taken from the playbook and Todd's other repos.
- Ran a privacy scan before the first push: no emails, keys, coordinates or client names in the tree and no EXIF in 184 images.
- Rubber-ducked the plan and code, and wrote the findings into `docs/plan.md` for the scaffold.
- Created the Vercel project `van-build` and connected it to the GitHub repo. The first production deploy reached READY.
- Agreed a session chain with Todd: scaffold on Opus, then his free usage reset, then Chrome data and the port on Sonnet.
- Read the account usage before starting: 91% of the weekly limit and 67% of the 5-hour window. Moved the start to after the 10:00 AM EST weekly reset, and changed the chain from one continuous run to staged runs with a check-in after each stage (scaffold alone, port in batches of 2 to 3 components, Chrome data last and time-boxed).
- Added van-build to the AI workspace playbook (`projects.md`, status, decisions, log), left uncommitted there per its rule. Its checkout was one commit behind, and the sandbox blocked a fast-forward half-way, so the tree was stashed and fast-forwarded instead.

**Found**
- **Imported routes.** Some Ride with GPS routes are imports from other users (one carried another user's email as the author). A route is a plan, not proof, so only recorded activities and photos count, and another user's content is never used. This is now a rule in `docs/plan.md`.
- **Place names in Garmin.** Activity names are auto-generated from the area. Many recent ones are home-area rides, so they are skipped by trip date.
- **Aspect ratios look like defaults.** In `js/ratios.js`, 83 of 92 entries are 1.333 and 9 are 0.75. The scaffold should measure them from the image files.
- **Other scaffold notes:** Geist loads from Google Fonts (self-host it), `og:image` is a relative path, and `.gitignore` held only `.DS_Store`.
- **A 403 from the Vercel MCP.** It could not create the project, so the CLI did it instead. The sandbox blocked the CLI's network call, so those commands ran outside it with Todd's go-ahead.
- **Order change.** The first plan put the Chrome data session first. It was reordered the same day because the page reads are token-heavy and the heavy-model quota is better spent on design.
- **Token cost is the planning constraint.** The biggest cost is the Chrome page reads (one LighterPack read alone was tens of thousands of tokens of gear text), then the Opus scaffold, then the port, then screenshot comparisons. That is why Chrome data goes last and is time-boxed.
- Todd relaxed two earlier worries: ballpark prices in the garage doc are fine, and client names in git history are not a concern.

**Not checked**
- Whether Ride with GPS Activities, onX saved tracks and Gaia saved content have what the trip pages need. Only the routes list and the first Garmin page were read. onX and Gaia both showed upgrade prompts, so the free tier may hide saved content.
- Whether Amazon Photos albums line up with activity dates. Only the front page loaded.
- License plate blur on the rear photos. The privacy scan cannot check it.
- That the sessions in the chain hand off cleanly. None has started yet.

**Next:** Todd says go after the 10:00 AM EST reset. Scaffold session on Opus alone (a `next` branch in its own worktree), a check-in with the usage numbers, then the port in batches on Sonnet, then the time-boxed Chrome data session.
