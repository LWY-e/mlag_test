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
 
    connection.query(sql, (err, results) => {
        if (err) {
            console.error('faq 조회 오류:', err);
            return res.status(500).json({ error: 'FAQ 목록을 불러오는 데 실패했습니다.' });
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
