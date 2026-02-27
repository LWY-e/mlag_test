#!/usr/bin/env node
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const cwd = path.resolve(__dirname, '..');
const tempDir = path.join(cwd, 'build_temp');
const distDir = path.join(cwd, 'dist');

function run(cmd, args, opts = {}) {
  const res = spawnSync(cmd, args, { stdio: 'inherit', shell: true, ...opts });
  if (res.status !== 0) {
    process.exit(res.status || 1);
  }
}

console.log('1) Running TypeScript build (npx tsc -b)');
run('npx', ['tsc', '-b'], { cwd });

console.log(`2) Running Vite build to temporary folder: ${tempDir}`);
// Ensure tempDir doesn't exist
try { fs.rmSync(tempDir, { recursive: true, force: true }); } catch(e) {}
run('npx', ['vite', 'build', '--outDir', 'build_temp'], { cwd });

console.log('3) Moving build_temp -> dist (atomic)');
// Remove old dist
try { fs.rmSync(distDir, { recursive: true, force: true }); } catch (e) { /* ignore */ }

// Retry rename up to a few times (windows can hold locks briefly)
let renamed = false;
for (let i = 0; i < 8; i++) {
  try {
    fs.renameSync(tempDir, distDir);
    renamed = true;
    break;
  } catch (err) {
    if (i === 7) {
      console.error('Failed to rename build_temp to dist:', err);
      process.exit(1);
    }
    // wait and retry
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 200);
  }
}

if (renamed) {
  console.log('Build succeeded and dist is ready.');
  process.exit(0);
}

process.exit(1);
