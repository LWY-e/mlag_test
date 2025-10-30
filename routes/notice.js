import express from 'express';
const router = express.Router();
import pool from '../db.js';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 업로드 디렉토리 생성
const uploadDir = path.join(__dirname, '..', 'malg', 'public', 'notice');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer 설정
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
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
    pool.query(query, (err, results) => {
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
    pool.query(query, [id], (err, results) => {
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
    pool.query(query, [title, content, image_path], (err, result) => {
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
    const { title, content, image_path } = req.body; // This is the new path, or the old one if unchanged

    // 1. 기존 이미지 경로 조회
    const getImagePathQuery = 'SELECT image_path FROM malg_notice WHERE id = ?';
    pool.query(getImagePathQuery, [id], (err, results) => {
        if (err) {
            console.error('기존 이미지 경로 조회 실패:', err);
            return res.status(500).send('서버 오류');
        }

        if (results.length === 0) {
            return res.status(404).send('공지사항을 찾을 수 없습니다.');
        }

        const old_image_path = results[0].image_path;

        // 2. 새 이미지 경로와 다르고, 기존 이미지가 있는 경우 기존 이미지 파일 삭제
        if (old_image_path && old_image_path !== image_path) {
            const absoluteImagePath = path.join(__dirname, '..', 'malg', 'public', old_image_path);
            if (fs.existsSync(absoluteImagePath)) {
                try {
                    fs.unlinkSync(absoluteImagePath);
                } catch (error) {
                    console.error('기존 이미지 파일 삭제 실패:', error);
                    // 오류가 발생해도 DB 업데이트는 계속 진행
                }
            }
        }

        // 3. DB 업데이트
        const updateQuery = `
            UPDATE malg_notice
            SET title = ?, content = ?, image_path = ?
            WHERE id = ?
        `;
        pool.query(updateQuery, [title, content, image_path, id], (err, result) => {
            if (err) {
                console.error('공지사항 수정 오류:', err);
                return res.status(500).json({ error: '서버 오류' });
            }
            res.status(200).json({ message: '공지사항이 성공적으로 수정되었습니다.' });
        });
    });
});


// 공지사항 삭제
router.delete('/delete/:id', (req, res) => {
    const { id } = req.params;

    // 먼저 이미지 경로를 가져옵니다.
    const getImagePathQuery = 'SELECT image_path FROM malg_notice WHERE id = ?';
    pool.query(getImagePathQuery, [id], (err, results) => {
        if (err) {
            console.error('이미지 경로 조회 실패:', err);
            return res.status(500).send('서버 오류');
        }

        if (results.length > 0 && results[0].image_path) {
            const imagePath = results[0].image_path;
            const absoluteImagePath = path.join(__dirname, '..', 'malg', 'public', imagePath);

            // 이미지 파일 삭제
            if (fs.existsSync(absoluteImagePath)) {
                try {
                    fs.unlinkSync(absoluteImagePath);
                } catch (error) {
                    console.error('이미지 파일 삭제 실패:', error);
                    // 여기서 오류를 반환할 수도 있지만, 일단 공지사항 삭제는 계속 진행합니다.
                }
            }
        }

        // 공지사항 삭제
        const deleteQuery = 'DELETE FROM malg_notice WHERE id = ?';
        pool.query(deleteQuery, [id], (err, result) => {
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
});

export default router;