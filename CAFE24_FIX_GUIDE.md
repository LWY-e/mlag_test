# Cafe24 배포 오류 해결 가이드

## 🔧 수정 완료된 사항

### 1. 서버 Listen 설정 개선
- **문제**: cafe24 환경에서 서버가 제대로 바인딩되지 않을 수 있음
- **해결**: `app.listen(PORT, HOST)` 형태로 변경하여 호스트를 명시적으로 설정
- **변경 내용**: `0.0.0.0`으로 모든 네트워크 인터페이스에서 접근 가능하도록 설정

### 2. 정적 파일 경로 확인 로직 추가
- **문제**: 빌드 아티팩트가 없을 때 명확한 오류 메시지 부족
- **해결**: 시작 시 `dist` 폴더 존재 여부 확인 및 경고 메시지 출력

### 3. package.json 수정
- **main 필드**: `server/web.js` → `web.js`로 수정
- **prestart 스크립트**: 서버 시작 전 빌드 아티팩트 확인 추가

## ⚠️ Cafe24 배포 시 확인 사항

### 1. 환경변수 설정 (필수)
cafe24 관리자 페이지에서 환경변수 설정:
```
PORT=3000  (또는 cafe24에서 제공하는 포트)
HOST=0.0.0.0
NODE_ENV=production
DB_HOST=nodejs-014.cafe24.com
DB_USER=ecopeace07
DB_PASSWORD=ecopeace7
DB_NAME=ecopeace07
DB_PORT=3306
```

### 2. 빌드 프로세스
cafe24에서 배포 시 다음 순서로 실행:

```bash
# 1. 의존성 설치
npm install

# 2. 프론트엔드 빌드 (자동으로 실행되지만 수동 실행 권장)
npm run build

# 3. 서버 시작
npm start
```

또는 cafe24의 자동 배포를 사용하는 경우:
- `postinstall` 스크립트가 자동으로 빌드를 실행합니다
- 만약 빌드가 실패하면 수동으로 `npm run build` 실행 필요

### 3. 포트 설정
- cafe24는 보통 환경변수 `PORT`로 포트를 제공합니다
- 기본값은 8001이지만, cafe24에서 제공하는 포트를 사용해야 합니다
- 일반적으로 3000번 포트를 사용합니다

### 4. 파일 구조 확인
배포 후 다음 경로들이 올바른지 확인:
```
프로젝트 루트/
├── web.js              (서버 시작 파일)
├── package.json        (main: "web.js")
├── db.js              (데이터베이스 설정)
├── routes/            (API 라우트)
└── malg/
    ├── dist/          (빌드된 프론트엔드 - 빌드 후 생성됨)
    └── src/           (소스 코드)
```

## 🐛 일반적인 오류 및 해결 방법

### 오류 1: "Cannot find module 'web.js'"
**원인**: `package.json`의 `main` 필드가 잘못됨
**해결**: `package.json`에서 `"main": "web.js"` 확인

### 오류 2: "dist folder not found"
**원인**: 빌드가 실행되지 않음
**해결**: 
```bash
cd malg
npm ci --legacy-peer-deps
npm run build
```

### 오류 3: "Port already in use"
**원인**: 포트 충돌
**해결**: cafe24에서 제공하는 포트를 환경변수로 설정

### 오류 4: "Database connection failed"
**원인**: 데이터베이스 자격증명 오류
**해결**: `.env` 파일 또는 환경변수에 올바른 DB 정보 설정

### 오류 5: "404 Not Found" (API 호출 시)
**원인**: API 라우트가 제대로 등록되지 않음
**해결**: `web.js`에서 라우터 등록 순서 확인 (API 라우트가 SPA catch-all 핸들러보다 먼저 등록되어야 함)

## 📋 배포 체크리스트

- [ ] `.env` 파일이 `.gitignore`에 포함되어 있는지 확인
- [ ] cafe24 관리자 페이지에서 환경변수 설정 완료
- [ ] `npm install` 실행 완료
- [ ] `npm run build` 실행 완료 (또는 `postinstall`이 자동 실행)
- [ ] `malg/dist/index.html` 파일 존재 확인
- [ ] `npm start` 실행 후 로그 확인
- [ ] `/__health` 엔드포인트로 서버 상태 확인
- [ ] 브라우저에서 사이트 접속 테스트
- [ ] API 호출 테스트 (`/qna/list`, `/notice/list` 등)

## 🔍 디버깅 팁

### 1. 로그 확인
cafe24 관리자 페이지에서 애플리케이션 로그 확인:
- 서버 시작 메시지: `Server running on 0.0.0.0:PORT`
- 빌드 아티팩트 확인 메시지: `dist/index.html size: ...`

### 2. Health Check 엔드포인트
브라우저에서 `https://your-domain.com/__health` 접속하여 확인:
```json
{
  "status": "ok",
  "node": "v18.x.x",
  "uptime": 12345,
  "distExists": true,
  "indexSize": 12345
}
```

### 3. 빌드 확인
SSH로 접속하여 확인:
```bash
ls -la malg/dist/
# index.html과 assets 폴더가 있어야 함
```

## 📞 추가 지원

문제가 계속되면 다음 정보를 확인하세요:
1. cafe24 Node.js 앱 로그 전체 내용
2. `npm start` 실행 시 출력되는 메시지
3. 브라우저 개발자 도구의 네트워크 탭 오류 메시지
4. `/__health` 엔드포인트 응답 내용



