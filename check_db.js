const pool = require('./db');
const fs = require('fs');
pool.query("DESCRIBE malg_qna", (err, results) => {
    if (err) {
        console.error(err);
        process.exit(1);
    }
    fs.writeFileSync('db_structure_fixed.json', JSON.stringify(results, null, 2), 'utf8');
    process.exit(0);
});
