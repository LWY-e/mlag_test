// routes/notice.js
const express = require('express');
const router = express.Router();
const connection = require('../db'); // DB 연결

// POST / (즉, /api/notices 에서 사용됨)
router.post('/create', (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({ error: '제목과 내용을 입력해주세요.' });
    }

    const query = `
        INSERT INTO malg_notice (title, content, created_at)
        VALUES (?, ?, NOW())
    `;

    connection.query(query, [title, content], (err, results) => {
        if (err) {
            console.error('공지사항 등록 오류:', err);
            return res.status(500).json({ error: '서버 오류' });
        }

        res.status(200).json({ message: '공지사항이 등록되었습니다.', insertId: results.insertId });
    });
});

// 공지사항 목록 조회 (GET)
router.get('/list', (req, res) => {
    const query = `
        SELECT id, title, created_at
        FROM malg_notice
        ORDER BY created_at DESC
    `;

    connection.query(query, (err, results) => {
        if (err) {
            console.error('공지사항 조회 오류:', err);
            return res.status(500).json({ error: '서버 오류' });
        }

        res.status(200).json(results);
    });
});

// 공지사항 상세 조회 (GET)
router.get('/:id', (req, res) => {
    const { id } = req.params;

    const query = `
        SELECT id, title, content, created_at
        FROM malg_notice
        WHERE id = ?
    `;

    connection.query(query, [id], (err, results) => {
        if (err) {
            console.error('공지사항 상세 조회 오류:', err);
            return res.status(500).json({ error: '서버 오류' });
        }

        if (results.length === 0) {
            return res.status(404).json({ error: '공지사항을 찾을 수 없습니다.' });
        }

        res.status(200).json(results[0]);
    });
});

router.delete('/delete/:id', (req, res) => {
    const { id } = req.params;

    const query = `DELETE FROM malg_notice WHERE id = ?`;
    connection.query(query, [id], (err, results) => {
        if (err) {
            console.error('공지사항 삭제 오류:', err);
            return res.status(500).json({ error: '서버 오류' });
        }

        res.status(200).json({ message: '공지사항이 삭제되었습니다.' });
    });
});

router.put('/update/:id', (req, res) => {
    const { id } = req.params;
    const { title, content } = req.body;

    const sql = `
    UPDATE malg_notice
    SET title = ?, content = ?
    WHERE id = ?
  `;

    connection.query(sql, [title, content, id], (err, result) => {
        if (err) {
            console.error('공지사항 수정 오류:', err);
            return res.status(500).json({ error: '서버 오류' });
        }

        res.status(200).json({ message: '공지사항이 성공적으로 수정되었습니다.' });
    });
});



module.exports = router;
