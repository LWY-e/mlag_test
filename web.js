const express = require('express');
const cors = require('cors');
const pool = require('./db');
const path = require('path'); // path 모듈 추가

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
app.use(express.static(path.join(__dirname, './malg/malg/dist')));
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