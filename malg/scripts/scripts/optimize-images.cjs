#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

function human(size) {
  if (size >= 1024 * 1024) return (size / (1024 * 1024)).toFixed(2) + ' MB';
  if (size >= 1024) return (size / 1024).toFixed(2) + ' KB';
  return size + ' B';
}

const argv = process.argv.slice(2);
const top = (() => { const p = argv.indexOf('--top'); if (p !== -1) return parseInt(argv[p+1]) || 50; return 50; })();
const minSize = (() => { const p = argv.indexOf('--min-size'); if (p !== -1) return parseInt(argv[p+1]) || 5 * 1024 * 1024; return 5 * 1024 * 1024; })();
const dry = argv.includes('--dry');

async function listFilesRecursively(dir) {
  const results = [];
  async function walk(current) {
    let entries;
    try { entries = await fs.promises.readdir(current, { withFileTypes: true }); } catch (e) { return; }
    await Promise.all(entries.map(async (entry) => {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) return walk(full);
      try { const s = await fs.promises.stat(full); results.push({ path: full, size: s.size }); } catch (e) {}
    }));
  }
  await walk(dir);
  return results;
}

(async () => {
  const dirs = [ 'src/assets', 'dist/assets' ];
  let files = [];
  for (const d of dirs) {
    const abs = path.resolve(d);
    const found = await listFilesRecursively(abs);
    files.push(...found.map(f => ({ ...f, dir: d })));
  }

  files = files.filter(f => ['.png', '.jpg', '.jpeg'].includes(path.extname(f.path).toLowerCase()));
  files.sort((a,b)=>b.size-a.size);
  const targets = files.filter(f => f.size >= minSize).slice(0, top);

  console.log(`Found ${targets.length} candidate images (minSize=${human(minSize)}).`);

  let sharp;
  try { sharp = require('sharp'); } catch (e) {
    console.log('`sharp` is not installed in malg. Please run `npm install --legacy-peer-deps` inside `malg` and re-run with `--dry` first.');
    process.exit(1);
  }

  const outDir = path.resolve('src/assets/optimized');
  await fs.promises.mkdir(outDir, { recursive: true });
  const backups = path.resolve('public/originals');
  await fs.promises.mkdir(backups, { recursive: true });

  const report = [];
  for (const t of targets) {
    const ext = path.extname(t.path).toLowerCase();
    const base = path.basename(t.path, ext);
    const rel = path.relative(process.cwd(), t.path);
    const backupDest = path.join(backups, path.basename(t.path));
    try {
      if (!fs.existsSync(backupDest)) {
        await fs.promises.copyFile(t.path, backupDest);
      }

      const webpOut = path.join(outDir, base + '.webp');
      let optOut = null;

      if (dry) {
        const buf = await sharp(t.path).toBuffer();
        const webpBuf = await sharp(buf).webp({ quality: 80 }).toBuffer();
        if (ext === '.png') {
          // For PNG, prefer WebP; PNG recompress can grow so we don't create an opt PNG by default
          report.push({ src: rel, origSize: t.size, webpSize: webpBuf.length });
          console.log(`${rel} -> webp ${human(webpBuf.length)}`);
        } else {
          const optBuf = await sharp(buf).jpeg({ quality: 80 }).toBuffer();
          report.push({ src: rel, origSize: t.size, webpSize: webpBuf.length, optSize: optBuf.length });
          console.log(`${rel} -> webp ${human(webpBuf.length)}, opt ${human(optBuf.length)}`);
        }
      } else {
        await sharp(t.path).webp({ quality: 80 }).toFile(webpOut);
        if (ext !== '.png') {
          optOut = path.join(outDir, base + '.opt.jpg');
          await sharp(t.path).jpeg({ quality: 80 }).toFile(optOut);
        }
        const wst = (await fs.promises.stat(webpOut)).size;
        const ost = optOut ? (await fs.promises.stat(optOut)).size : null;
        report.push({ src: rel, webp: webpOut, webpSize: wst, optimized: optOut, optSize: ost });
        console.log(`Created: ${webpOut} ${human(wst)}${optOut ? ', ' + optOut + ' ' + human(ost) : ''}`);
      }
    } catch (err) {
      console.error('Failed:', t.path, err.message);
      report.push({ src: rel, error: err.message });
    }
  }

  const outReport = path.resolve('scripts/optimize-report.json');
  await fs.promises.writeFile(outReport, JSON.stringify({ date: new Date().toISOString(), dry, report }, null, 2));
  console.log(`Report written to ${outReport}`);
})();
