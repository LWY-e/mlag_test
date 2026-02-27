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
    throw new Error(`Command failed: ${cmd} ${args.join(' ')}`);
  }
}

// Node version check (recommend LTS: 18.x or 20.x)
(function checkNodeVersion() {
  try {
    const [major] = process.versions.node.split('.').map(Number);
    if (process.env.SKIP_NODE_CHECK !== '1') {
      if (major < 18 || major >= 25) {
        console.error(`Unsupported Node version detected: v${process.versions.node}`);
        console.error('Recommended: use Node LTS (18.x or 20.x).');
        console.error("If you must continue with this Node version, set SKIP_NODE_CHECK=1 and re-run.");
        process.exit(1);
      }
    } else {
      console.warn('WARNING: SKIP_NODE_CHECK is enabled — proceeding despite Node version.');
    }
  } catch (e) {
    // If something unexpected happens, continue but warn
    console.warn('Could not determine Node version, proceeding —', e.message);
  }
})();

async function main() {
  try {
    console.log('1) Running TypeScript build (npx tsc -b)');
    run('npx', ['tsc', '-b'], { cwd });

    console.log(`2) Running Vite build to temporary folder: ${tempDir}`);
    // Ensure tempDir doesn't exist
    try { fs.rmSync(tempDir, { recursive: true, force: true }); } catch(e) {}
    run('npx', ['vite', 'build', '--outDir', 'build_temp'], { cwd });

    console.log('3) Replacing old dist with build_temp (atomic-ish)');
    // Remove old dist
    try { fs.rmSync(distDir, { recursive: true, force: true }); } catch (e) { /* ignore */ }

    // Try rename first (fast), fallback to copy if rename fails (cross-device or locked files)
    try {
      fs.renameSync(tempDir, distDir);
      console.log('Successfully renamed build_temp to dist.');
    } catch (err) {
      console.warn('Rename failed, falling back to copy. Error:', err.message);
      try {
        // copy recursively (Node v16+ has fs.cpSync)
        fs.cpSync(tempDir, distDir, { recursive: true });
        // remove temp
        fs.rmSync(tempDir, { recursive: true, force: true });
        console.log('Successfully copied build_temp to dist.');
      } catch (copyErr) {
        console.error('Failed to move build_temp to dist:', copyErr);
        // Attempt cleanup
        try { fs.rmSync(tempDir, { recursive: true, force: true }); } catch (e) {}
        throw copyErr;
      }
    }

    console.log('Build succeeded and dist is ready.');
    process.exit(0);
  } catch (err) {
    console.error('Build script failed:', err && err.message ? err.message : err);
    // best-effort cleanup
    try { fs.rmSync(tempDir, { recursive: true, force: true }); } catch (e) {}
    process.exit(1);
  }
}

main();
