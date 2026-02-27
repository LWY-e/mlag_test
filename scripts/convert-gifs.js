#!/usr/bin/env node
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function human(size) {
  if (size >= 1024 * 1024) return (size / (1024 * 1024)).toFixed(2) + ' MB';
  if (size >= 1024) return (size / 1024).toFixed(2) + ' KB';
  return size + ' B';
}

async function listGifs(dir) {
  const results = [];
  async function walk(current) {
    let entries;
    try { entries = await fs.promises.readdir(current, { withFileTypes: true }); }
    catch (e) { return; }
    await Promise.all(entries.map(async (entry) => {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) return walk(full);
      if (path.extname(full).toLowerCase() === '.gif') {
        try { const s = await fs.promises.stat(full); results.push({ path: full, size: s.size }); } catch (e) {}
      }
    }));
  }
  await walk(dir);
  return results;
}

const FFMPEG_CMD = process.env.FFMPEG_PATH || (process.argv.includes('--ffmpeg') ? process.argv[process.argv.indexOf('--ffmpeg')+1] : 'ffmpeg');
function checkFfmpeg() {
  const out = spawnSync(FFMPEG_CMD, ['-version'], { stdio: 'ignore' });
  return out.status === 0;
}

function runFfmpegConvert(src, destMp4, destWebm, crfMp4 = '20', crfWebm = '30') {
  // mp4 (libx264)
  const mp4Args = ['-y', '-i', src, '-movflags', '+faststart', '-pix_fmt', 'yuv420p', '-vf', 'scale=iw:-2', '-crf', crfMp4, '-preset', 'slow', '-c:v', 'libx264', destMp4];
  let r = spawnSync(FFMPEG_CMD, mp4Args, { stdio: 'inherit' });
  if (r.status !== 0) return false;

  // webm (libvpx-vp9)
  const webmArgs = ['-y', '-i', src, '-c:v', 'libvpx-vp9', '-crf', crfWebm, '-b:v', '0', '-vf', 'scale=iw:-2', destWebm];
  r = spawnSync(FFMPEG_CMD, webmArgs, { stdio: 'inherit' });
  if (r.status !== 0) return false;

  return true;
}

(async () => {
  const argv = process.argv.slice(2);
  const top = (() => { const p = argv.indexOf('--top'); if (p !== -1) return parseInt(argv[p+1]) || 5; return 5; })();
  const srcDirs = ['malg/src/assets/image', 'malg/src/assets', 'malg/src/assets/image/product_detail'];

  if (!checkFfmpeg()) {
    console.error('\nffmpeg is not available in PATH. Please install ffmpeg and ensure it is on your PATH.');
    console.error('Windows: choco install ffmpeg OR download a static build from https://ffmpeg.org/download.html');
    console.error('macOS: brew install ffmpeg');
    process.exit(2);
  }

  let gifs = [];
  for (const d of srcDirs) {
    const abs = path.resolve(d);
    const found = await listGifs(abs);
    found.forEach(f => gifs.push(f));
  }
  gifs.sort((a,b)=>b.size-a.size);
  const toProcess = gifs.slice(0, top);

  if (!fs.existsSync('malg/public/originals')) fs.mkdirSync('malg/public/originals', { recursive: true });

  const report = [];
  for (const f of toProcess) {
    const src = f.path;
    const dir = path.dirname(src);
    const base = path.basename(src, '.gif');
    const destMp4 = path.join(dir, base + '.mp4');
    const destWebm = path.join(dir, base + '.webm');

    // backup original
    const backup = path.join('malg/public/originals', path.basename(src));
    try { fs.copyFileSync(src, backup); } catch (e) { console.warn('backup failed for', src, e.message); }

    console.log('\nConverting:', src);
    const ok = runFfmpegConvert(src, destMp4, destWebm);
    if (!ok) {
      console.error('Conversion failed for', src);
      report.push({ src, success: false });
      continue;
    }
    const sMp4 = fs.statSync(destMp4).size;
    const sWebm = fs.statSync(destWebm).size;
    console.log('Created:', destMp4, human(sMp4));
    console.log('Created:', destWebm, human(sWebm));
    report.push({ src, success: true, mp4: destMp4, mp4Size: sMp4, webm: destWebm, webmSize: sWebm });
  }

  fs.writeFileSync('scripts/convert-report.json', JSON.stringify({ date: new Date().toISOString(), report }, null, 2));
  console.log('\nReport written to scripts/convert-report.json');
})();