// 📦 db.js
import mysql from 'mysql';
import 'dotenv/config'; // .env 사용 시 환경변수 불러오기

// ✅ MySQL Pool 생성 함수
function createPool() {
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

    console.log('✅ New MySQL connection pool created');

    // 🩵 풀 내부 연결 이벤트
    pool.on('connection', (connection) => {
        console.log('🔗 DB connection established');

        connection.on('error', (err) => {
            console.error('⚠️ DB connection error:', err.code);
        });

        connection.on('end', () => {
            console.warn('⚠️ DB connection ended by server');
        });
    });

    return pool;
}

// 🔁 현재 풀 객체
let pool = createPool();

// 🧠 풀 재생성 로직
function refreshPool() {
    console.log('♻️ Reinitializing MySQL connection pool...');

    try {
        pool.end((err) => {
            if (err) console.error('❌ Error closing old pool:', err);
            pool = createPool(); // 새 풀 재생성
        });
    } catch (e) {
        console.error('Pool refresh error:', e);
        pool = createPool();
    }
}

// 🚨 풀 레벨 에러 감지 → 자동 재생성
pool.on('error', (err) => {
    console.error('🔥 MySQL Pool Error:', err);
    if (['PROTOCOL_CONNECTION_LOST', 'ECONNRESET', 'PROTOCOL_ENQUEUE_AFTER_FATAL_ERROR'].includes(err.code)) {
        refreshPool();
    }
});

// 🩺 주기적인 Ping (Keepalive)
const PING_INTERVAL = 10000; // 10초 간격 (Cafe24 idle timeout 대비)
setInterval(() => {
    pool.getConnection((err, connection) => {
        if (err) {
            console.error('⚠️ Ping: failed to get connection →', err.code);
            return;
        }

        connection.ping((pingErr) => {
            connection.release();

            if (pingErr) {
                console.error('❌ Ping failed:', pingErr.code);
            } else {
                console.log(`✅ Ping success (${new Date().toLocaleTimeString()})`);
            }
        });
    });
}, PING_INTERVAL);

// 🧪 초기 연결 테스트
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ MySQL initial connection failed:', err);
    } else {
        console.log('🎉 MySQL initial connection success!');
        connection.release();
    }
});

// 🌐 ES Module export
export default pool;
