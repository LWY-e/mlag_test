# Cafe24 빈 페이지 문제 해결

## 🔧 수정 완료된 사항

### 1. 라우트 순서 수정 (가장 중요!)
**문제**: 정적 파일 서빙이 API 라우트보다 먼저 등록되어 있어서 API 요청이 정적 파일로 처리될 수 있었음

**해결**: 
- API 라우트를 정적 파일 서빙보다 **먼저** 등록
- 순서: 미들웨어 → API 라우트 → 정적 파일 서빙 → SPA catch-all 핸들러

### 2. Content-Type 헤더 명시적 설정
**문제**: 브라우저가 JavaScript/CSS 파일을 올바르게 인식하지 못할 수 있음

**해결**:
- JavaScript 파일: `application/javascript; charset=utf-8`
- CSS 파일: `text/css; charset=utf-8`
- HTML 파일: `text/html; charset=utf-8`

### 3. 정적 파일 서빙 경로 개선
- `/assets` 경로를 명시적으로 서빙하도록 설정
- MIME 타입이 올바르게 설정되도록 함

## 📋 수정된 파일 구조

```javascript
// 1. 미들웨어
app.use(cors());
app.use(express.json());

// 2. DB 설정
app.use((req, res, next) => { req.db = pool; next(); });

// 3. API 라우트 (정적 파일보다 먼저!)
app.use('/contact', contactRouter);
app.use('/notice', noticeRoutes);
app.use('/faq', faqRouter);
app.use('/self', selfRouter);
app.use('/qna', qnaRouter);

// 4. 정적 파일 서빙
app.use('/assets', express.static(...));
app.use(express.static(distPath));

// 5. SPA catch-all 핸들러 (마지막)
app.get('*', (req, res) => { ... });
```

## 🔍 빈 페이지가 나오는 다른 가능한 원인

### 1. 빌드 아티팩트 없음
**확인 방법**:
```bash
ls -la malg/dist/
# index.html과 assets 폴더가 있어야 함
```

**해결**:
```bash
npm run build
```

### 2. JavaScript 파일 로드 실패
**확인 방법**: 브라우저 개발자 도구 → Network 탭에서 확인
- `/assets/index-C-aCzxTQ.js` 파일이 404인지 확인
- Content-Type이 올바른지 확인

### 3. CORS 문제
**확인 방법**: 브라우저 콘솔에서 CORS 에러 확인

**해결**: `app.use(cors())`가 이미 설정되어 있음

### 4. React 앱 마운트 실패
**확인 방법**: 브라우저 콘솔에서 JavaScript 에러 확인

**가능한 원인**:
- API 호출 실패
- 환경변수 문제
- 빌드 시점의 오류

## 🚀 배포 후 확인 사항

### 1. 서버 로그 확인
cafe24 관리자 페이지에서 다음 로그 확인:
```
Server running on 0.0.0.0:PORT
dist/index.html size: [크기]
```

### 2. Health Check
브라우저에서 접속:
```
https://your-domain.com/__health
```

응답 예시:
```json
{
  "status": "ok",
  "node": "v18.x.x",
  "uptime": 12345,
  "distExists": true,
  "indexSize": 12345
}
```

### 3. 브라우저 개발자 도구 확인
1. **Network 탭**:
   - `index.html` 로드 확인
   - `/assets/index-C-aCzxTQ.js` 로드 확인
   - `/assets/index-Bh_vhPqO.css` 로드 확인
   - 모든 파일이 200 OK인지 확인

2. **Console 탭**:
   - JavaScript 에러 확인
   - React 에러 확인

3. **Elements 탭**:
   - `<div id="root">` 요소가 있는지 확인
   - 내용이 렌더링되었는지 확인

## 🐛 추가 디버깅

### 문제가 계속되면 확인할 사항:

1. **빌드 확인**:
   ```bash
   cd malg
   npm run build
   ls -la dist/
   ```

2. **파일 권한 확인** (cafe24 SSH 접속 시):
   ```bash
   ls -la malg/dist/
   ls -la malg/dist/assets/
   ```

3. **서버 재시작**:
   - cafe24 관리자 페이지에서 앱 중지 후 재시작

4. **환경변수 확인**:
   - cafe24 관리자 페이지에서 환경변수가 올바르게 설정되었는지 확인

## ✅ 예상 결과

수정 후 정상 작동 시:
- ✅ 루트 경로(`/`)에서 React 앱이 정상적으로 로드됨
- ✅ `/assets/index-C-aCzxTQ.js` 파일이 정상적으로 로드됨
- ✅ `/assets/index-Bh_vhPqO.css` 파일이 정상적으로 로드됨
- ✅ API 호출이 정상적으로 작동함 (`/qna/list`, `/notice/list` 등)
- ✅ SPA 라우팅이 정상적으로 작동함 (`/product`, `/company` 등)

## 📞 문제가 계속되면

다음 정보를 확인하세요:
1. 브라우저 개발자 도구의 Network 탭 스크린샷
2. 브라우저 콘솔의 에러 메시지
3. cafe24 서버 로그 전체 내용
4. `/__health` 엔드포인트 응답 내용


