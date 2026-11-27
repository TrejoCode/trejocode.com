import { readdir, rm, stat } from 'node:fs/promises';
import { extname, join } from 'node:path';
import sharp from 'sharp';

const QUALITY = 82;
const EXTENSIONS = new Set(['.jpg', '.jpeg', '.png']);
const roots = process.argv.slice(2);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (EXTENSIONS.has(extname(entry.name).toLowerCase())) yield path;
  }
}

let before = 0;
let after = 0;

for (const root of roots.length ? roots : ['src/assets/images']) {
  for await (const file of walk(root)) {
    const output = file.replace(/\.(jpe?g|png)$/i, '.webp');
    await sharp(file).webp({ quality: QUALITY, alphaQuality: 100, effort: 6 }).toFile(output);
    const [{ size: from }, { size: to }] = await Promise.all([stat(file), stat(output)]);
    before += from;
    after += to;
    await rm(file);
    console.log(`${file} -> ${output}  ${(from / 1024).toFixed(1)} KB -> ${(to / 1024).toFixed(1)} KB`);
  }
}

console.log(`\nTotal: ${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB`);
