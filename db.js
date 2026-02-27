const mysql = require('mysql');
require('dotenv').config();

// 연결 풀 생성
const pool = mysql.createPool({
    host: process.env.DB_HOST || "nodejs-014.cafe24.com",
    user: process.env.DB_USER || "ecopeace07",
    password: process.env.DB_PASSWORD || "ecopeace7",
    database: process.env.DB_NAME || "ecopeace07",
    port: process.env.DB_PORT || "3306",
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit: 0,
    connectTimeout: 10000,
    acquireTimeout: 10000,
    timeout: 10000,
    dateStrings: true
});

// 연결 풀 이벤트 핸들러
pool.on('connection', (connection) => {
    console.log('새로운 DB 연결 생성됨');
    
    connection.on('error', (err) => {
        console.error('DB 연결 에러:', err);
        if (err.code === 'PROTOCOL_CONNECTION_LOST' || 
            err.code === 'ECONNRESET' || 
            err.code === 'PROTOCOL_ENQUEUE_AFTER_FATAL_ERROR') {
            console.log('DB 연결 재시도 중...');
        }
    });
});

pool.on('acquire', (connection) => {
    console.log('DB 연결 획득됨');
});

pool.on('release', (connection) => {
    console.log('DB 연결 반환됨');
});

// 연결 테스트
pool.getConnection((err, connection) => {
    if (err) {
        console.error('MySQL 연결 실패:', err);
        return;
    }
    console.log('MySQL 연결 성공!');
    connection.release();
});

module.exports = pool;
