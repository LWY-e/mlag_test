#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

(async () => {
  const fontDir = path.resolve('src/assets/font');
  try { await fs.promises.access(fontDir); } catch (e) { console.log('No font dir found at', fontDir); process.exit(0); }
  const files = (await fs.promises.readdir(fontDir)).filter(f => f.match(/\.(ttf|otf)$/i));
  if (!files.length) { console.log('No TTF/OTF fonts found.'); process.exit(0); }

  let ttf2woff2;
  try { ttf2woff2 = require('ttf2woff2'); } catch (e) {
    console.log('`ttf2woff2` is not installed in malg. Run `npm install --legacy-peer-deps` inside `malg` and retry.');
    process.exit(1);
  }

  const out = [];
  for (const f of files) {
    const src = path.join(fontDir, f);
    const dest = path.join(fontDir, path.basename(f, path.extname(f)) + '.woff2');
    try {
      const buf = await fs.promises.readFile(src);
      const woff = ttf2woff2(buf);
      await fs.promises.writeFile(dest, Buffer.from(woff));
      const s = (await fs.promises.stat(dest)).size;
      out.push({ src, dest, size: s });
      console.log(`Created: ${dest} ${s} bytes`);
    } catch (err) {
      console.error('Error converting', src, err.message);
      out.push({ src, error: err.message });
    }
  }
  await fs.promises.writeFile(path.resolve('scripts/font-convert-report.json'), JSON.stringify({ date: new Date().toISOString(), out }, null, 2));
  console.log('Report written to scripts/font-convert-report.json');
})();
