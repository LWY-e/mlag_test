const express = require('express');
const router = express.Router();
const connection = require('../db');

router.post('/create', (req, res) => {
    const { title, content, category } = req.body;

    if (!title || !content || !category) {
        return res.status(400).json({ error: '제목, 내용, 카테고리를 입력해주세요.' });
    }

    const query = `
        INSERT INTO malg_self (title, content, category)
        VALUES (?, ?, ?)
    `;

    connection.query(query, [title, content, category], (err, results) => {
        if (err) {
            console.error('관리팁 등록 오류:', err);
            return res.status(500).json({ error: '서버 오류' });
        }

        res.status(200).json({ message: '관리팁이 등록되었습니다.', insertId: results.insertId });
    });
});

router.get('/list', (req, res) => {
    const query = `
        SELECT id, title, content, category
        FROM malg_self
    `;

    connection.query(query, (err, results) => {
        if (err) {
            console.error('관리팁 조회 오류:', err);
            return res.status(500).json({ error: '서버 오류' });
        }

        res.status(200).json(results);
    });
});

router.delete('/delete/:id', (req, res) => {
    const { id } = req.params;

    const query = `DELETE FROM malg_self WHERE id = ?`;
    connection.query(query, [id], (err, results) => {
        if (err) {
            console.error('관리팁 삭제 오류:', err);
            return res.status(500).json({ error: '서버 오류' });
        }

        res.status(200).json({ message: '관리팁이 삭제되었습니다.' });
    });
});

router.get('/:id', (req, res) => {
    const { id } = req.params;

    const query = `
        SELECT id, title, content, category
        FROM malg_self
        WHERE id = ?
    `;

    connection.query(query, [id], (err, results) => {
        if (err) {
            console.error('사용팁 상세 조회 오류:', err);
            return res.status(500).json({ error: '서버 오류' });
        }

        if (results.length === 0) {
            return res.status(404).json({ error: '사용팁을 찾을 수 없습니다.' });
        }

        res.status(200).json(results[0]);
    });
});

router.put('/update/:id', (req, res) => {
    const { id } = req.params;
    const { title, content } = req.body;

    const sql = `
    UPDATE malg_self
    SET title = ?, content = ?
    WHERE id = ?
  `;

    connection.query(sql, [title, content, id], (err, result) => {
        if (err) {
            console.error('사용팁 수정 오류:', err);
            return res.status(500).json({ error: '서버 오류' });
        }

        res.status(200).json({ message: '사용팁이 성공적으로 수정되었습니다.' });
    });
});


module.exports = router;
