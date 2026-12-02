// Captures the static site and the Next build at the same viewports into .shots/ (untracked).
// Usage: npm run build, then npm run shots [-- section ids, default: top]
// Example: npm run shots -- top build
// Uses the Chromium that Playwright caches (npx playwright-core install chromium-headless-shell). No server needed: files are answered from disk.
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";
import { chromium } from "playwright-core";

const SITES = { static: ".", next: "out" };
const VIEWPORTS = [{ width: 1280, height: 800 }, { width: 390, height: 844 }];
const THEMES = ["light", "dark"];
const TYPES = {
  ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".txt": "text/plain",
};
const GEIST = "node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2";
const GEIST_CSS = `@font-face{font-family:Geist;font-weight:100 900;src:url(http://site.test/__geist.woff2) format("woff2")}`;
const sections = process.argv.slice(2).length ? process.argv.slice(2) : ["top"];

mkdirSync(".shots", { recursive: true });
const browser = await chromium.launch();

for (const [site, root] of Object.entries(SITES)) {
  for (const viewport of VIEWPORTS) {
    for (const colorScheme of THEMES) {
      const page = await browser.newPage({ viewport, colorScheme, reducedMotion: "reduce" });
      page.on("pageerror", (error) => console.error(`${site}: ${error.message}`));
      await page.route("**/*", (route) => {
        const url = new URL(route.request().url());
        // The static site asks Google for Geist. Answer with the local copy so both sides use the same font.
        if (url.host === "fonts.googleapis.com") return route.fulfill({ body: GEIST_CSS, contentType: "text/css" });
        if (url.pathname === "/__geist.woff2") return route.fulfill({ body: readFileSync(GEIST), contentType: "font/woff2" });
        if (url.host !== "site.test") return route.abort();
        const path = join(root, url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname));
        if (!existsSync(path)) return route.fulfill({ status: 404 });
        return route.fulfill({ body: readFileSync(path), contentType: TYPES[extname(path)] ?? "application/octet-stream" });
      });
      await page.goto("http://site.test/");
      for (const id of sections) {
        await page.evaluate((target) => {
          const el = document.getElementById(target);
          window.scrollTo(0, el ? el.offsetTop - 76 : 0);
        }, id);
        await page.waitForTimeout(400);
        const name = `${id}-${viewport.width}-${colorScheme}-${site}.jpg`;
        await page.screenshot({ path: `.shots/${name}`, type: "jpeg", quality: 60, scale: "css" });
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (overflow > 0) console.warn(`${site} ${viewport.width}: scrolls sideways by ${overflow}px`);
      await page.close();
    }
  }
}
await browser.close();
