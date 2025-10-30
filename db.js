import mysql from 'mysql';
import 'dotenv/config'; // dotenv 설정을 위한 import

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

// 주기적인 Ping 로직 (Keepalive)
const PING_INTERVAL = 3600000; // 1시간 (밀리초)

setInterval(() => {
    pool.getConnection((err, connection) => {
        if (err) {
            console.error('⚠️ DB Pool Get Connection Error on Ping:', err);
            return;
        }
        
        connection.ping((pingErr) => { 
            connection.release(); 
            
            if (pingErr) {
                console.error('❌ DB Connection Ping Failed:', pingErr);
            } else {
                console.log(`✅ DB Connection Ping Successful (${new Date().toLocaleTimeString()}). Connection kept alive.`);
            }
        });
    });
}, PING_INTERVAL);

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

// ES Modules 방식으로 pool 객체 내보내기
export default pool;