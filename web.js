const express = require('express');
const cors = require('cors');
const pool = require('./db');
const path = require('path'); // path 모듈 추가
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 8001;

const noticeRoutes = require('./routes/notice');
const contactRouter = require('./routes/contact');
const faqRouter = require('./routes/faq');
const selfRouter = require('./routes/self');
const qnaRouter = require('./routes/qna');

// 미들웨어
app.use(cors());
app.use(express.json());

// React 앱의 정적 파일 제공
app.use(express.static(path.join(__dirname, './malg/dist')));
app.use('/notice', express.static(path.join(__dirname, './malg/public/notice')));

// DB 객체를 요청에 추가
app.use((req, res, next) => {
    req.db = pool;
    next();
});

// 에러 핸들링 미들웨어
app.use((err, req, res, next) => {
    console.error('서버 에러:', err);
    if (!res.headersSent) {
        res.status(500).json({ error: '서버 오류가 발생했습니다.' });
    }
});

// 라우터 등록
app.use('/contact', contactRouter);
app.use('/notice', noticeRoutes);
app.use('/faq', faqRouter);
app.use('/self', selfRouter);
app.use('/qna', qnaRouter);

// Health endpoint
app.get('/__health', async (req, res) => {
    try {
        const node = process.version;
        const uptime = process.uptime();
        const distDir = path.join(__dirname, './malg/dist');
        const indexPath = path.join(distDir, 'index.html');
        const distExists = fs.existsSync(distDir) && fs.existsSync(indexPath);
        let indexSize = 0;
        if (distExists) {
            try {
                indexSize = (await fs.promises.stat(indexPath)).size;
            } catch (e) { /* ignore */ }
        }
        res.json({ status: 'ok', node, uptime, distExists, indexSize });
    } catch (err) {
        res.status(500).json({ status: 'error', error: err.message });
    }
});

// Utility: list files recursively
async function listFilesRecursively(dir) {
    const results = [];
    async function walk(current) {
        let entries;
        try {
            entries = await fs.promises.readdir(current, { withFileTypes: true });
        } catch (e) { return; }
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

// Storage report: top N largest files and size aggregation by extension
app.get('/__storage-report', async (req, res) => {
    try {
        const topN = Math.max(1, Math.min(100, parseInt(req.query.top) || 20));
        const dirs = [
            path.join(__dirname, 'malg', 'public'),
            path.join(__dirname, 'malg', 'dist', 'assets'),
            path.join(__dirname, 'malg', 'public', 'notice')
        ];
        const allFiles = [];
        for (const d of dirs) {
            const files = await listFilesRecursively(d);
            files.forEach(f => allFiles.push(f));
        }
        allFiles.sort((a, b) => b.size - a.size);
        const top = allFiles.slice(0, topN).map(f => ({ path: path.relative(__dirname, f.path), size: f.size }));
        const byExt = {};
        allFiles.forEach(f => {
            const ext = path.extname(f.path).toLowerCase() || 'noext';
            byExt[ext] = (byExt[ext] || 0) + f.size;
        });
        res.json({ topN: top.length, top, byExt });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 모든 API 라우트 뒤에 이 핸들러를 추가하여 React 앱을 제공 (안정성 체크 포함)
app.get('*', (req, res) => {
    const indexPath = path.join(__dirname, './malg/dist/index.html');
    if (fs.existsSync(indexPath)) {
        return res.sendFile(indexPath);
    } else {
        console.error('index.html not found:', indexPath);
        return res.status(503).send('Service Unavailable: build artifacts missing.');
    }
});

// 서버 실행
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    // 간단한 시작 시 저장소 상태 체크(비차단)
    (async () => {
        try {
            const indexPath = path.join(__dirname, './malg/dist/index.html');
            if (!fs.existsSync(indexPath)) {
                console.warn('Warning: malg/dist/index.html not found at startup.');
            } else {
                const stat = await fs.promises.stat(indexPath);
                console.log('dist/index.html size:', stat.size);
            }
        } catch (e) {
            console.warn('Startup storage check failed:', e.message);
        }
    })();
});