const express = require('express');
const router = express.Router();
const connection = require('../db');

router.post('/create', (req, res) => {
    const { question, answer, category } = req.body;

    if (!question || !answer || !category) {
        return res.status(400).json({ error: '질문, 답변, 카테고리를 입력해주세요.' });
    }

    const query = `
        INSERT INTO malg_faq (question, answer, category)
        VALUES (?, ?, ?)
    `;

    connection.query(query, [question, answer, category], (err, results) => {
        if (err) {
            console.error('FAQ 등록 오류:', err);
            return res.status(500).json({ error: '서버 오류' });
        }

        res.status(200).json({ message: 'FAQ가 등록되었습니다.', insertId: results.insertId });
    });
});

router.get('/list', (req, res) => {
    const sql = 'SELECT * FROM malg_faq ORDER BY id DESC';

    req.db.query(sql, (err, results) => {
        if (err) {
            console.error('faq 조회 오류:', err);

            // 연결 오류인 경우 재연결 시도
            if (err.code === 'ECONNRESET' || err.code === 'PROTOCOL_ENQUEUE_AFTER_FATAL_ERROR') {
                req.db.connect((connectErr) => {
                    if (connectErr) {
                        console.error('DB 재연결 실패:', connectErr);
                        return res.status(500).send('데이터베이스 연결 오류');
                    }
                    // 재연결 성공 시 쿼리 재시도
                    req.db.query(sql, (retryErr, retryResults) => {
                        if (retryErr) {
                            console.error('재시도 실패:', retryErr);
                            return res.status(500).send('데이터 조회 실패');
                        }
                        res.json(retryResults);
                    });
                });
                return;
            }

            return res.status(500).send('데이터 조회 실패');
        }
        res.json(results);
    });
});

router.delete('/delete/:id', (req, res) => {
    const { id } = req.params;

    const query = `DELETE FROM malg_faq WHERE id = ?`;
    connection.query(query, [id], (err, results) => {
        if (err) {
            console.error('FAQ 삭제 오류:', err);
            return res.status(500).json({ error: '서버 오류' });
        }

        res.status(200).json({ message: 'FAQ가 삭제되었습니다.' });
    });
});

router.put('/update/:id', (req, res) => {
    const { id } = req.params;
    const { question, answer } = req.body;

    const sql = `
    UPDATE malg_faq
    SET question = ?, answer = ?
    WHERE id = ?
  `;

    connection.query(sql, [question, answer, id], (err, result) => {
        if (err) {
            console.error('공지사항 수정 오류:', err);
            return res.status(500).json({ error: '서버 오류' });
        }

        res.status(200).json({ message: '공지사항이 성공적으로 수정되었습니다.' });
    });
});

module.exports = router;
