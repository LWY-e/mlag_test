const pool = require('./db');

const sqls = [
    "ALTER TABLE malg_qna MODIFY COLUMN answer_at TIMESTAMP NULL DEFAULT NULL",
    "ALTER TABLE malg_qna MODIFY COLUMN answer TEXT NULL DEFAULT NULL"
];

async function run() {
    for (const sql of sqls) {
        try {
            await new Promise((resolve, reject) => {
                pool.query(sql, (err, results) => {
                    if (err) reject(err);
                    else resolve(results);
                });
            });
            console.log(`성공: ${sql}`);
        } catch (err) {
            console.error(`실패: ${sql}`, err);
        }
    }
    process.exit(0);
}

run();
