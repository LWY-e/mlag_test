#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const { execSync } = require('child_process');

// Allow overriding ffmpeg path via environment variable FFMPEG_PATH or auto-detect common BlueStacks install
const autoFfmpegPaths = [
  'C:\\Program Files\\BlueStacks_nxt\\ffmpeg.exe',
  'C:\\ffmpeg\\bin\\ffmpeg.exe',
  'C:\\Program Files\\ffmpeg\\bin\\ffmpeg.exe'
];
let ffmpegCmd = process.env.FFMPEG_PATH || process.env.FFMPEG || 'ffmpeg';
for (const p of autoFfmpegPaths) {
  try { if (fs.existsSync(p)) { ffmpegCmd = `"${p}"`; break; } } catch (e) {}
}


function mse(buf1, buf2) {
  let sum = 0;
  for (let i = 0; i < buf1.length; i++) {
    const d = (buf1[i] - buf2[i]);
    sum += d*d;
  }
  return sum / buf1.length;
}
function psnrFromMse(mseVal) {
  if (mseVal === 0) return Infinity;
  const maxI = 255;
  return 10 * Math.log10((maxI*maxI) / mseVal);
}

async function compareImage(origPath, optPath) {
  try {
    const o = sharp(origPath).raw().ensureAlpha().toBuffer({ resolveWithObject: true });
    const t = sharp(optPath).raw().ensureAlpha().toBuffer({ resolveWithObject: true });
    const [orig, opt] = await Promise.all([o, t]);
    // ensure same dimensions
    if (orig.info.width !== opt.info.width || orig.info.height !== opt.info.height) {
      // resize opt to orig
      const optBuf = await sharp(optPath).resize(orig.info.width, orig.info.height, { fit: 'fill' }).raw().ensureAlpha().toBuffer();
      const psnrVal = psnrFromMse(mse(orig.data, optBuf));
      return { psnr: psnrVal };
    }
    const psnrVal = psnrFromMse(mse(orig.data, opt.data));
    return { psnr: psnrVal };
  } catch (e) {
    return { error: e.message };
  }
}

function runFFmpegSSIM(orig, conv) {
  try {
    // use ffmpeg ssim and psnr filters, output will contain lines like "SSIM Y:0.999..." and "PSNR avg:..."
    const cmd = `${ffmpegCmd} -hide_banner -nostats -i "${orig}" -i "${conv}" -lavfi "[0:v][1:v]ssim=ssim.log;[0:v][1:v]psnr=psnr.log" -f null - 2>&1`;
    const out = execSync(cmd, { stdio: ['pipe','pipe','pipe'] }).toString();
    // parse ssim and psnr from out (ffmpeg prints final lines)
    const ssimMatch = out.match(/SSIM Y:\s*([0-9.]+)\s*/);
    const ssim = ssimMatch ? parseFloat(ssimMatch[1]) : null;
    const psnrMatch = out.match(/average:\s*([0-9.]+)\s*min:/i) || out.match(/PSNR y:\s*([0-9.]+)/i);
    const psnr = psnrMatch ? parseFloat(psnrMatch[1]) : null;
    return { ssim, psnr };
  } catch (e) {
    return { error: e.message };
  }
}

(async () => {
  const report = { images: [], gifs: [] };
  // Images
  const optReport = JSON.parse(fs.readFileSync(path.resolve('scripts/optimize-report.json')));
  for (const it of optReport.report) {
    if (!it.src.startsWith('src\\')) continue; // only check source images
    const orig = path.resolve(it.src);
    const webp = it.webp ? path.resolve(it.webp) : null;
    const opt = it.optimized ? path.resolve(it.optimized) : null;
    const res = { src: it.src };
    if (webp && fs.existsSync(webp)) {
      const r = await compareImage(orig, webp);
      res.webp = r;
    }
    if (opt && fs.existsSync(opt)) {
      const r = await compareImage(orig, opt);
      res.opt = r;
    }
    report.images.push(res);
  }

  // GIFs
  const convReport = JSON.parse(fs.readFileSync(path.resolve('../scripts/convert-report.json')));
  const map = {};
  for (const it of convReport.report) map[it.src] = map[it.src] || it;
  async function extractFirstFrame(input, out) {
    try {
      const cmd = `${ffmpegCmd} -hide_banner -nostats -y -i "${input}" -frames:v 1 "${out}"`;
      execSync(cmd);
      return true;
    } catch (e) {
      return false;
    }
  }

  for (const src of Object.keys(map)) {
    const it = map[src];
    const orig = path.resolve(src);
    const conv = it.webm ? path.resolve(it.webm) : (it.mp4 ? path.resolve(it.mp4) : null);
    if (!conv || !fs.existsSync(conv)) continue;
    const r = runFFmpegSSIM(orig, conv);
    const entry = { src, conv: conv, ...r };
    // If ffmpeg ssim/psnr failed, try extracting first frame from both and compute image PSNR
    if (r.error) {
      try {
        const tmpDir = path.resolve('scripts', 'quality_tmp');
        await fs.promises.mkdir(tmpDir, { recursive: true });
        const f1 = path.join(tmpDir, path.basename(src) + '.orig.frame.png');
        const f2 = path.join(tmpDir, path.basename(conv) + '.conv.frame.png');
        const ok1 = await extractFirstFrame(orig, f1);
        const ok2 = await extractFirstFrame(conv, f2);
        if (ok1 && ok2 && fs.existsSync(f1) && fs.existsSync(f2)) {
          const cmp = await compareImage(f1, f2);
          entry.frame_psnr = cmp.psnr;
          delete entry.error;
          entry.note = 'Compared first frames (fallback)';
        } else {
          entry.note = 'Frame extraction failed for fallback';
        }
      } catch (e) {
        entry.note = 'Fallback frame compare failed: ' + e.message;
      }
    }
    report.gifs.push(entry);
  }

  fs.writeFileSync(path.resolve('scripts/quality-report.json'), JSON.stringify(report, null, 2));
  console.log('Quality report written to malg/scripts/quality-report.json');
})();