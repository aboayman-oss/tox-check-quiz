// Lists the product photos in public/images/ so the quiz can use them.
// Runs automatically on every Vercel deploy (see vercel.json).
// Run it locally after adding photos:  node scripts/build-image-manifest.mjs
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images');
const files = readdirSync(dir)
  .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f) && statSync(join(dir, f)).isFile())
  .sort();

writeFileSync(join(dir, 'manifest.json'), JSON.stringify({ files }, null, 2) + '\n');
console.log(`images/manifest.json: ${files.length} photo(s)${files.length ? ' -> ' + files.join(', ') : ''}`);
