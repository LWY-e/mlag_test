const express = require('express');
const router = express.Router();
const db = require('../db');
const multer = require('multer');
const path = require('path');

// Multer 설정
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'malg/public/notice/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// 이미지 업로드 라우트
router.post('/upload', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('파일이 업로드되지 않았습니다.');
    }
    res.json({ filePath: `/notice/${req.file.filename}` });
});

// 공지사항 목록 조회
router.get('/list', (req, res) => {
    const query = 'SELECT * FROM malg_notice ORDER BY created_at DESC';
    db.query(query, (err, results) => {
        if (err) {
            console.error('공지사항 조회 실패:', err);
            return res.status(500).send('서버 오류');
        }
        res.json(results);
    });
});

// 공지사항 상세 조회
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM malg_notice WHERE id = ?';
    db.query(query, [id], (err, results) => {
        if (err) {
            console.error('공지사항 상세 조회 실패:', err);
            return res.status(500).send('서버 오류');
        }
        if (results.length === 0) {
            return res.status(404).send('공지사항을 찾을 수 없습니다.');
        }
        res.json(results[0]);
    });
});

// 공지사항 생성
router.post('/create', (req, res) => {
    const { title, content, image_path } = req.body;
    const query = 'INSERT INTO malg_notice (title, content, image_path) VALUES (?, ?, ?)';
    db.query(query, [title, content, image_path], (err, result) => {
        if (err) {
            console.error('공지사항 생성 실패:', err);
            return res.status(500).send('서버 오류');
        }
        res.status(201).send('공지사항이 성공적으로 생성되었습니다.');
    });
});

// 공지사항 수정
router.put('/update/:id', (req, res) => {
    const { id } = req.params;
    const { title, content, image_path } = req.body;
    const query = 'UPDATE malg_notice SET title = ?, content = ?, image_path = ? WHERE id = ?';
    db.query(query, [title, content, image_path, id], (err, result) => {
        if (err) {
            console.error('공지사항 수정 실패:', err);
            return res.status(500).send('서버 오류');
        }
        if (result.affectedRows === 0) {
            return res.status(404).send('공지사항을 찾을 수 없습니다.');
        }
        res.send('공지사항이 성공적으로 수정되었습니다.');
    });
});

// 공지사항 삭제
router.delete('/delete/:id', (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM malg_notice WHERE id = ?';
    db.query(query, [id], (err, result) => {
        if (err) {
            console.error('공지사항 삭제 실패:', err);
            return res.status(500).send('서버 오류');
        }
        if (result.affectedRows === 0) {
            return res.status(404).send('공지사항을 찾을 수 없습니다.');
        }
        res.send('공지사항이 성공적으로 삭제되었습니다.');
    });
});

module.exports = router;