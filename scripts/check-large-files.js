#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

function human(size) {
  if (size >= 1024 * 1024) return (size / (1024 * 1024)).toFixed(2) + ' MB';
  if (size >= 1024) return (size / 1024).toFixed(2) + ' KB';
  return size + ' B';
}

(async () => {
  const argv = process.argv.slice(2);
  const max = (() => { const p = argv.indexOf('--max'); if (p !== -1) return parseInt(argv[p+1]) || 2 * 1024 * 1024; return 2 * 1024 * 1024; })();
  const dirs = [ 'malg/public', 'malg/dist/assets', 'malg/src/assets' ];

  const results = [];
  async function walk(dir) {
    let entries;
    try { entries = await fs.promises.readdir(dir, { withFileTypes: true }); } catch (e) { return; }
    await Promise.all(entries.map(async (entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return walk(full);
      try { const s = await fs.promises.stat(full); if (s.size > max) results.push({ path: full, size: s.size }); } catch (e) {}
    }));
  }

  for (const d of dirs) await walk(d);

  if (!results.length) {
    console.log('No files exceeding', human(max));
    process.exit(0);
  }

  console.log('Files exceeding', human(max), ':');
  results.forEach(r => console.log(`${r.path} — ${human(r.size)}`));

  if (process.env.SKIP_LARGE_CHECK === '1') {
    console.log('SKIP_LARGE_CHECK=1 set — continuing despite large files.');
    process.exit(0);
  }

  console.error('Large files found. Commit aborted (use SKIP_LARGE_CHECK=1 to bypass).');
  process.exit(1);
})();
