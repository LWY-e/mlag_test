#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

function human(size) {
  if (size >= 1024 * 1024) return (size / (1024 * 1024)).toFixed(2) + ' MB';
  if (size >= 1024) return (size / 1024).toFixed(2) + ' KB';
  return size + ' B';
}

async function listFilesRecursively(dir) {
  const results = [];
  async function walk(current) {
    let entries;
    try {
      entries = await fs.promises.readdir(current, { withFileTypes: true });
    } catch (e) {
      return;
    }
    await Promise.all(entries.map(async (entry) => {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) return walk(full);
      try {
        const s = await fs.promises.stat(full);
        results.push({ path: full, size: s.size });
      } catch (e) { }
    }));
  }
  await walk(dir);
  return results;
}

(async () => {
  const argv = process.argv.slice(2);
  const top = (() => { const p = argv.indexOf('--top'); if (p !== -1) return parseInt(argv[p+1]) || 20; return 20; })();
  const dirs = (() => {
    const i = argv.indexOf('--dirs');
    if (i !== -1) return argv[i+1].split(',').map(d => d.trim());
    return [ 'malg/public', 'malg/dist/assets', 'malg/public/notice', 'malg/src/assets' ];
  })();

  let allFiles = [];
  for (const d of dirs) {
    const abs = path.resolve(d);
    const files = await listFilesRecursively(abs);
    files.forEach(f => allFiles.push({ ...f, dir: d }));
  }

  allFiles.sort((a,b)=>b.size-a.size);
  const topFiles = allFiles.slice(0, top);
  console.log('\nTop ' + topFiles.length + ' largest files:\n');
  topFiles.forEach((f, i) => {
    console.log(`${i+1}. ${path.relative(process.cwd(), f.path)} — ${human(f.size)}`);
  });

  const byExt = {};
  allFiles.forEach(f => {
    const ext = path.extname(f.path).toLowerCase() || 'noext';
    byExt[ext] = (byExt[ext] || 0) + f.size;
  });

  console.log('\nSize by extension (descending):\n');
  Object.entries(byExt).sort((a,b)=>b[1]-a[1]).forEach(([ext, size]) => {
    console.log(`${ext.padEnd(8)} : ${human(size)}`);
  });

  const byDir = {};
  allFiles.forEach(f => {
    byDir[f.dir] = (byDir[f.dir] || 0) + f.size;
  });
  console.log('\nSize by directory:\n');
  Object.entries(byDir).forEach(([dir, size]) => {
    console.log(`${dir.padEnd(30)} : ${human(size)}`);
  });

  console.log('\nDone.');
})();