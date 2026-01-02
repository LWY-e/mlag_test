// routes/qna.js
const express = require('express');
const router = express.Router();
const connection = require('../db'); // DB 연결 (db.js에서 exports한 pool을 사용)

// POST /qna/create
router.post('/create', (req, res) => {
    const { title, author, content, password } = req.body;

    if (!title || !content || !author || !password) {
        return res.status(400).json({ error: '제목, 작성자, 비밀번호, 내용을 모두 입력해주세요.' });
    }

    const query = `
        INSERT INTO malg_qna (title, content, author, password, created_at)
        VALUES (?, ?, ?, ?, NOW())
    `;

    connection.query(query, [title, content, author, password], (err, results) => {
        if (err) {
            console.error('QNA 등록 오류 상세:', err);
            return res.status(500).json({ error: '데이터베이스 저장 실패', details: err.message });
        }

        res.status(200).json({
            message: 'QNA가 등록되었습니다.',
            insertId: results.insertId
        });
    });
});

// QNA 목록 조회 (GET) /qna/list
router.get('/list', (req, res) => {
    const query = `
        SELECT id, title, content, author, created_at, answer, answer_at
        FROM malg_qna
        ORDER BY created_at DESC
    `;

    connection.query(query, (err, results) => {
        if (err) {
            console.error('QNA 목록 조회 오류:', err);
            return res.status(500).json({ error: '서버 오류' });
        }

        res.status(200).json(results);
    });
});

// QNA 상세 조회 (GET) /qna/:id
router.get('/:id', (req, res) => {
    const { id } = req.params;

    const query = `
        SELECT id, title, content, author, created_at, answer, answer_at
        FROM malg_qna
        WHERE id = ?
    `;

    connection.query(query, [id], (err, results) => {
        if (err) {
            console.error('QNA 상세 조회 오류:', err);
            return res.status(500).json({ error: '서버 오류' });
        }

        if (results.length === 0) {
            return res.status(404).json({ error: '해당 글을 찾을 수 없습니다.' });
        }

        res.status(200).json(results[0]);
    });
});

// QNA 삭제 (DELETE) /qna/delete/:id
router.post('/delete/:id', (req, res) => {
    const { id } = req.params;
    const { password } = req.body;

    // 먼저 비밀번호 일치 여부 확인
    const checkQuery = `SELECT password FROM malg_qna WHERE id = ?`;
    connection.query(checkQuery, [id], (err, results) => {
        if (err || results.length === 0) {
            return res.status(500).json({ error: '문의글을 찾을 수 없습니다.' });
        }

        if (results[0].password !== password) {
            return res.status(401).json({ error: '비밀번호가 일치하지 않습니다.' });
        }

        // 비밀번호가 일치하면 삭제 진행
        const deleteQuery = `DELETE FROM malg_qna WHERE id = ?`;
        connection.query(deleteQuery, [id], (err, results) => {
            if (err) {
                console.error('QNA 삭제 오류:', err);
                return res.status(500).json({ error: '서버 오류' });
            }
            res.status(200).json({ message: 'QNA가 삭제되었습니다.' });
        });
    });
});

// QNA 답변 업데이트 (PUT) /qna/update/:id
router.put('/update/:id', (req, res) => {
    const { id } = req.params;
    const { answer } = req.body;

    const query = `
        UPDATE malg_qna 
        SET answer = ?, answer_at = NOW() 
        WHERE id = ?
    `;

    connection.query(query, [answer, id], (err, results) => {
        if (err) {
            console.error('QNA 답변 등록 오류:', err);
            return res.status(500).json({ error: '서버 오류' });
        }

        res.status(200).json({ message: '답변이 등록되었습니다.' });
    });
});

module.exports = router;
