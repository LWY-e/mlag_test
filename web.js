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

// ⚠️ 중요: API 라우트를 정적 파일 서빙보다 먼저 등록해야 함
// 그렇지 않으면 API 요청이 정적 파일로 처리될 수 있음
// 페이지 라우팅 처리 (새로고침 시 백지 방지)
// API 경로와 겹치는 이름(/notice 등)을 가진 페이지 접근 시 HTML을 반환하도록 우선 처리
// 단, 요청 헤더가 HTML을 원하는 경우(브라우저 주소창 입력)에만 적용
app.get(['/notice', '/notice/*', '/faq', '/faq/*', '/contact', '/support', '/product', '/company', '/qna', '/qna/*', '/self', '/self/*'], (req, res, next) => {
    // API 요청(Ajax/Fetch)인 경우 다음 미들웨어(API 라우터)로 넘김
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
        return next();
    }
    // 브라우저 페이지 요청인 경우 index.html 반환
    const indexPath = path.join(__dirname, './malg/dist/index.html');
    if (fs.existsSync(indexPath)) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.sendFile(indexPath);
    } else {
        next();
    }
});

// API 라우트 등록
app.use('/contact', contactRouter);
app.use('/notice', noticeRoutes);
app.use('/faq', faqRouter);
app.use('/self', selfRouter);
app.use('/qna', qnaRouter);

// React 앱의 정적 파일 제공
// cafe24 환경 호환: 절대 경로 사용
const distPath = path.join(__dirname, './malg/dist');
const noticePath = path.join(__dirname, './malg/public/notice');

// dist 폴더 존재 여부 확인 및 로깅
if (!fs.existsSync(distPath)) {
    console.warn(`Warning: dist folder not found at ${distPath}`);
    console.warn('Please run: npm run build');
}

// 정적 파일 서빙: assets 폴더와 기타 정적 파일
// API 경로는 이미 위에서 처리되므로 정적 파일로 처리되지 않음
// cafe24 환경 호환: MIME 타입이 올바르게 설정되도록 함
app.use('/assets', express.static(path.join(distPath, 'assets'), {
    setHeaders: (res, filePath) => {
        // JavaScript 모듈 파일의 Content-Type 설정
        if (filePath.endsWith('.js')) {
            res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
        }
        // CSS 파일의 Content-Type 설정
        if (filePath.endsWith('.css')) {
            res.setHeader('Content-Type', 'text/css; charset=utf-8');
        }
    }
}));
app.use(express.static(distPath, {
    setHeaders: (res, filePath) => {
        // HTML 파일의 Content-Type 설정
        if (filePath.endsWith('.html')) {
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
        }
    }
}));
app.use('/notice', express.static(noticePath));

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

// 모든 API 라우트와 정적 파일 뒤에 이 핸들러를 추가하여 React 앱을 제공
// cafe24 환경 호환: SPA 라우팅을 위한 catch-all 핸들러
// Express는 정적 파일이 존재하면 먼저 서빙하므로, 여기 도달하는 요청은 SPA 라우트임
app.get('*', (req, res) => {
    const indexPath = path.join(__dirname, './malg/dist/index.html');
    if (fs.existsSync(indexPath)) {
        // Content-Type을 명시적으로 설정하여 브라우저가 올바르게 인식하도록 함
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.sendFile(indexPath);
    } else {
        console.error('index.html not found:', indexPath);
        return res.status(503).send('Service Unavailable: build artifacts missing. Please run: npm run build');
    }
});

// 서버 실행
// cafe24 환경 호환: 호스트를 0.0.0.0으로 설정하여 모든 네트워크 인터페이스에서 접근 가능하도록 함
const HOST = process.env.HOST || '0.0.0.0';
app.listen(PORT, HOST, () => {
    console.log(`Server running on ${HOST}:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    // 간단한 시작 시 저장소 상태 체크(비차단)
    (async () => {
        try {
            const indexPath = path.join(__dirname, './malg/dist/index.html');
            if (!fs.existsSync(indexPath)) {
                console.warn('Warning: malg/dist/index.html not found at startup.');
                console.warn('Please run: npm run build');
            } else {
                const stat = await fs.promises.stat(indexPath);
                console.log('dist/index.html size:', stat.size);
            }
        } catch (e) {
            console.warn('Startup storage check failed:', e.message);
        }
    })();
});