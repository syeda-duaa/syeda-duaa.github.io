/**
 * Keeps src/data/font-preloads.json in sync with the hashed woff2 filenames
 * Astro emitted. Runs between two builds: build → sync → build.
 */
import { readdirSync, writeFileSync, existsSync } from 'node:fs';


const outDirs = ['dist/_astro', 'dist-preview/_astro'].filter(existsSync);
if (!outDirs.length) {
  console.warn('sync-preloads: no build output found, skipping');
  process.exit(0);
}

const FAMILIES = ['fraunces', 'inter', 'jetbrains-mono'];
const found = new Set();

for (const dir of outDirs) {
  for (const f of readdirSync(dir)) {
    for (const fam of FAMILIES) {
      if (new RegExp(`^${fam}-latin-wght-normal\\.`).test(f) && f.endsWith('.woff2')) {
        found.add(`/_astro/${f}`);
      }
    }
  }
}

const list = [...found].sort();
writeFileSync('src/data/font-preloads.json', JSON.stringify(list, null, 2) + '\n');
console.log(`sync-preloads: ${list.length} font(s) preloaded`);
