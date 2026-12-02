// Turns a folder of exported photos into site images.
//   node scripts/import-photos.mjs <folder> <prefix>
// Writes images/full/<prefix>-NN.jpg (1600px long edge) and images/thumb/<prefix>-NN.jpg
// (900x700 max, uncropped). Both are saved without EXIF. Existing files are never overwritten.
// HEIC is converted with macOS sips. Uses the sharp that ships with Next.
// License plates are not blurred here, and photos of people must be left out of the folder.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const [folder, prefix] = process.argv.slice(2);
if (!folder || !/^[a-z0-9-]+$/.test(prefix ?? "")) {
  console.error("Usage: node scripts/import-photos.mjs <folder> <prefix>");
  process.exit(1);
}

const sips = (...args) => execFileSync("sips", args, { encoding: "utf8" });

/** Capture time as "2023:09:02 10:11:12", or null when the file carries none. */
function takenAt(path) {
  const match = sips("-g", "creation", path).match(/creation: (\d{4}:\d\d:\d\d \d\d:\d\d:\d\d)/);
  return match ? match[1] : null;
}

/**
 * Decides the order photos are numbered in, which is the order they show on the trip page.
 * @param {{ name: string, takenAt: string | null }[]} photos
 * @returns {{ name: string, takenAt: string | null }[]}
 */
function orderPhotos(photos) {
  // Oldest first, photos with no capture time after them, filename breaks ties so reruns match.
  return [...photos].sort(
    (a, b) =>
      Number(a.takenAt === null) - Number(b.takenAt === null) ||
      (a.takenAt ?? "").localeCompare(b.takenAt ?? "") ||
      a.name.localeCompare(b.name),
  );
}

const photos = readdirSync(folder)
  .filter((name) => /\.(jpe?g|png|heic)$/i.test(name))
  .map((name) => ({ name, takenAt: takenAt(join(folder, name)) }));
const ordered = orderPhotos(photos);

const scratch = mkdtempSync(join(tmpdir(), "vb-photos-"));
const entries = [];
try {
  for (const [index, { name }] of ordered.entries()) {
    const id = `${prefix}-${String(index + 1).padStart(2, "0")}`;
    const full = `images/full/${id}.jpg`;
    const thumb = `images/thumb/${id}.jpg`;
    if (existsSync(full) || existsSync(thumb)) throw new Error(`${id} already exists, nothing was overwritten`);

    let source = join(folder, name);
    if (/\.heic$/i.test(name)) {
      const converted = join(scratch, `${id}.jpg`);
      sips("-s", "format", "jpeg", source, "--out", converted);
      source = converted;
    }
    // rotate() applies the EXIF orientation, and sharp drops all metadata on save.
    const save = (width, height, quality, out) =>
      sharp(source).rotate().resize({ width, height, fit: "inside", withoutEnlargement: true }).jpeg({ quality }).toFile(out);
    await save(1600, 1600, 82, full);
    await save(900, 700, 80, thumb);
    entries.push({ file: id, caption: "", from: name });
  }
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
console.log(JSON.stringify(entries, null, 2));
console.log(`Imported ${entries.length} photos. Check a contact sheet for orientation, plates and people before publishing.`);
