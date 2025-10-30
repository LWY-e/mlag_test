const mysql = require('mysql');
require('dotenv').config();

// 연결 풀 생성
const pool = mysql.createPool({
    host: "nodejs-014.cafe24.com",
    user: "ecopeace07",
    password: "ecopeace7",
    database: "ecopeace07",
    port: "3306",
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit: 0,
    connectTimeout: 10000,
    acquireTimeout: 10000,
    timeout: 10000,
    dateStrings: true
});

// 💡 [핵심 추가] 주기적인 Ping 로직 (Keepalive)
// MySQL 서버의 기본 연결 타임아웃(wait_timeout)이 보통 8시간이므로, 
// 1시간 간격으로 ping을 보내는 것이 안전하고 일반적입니다. (3600000ms)
const PING_INTERVAL = 3600000; // 1시간 (밀리초)

setInterval(() => {
    pool.getConnection((err, connection) => {
        if (err) {
            console.error('⚠️ DB Pool Get Connection Error on Ping:', err);
            return;
        }

        // connection.ping()을 사용하여 연결 상태를 확인하고 유지 (Keepalive)
        connection.ping((pingErr) => { 
            connection.release(); // **사용 후 즉시 연결 반환**
            
            if (pingErr) {
                console.error('❌ DB Connection Ping Failed:', pingErr);
                // 여기에 치명적인 에러 처리 (예: 서버 재시작) 로직을 추가할 수 있습니다.
            } else {
                console.log(`✅ DB Connection Ping Successful (${new Date().toLocaleTimeString()}). Connection kept alive.`);
            }
        });
    });
}, PING_INTERVAL);
// 💡 

// --- 기존 코드 ---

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