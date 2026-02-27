#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

function human(n){ if(n>=1024*1024) return (n/1024/1024).toFixed(2)+' MB'; if(n>=1024) return (n/1024).toFixed(2)+' KB'; return n+' B'; }

(async ()=>{
  const optReportPath = path.resolve('scripts/optimize-report.json');
  const qualityPath = path.resolve('scripts/quality-report.json');
  if (!fs.existsSync(optReportPath) || !fs.existsSync(qualityPath)) {
    console.error('Missing reports. Run optimize and verify scripts first.'); process.exit(1);
  }
  const opt = JSON.parse(fs.readFileSync(optReportPath));
  const q = JSON.parse(fs.readFileSync(qualityPath));
  const qmap = {};
  for (const it of q.images) qmap[it.src.replace(/\\/g,'/')] = it;

  const replacements = [];
  for (const it of opt.report) {
    if (!it.src.startsWith('src\\')) continue;
    const srcRel = it.src.replace(/\\/g,'/');
    const ext = path.extname(srcRel).toLowerCase();
    if (!(ext === '.jpg' || ext === '.jpeg')) continue; // only jpg/jpeg replacements for safety
    const qit = qmap[srcRel];
    if (!qit) continue;
    // prefer opt (opt.jpg) PSNR if present
    if (it.optimized && qit.opt && qit.opt.psnr && qit.opt.psnr >= 40) {
      const orig = path.resolve(it.src);
      const optimized = path.resolve(it.optimized);
      if (!fs.existsSync(optimized)) { console.warn('Optimized file missing:', optimized); continue; }
      const backupsDir = path.resolve('public','originals');
      await fs.promises.mkdir(backupsDir, { recursive: true });
      const backupDest = path.join(backupsDir, path.basename(orig));
      if (!fs.existsSync(backupDest)) await fs.promises.copyFile(orig, backupDest);
      const before = fs.statSync(orig).size;
      await fs.promises.copyFile(optimized, orig);
      const after = fs.statSync(orig).size;
      // also replace dist variant if present in opt.report entry (matching dist src entry was present)
      let distReplaced = null;
      if (it.src.startsWith('dist\\') || it.src.startsWith('dist/')) {
        // nothing
      } else {
        // try to find matching dist file
        // look for a file in "dist/assets" with same basename
        const bn = path.basename(it.src);
        const distDir = path.resolve('dist','assets');
        try {
          const list = await fs.promises.readdir(distDir);
          const match = list.find(x=>x.includes(path.basename(it.src, ext)) && (x.endsWith('.jpg')||x.endsWith('.jpeg')));
          if (match) {
            const distPath = path.join(distDir, match);
            if (!fs.existsSync(path.join(backupsDir, path.basename(distPath)))) await fs.promises.copyFile(distPath, path.join(backupsDir, path.basename(distPath)));
            await fs.promises.copyFile(optimized, distPath);
            distReplaced = path.relative(process.cwd(), distPath);
          }
        } catch (e) { /* ignore */ }
      }
      replacements.push({ src: srcRel, origSize: before, newSize: after, optimized: path.relative(process.cwd(), optimized), distReplaced });
      console.log(`Replaced ${srcRel}: ${human(before)} -> ${human(after)}`);
    }
  }

  const out = { date: new Date().toISOString(), replacements };
  await fs.promises.writeFile(path.resolve('scripts','apply-report.json'), JSON.stringify(out,null,2));
  console.log('Apply report written to malg/scripts/apply-report.json');
})();