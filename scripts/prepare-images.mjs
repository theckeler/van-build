// Runs before dev and build.
// 1. Copies images/ into public/images.
// 2. Measures every thumbnail and writes width / height to data/generated/ratios.json.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";

rmSync("public/images", { recursive: true, force: true });
cpSync("images", "public/images", { recursive: true, filter: (src) => !src.endsWith(".DS_Store") });

/** Walks JPEG segments to the start-of-frame marker, which holds the size. EXIF is already stripped. */
function jpegSize(path) {
  const buf = readFileSync(path);
  let at = 2;
  while (at + 9 < buf.length && buf[at] === 0xff) {
    const marker = buf[at + 1];
    const isFrame = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
    if (isFrame) return { height: buf.readUInt16BE(at + 5), width: buf.readUInt16BE(at + 7) };
    at += 2 + buf.readUInt16BE(at + 2);
  }
  throw new Error(`No JPEG size found in ${path}`);
}

const ratios = {};
for (const name of readdirSync("images/thumb").sort()) {
  if (!name.endsWith(".jpg")) continue;
  const { width, height } = jpegSize(`images/thumb/${name}`);
  ratios[name.replace(/\.jpg$/, "")] = Number((width / height).toFixed(4));
}
mkdirSync("data/generated", { recursive: true });
writeFileSync("data/generated/ratios.json", `${JSON.stringify(ratios, null, 2)}\n`);
console.log(`Measured ${Object.keys(ratios).length} thumbnails.`);
