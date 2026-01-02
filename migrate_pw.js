const pool = require('./db');

const sql = "ALTER TABLE malg_qna ADD COLUMN password VARCHAR(4) NOT NULL DEFAULT '0000'";

pool.query(sql, (err, results) => {
    if (err) {
        console.error('컬럼 추가 실패:', err);
        process.exit(1);
    }
    console.log('password 컬럼이 성공적으로 추가되었습니다.');
    process.exit(0);
});
