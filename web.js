import express from 'express';
import cors from 'cors';
import pool from './db.js'; // 로컬 파일은 확장자(.js)를 붙이는 것이 권장됩니다.
import path from 'path';

import { fileURLToPath } from 'url'; // url 모듈에서 fileURLToPath 함수 가져오기
import { dirname } from 'path'; // path 모듈에서 dirname 함수 가져오기

import noticeRoutes from './routes/notice.js'; 
import contactRouter from './routes/contact.js'; 
import faqRouter from './routes/faq.js'; 
import selfRouter from './routes/self.js'; 
import qnaRouter from './routes/qna.js';

const __filename = fileURLToPath(import.meta.url); // 현재 파일의 전체 경로
const __dirname = dirname(__filename); // 현재 파일이 속한 디렉토리 경로

const app = express();
const PORT = process.env.PORT || 8001;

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

// 모든 API 라우트 뒤에 이 핸들러를 추가하여 React 앱을 제공
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, './malg/dist/index.html'));
});

// 서버 실행
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});