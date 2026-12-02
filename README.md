# Sprinter Build Sheet

Build sheet and trip gallery for a DIY overland 2023 Mercedes Sprinter 2500 AWD (VS30, 144" high roof).

Currently a plain static site (no framework, no build step). A Next.js rebuild is planned; see CLAUDE.md.

```
index.html        build sheet + gallery markup
css/style.css     styles (light and dark)
js/photos.js      gallery data: trips, dates, captions
js/app.js         masonry grid, trip filters, lightbox (arrow keys, swipe, Esc)
images/full/      1600px photos for the lightbox
images/thumb/     cropped grid thumbnails
```

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Add a trip

1. Drop photos into `images/full/` and a cropped copy into `images/thumb/` using the same file name.
2. Add a trip object to `js/photos.js` with `id`, `name`, `when`, `note` and `photos: [["file-name", "Caption"], ...]`.

Newest trips go first.

## Photo privacy

Every photo has its EXIF data stripped (no GPS or dates) and license plates blurred. Keep doing both for new photos before committing.

## Deploy

GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.
Vercel: import the repo with no framework preset, then deploy.

## Docs

- `docs/plan.md`: roadmap, phase by phase
- `CLAUDE.md`: full handoff (stack, design tokens, build facts, privacy rules)
- `docs/trip-data-plan.md`: plan for real trip data and trip pages
- `docs/decisions.md`: decision log
- `docs/garage-bed-build.md`: next build, garage and queen bed frame
