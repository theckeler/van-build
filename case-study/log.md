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

## 2026-12-02: Session 2, the scaffold and the port

**Asked for:** go after the weekly reset, run the build in stages with a check-in after each, beep when attention is needed, then bring `next` into the local folder to view it.

**Done**
- One Opus session scaffolded Next.js 16 with Tailwind v4 as a static export: tokens, theme toggle, typed trip data, ratios measured from the image files, a top bar as the pattern component and a per-component checklist in `docs/plan.md`.
- Three Sonnet sessions ported the rest from that checklist as stacked PRs: batch 1 (hero, build cards, control panel), batch 2 (What's next, masonry gallery, trip filters), batch 3 (timed gallery reveal, sticky trip titles, lightbox, four trip pages).
- The parent chat checked each stage against the diffs before starting the next: captions matched 91 of 91, build-card links 12 of 12, and added lines were scanned for privacy problems.
- The stack is in `next` (merge commit `ffc6fd2`, last PR #11). 22 commits and 42 files differ from `main`. `main` and the live site did not change.
- Switched the local folder to a branch tracking `next`, ran the dev server and loaded the home page, gallery and Michigan trip page with no console errors.

**Usage** (account-wide, so it includes the planning chat)

| Point | Weekly | 5-hour |
|---|---|---|
| Before the scaffold | 0% | 26% |
| After the scaffold | 3% | 38% |
| After port batch 1 | 3% | 44% |
| After port batch 2 | 5% | 55% |
| After port batch 3 | 6% | 63% |

**Found**
- **A checklist written by the stronger model made the cheaper one work.** The scaffold wrote explicit entries with source files, checks and gotchas, and the Sonnet sessions followed them without design calls except one.
- **That one call was layout shift.** Loading `/#gallery` on a desktop with delayed JavaScript scored CLS 0.39. Hiding the columns until measured brought it to 0.00, but a failed script would have left wide screens blank. Todd chose to keep it and add a CSS-only reveal after about 3 seconds.
- **A session cannot start a stronger model than its own.** The planning chat ran on Sonnet, so the scaffold was started on Sonnet and then switched to Opus with a separate model change. Its commits are co-authored by Opus.
- **Stacked branches need an explicit base.** Batch 2's worktree started with only the hero from batch 1, and the session had to cut from the pushed branch. Batch 3's brief said to do that.
- **The sandbox has edges.** Turbopack builds and headless Chromium fail inside it, so sessions used webpack builds and ran screenshots outside. A local branch switch also stopped half-way when git could not write tracking config. The global npm cache has root-owned files.
- Hidden browser panes delay lazy images, which looked like broken thumbnails until all 21 on the trip page were confirmed to load.

**Not checked**
- Real phones, real touch, Safari, screen readers, LCP and CLS under throttling.
- The lightbox, dark mode and phone width were not re-tested locally after the merge.
- Trip pages have no static version to compare against, and nothing links to them yet.
- License plate blur on the rear photos.

**Next:** Todd reviews `next`. Then the merge to `main` when he says, the time-boxed Chrome data session and Phase 3.

## 2026-12-02: Session 3, scheduled pre-launch check and the plate fix

**Asked for:** start a check by itself just after the 5-hour reset, then report where things stand.

**Done**
- A one-time scheduled task started a fresh session at 12:21 PM EST to check `next`: production build, throttled mobile performance, keyboard and contrast pass, three widths in both themes and a privacy scan of the output.
- The same session then blurred three unblurred plates and opened PR #12 into `main` and PR #13 into `next`. Todd merged both at about 1:17 PM EST. The production deploy reached READY about two minutes later.
- Brought the local folder to `8c75571`.

**Usage:** the check took the 5-hour window from 2% to about 5% and the weekly limit from 7% to 8%.

**Found**
- **Readable plates were live.** Three photos that deployed from `main` had unblurred plates. Earlier privacy scans looked at EXIF and text and listed plate blur as not checked.
- **A fresh report-only session was cheap.** It started without the long planning chat and cost about 3% of a 5-hour window.
- **LCP misses by a wide margin.** The home page measured 4.73s against a 2.5s budget, mostly one 410KB hero sent to every screen. The budget was set before the port but not measured until after it.
- **A claim in the notes was wrong.** `next-view` was recorded as tracking `origin/next`, but the tracking setting had never been saved. It showed up on the first `git pull`.
- The permission classifier blocked a `git restore` of the image copies, so Todd ran it.

**Not checked:** real phones, Safari, screen readers, Lighthouse scores, the live URL after the deploy, the earlier Claude artifact copy of the site and distant plates on other vehicles. The old image files remain in git history.

**Next:** the Chrome data session, then the LCP and contrast fixes, which Todd put off for now.

## 2026-12-02: Session 4, trip data, LighterPack and six new trip pages

**Asked for:** gather real trip data from the signed-in accounts, confirm which trips go on the site and build their pages.

**Done**
- Scraped Garmin Connect (164 rides, 22 hikes and 8 paddles) and Ride with GPS (236 activities) by scrolling each list in Chrome, then read Amazon Photos album names, Gaia folder names and eight shared LighterPack lists.
- Todd chose the trips and which were van trips, then added a rule: no photos of people.
- Filled places and stats on the four existing pages and added pack base weight with a gear list link.
- Todd exported photos. A new import script converts them, strips metadata and numbers them by capture time. 57 went in across six new trip pages.

**Usage:** reading Garmin cost about 4% of a 5-hour window and the four sources together about 10%, against an early guess of 30 to 60%.

**Found**
- **Scrolling a list from a script was far cheaper than screenshots.** Totals checked against monthly count reports matched exactly, after a manual copy had missed rows in the virtualized list.
- **Albums settled what activity names could not.** Two 2023 trips were placed from album titles, one sign in a photo and a planning folder.
- **Small contact sheets missed people.** Three photos with people passed a 300px preview. Two were obvious at about 600px and one needed a brightened crop.
- Early cost estimates and a few tool claims were wrong (an export button, a tracking branch) and were corrected in the session.

**Not checked:** the 91 older photos for people at the larger size, the new pages on real phones, trail names that were inferred from town names and the effect of 148 gallery photos on home page loading.

**Next:** commit and open a pull request into `next`, then the home page trip cards and the loading and contrast fixes.

## 2026-12-02: Session 5, home page cards, navigation and polish

**Asked for:** a run of changes made one at a time while Todd watched the browser pane: icon theme toggle, phone drawer, Adventures cards, home button, external link icons, pack lists, Gaia links, GitHub logo and a van home icon. Then one pull request into `next`, merged by Claude on request.

**Usage:** the 5-hour window went from 27% after the data reads to 69% before the pull request. The chat had grown to about 590,000 tokens.

**Found**
- **Short requests with a live preview worked well.** Several were refined in two or three passes, such as the pack list box.
- **A long chat makes small edits expensive.** The next piece should start in a fresh session.

**Not checked:** real phones, real touch including the drawer swipe, Safari, screen readers, loading speed since the new cards and photos, and where each Gaia link lands.
