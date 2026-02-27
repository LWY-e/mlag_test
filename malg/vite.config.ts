import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@assets': path.resolve(__dirname, 'src/assets'),
      '@components': path.resolve(__dirname, 'src/components'),
      '@pages': path.resolve(__dirname, 'src/pages'),
      '@css': path.resolve(__dirname, 'src/css'),
    },
  },
  server: {
    proxy: {
      // API 요청들을 백엔드 서버(8001)로 전달
      // API 요청들을 백엔드 서버(8001)로 전달
      // 프록시가 HTML 요청은 가로채지 않도록 설정 (SPA 새로고침 문제 해결)
      '/qna': {
        target: 'http://localhost:8001',
        changeOrigin: true,
        bypass: (req) => {
          if (req.headers.accept && req.headers.accept.includes('text/html')) {
            return req.url; // HTML 요청인 경우 프록시를 타지 않고 Vite가 index.html 반환하게 함
          }
        }
      },
      '/notice': {
        target: 'http://localhost:8001',
        changeOrigin: true,
        bypass: (req) => {
          if (req.headers.accept && req.headers.accept.includes('text/html')) {
            return req.url;
          }
        }
      },
      '/faq': {
        target: 'http://localhost:8001',
        changeOrigin: true,
        bypass: (req) => {
          if (req.headers.accept && req.headers.accept.includes('text/html')) {
            return req.url;
          }
        }
      },
      '/self': {
        target: 'http://localhost:8001',
        changeOrigin: true,
        bypass: (req) => {
          if (req.headers.accept && req.headers.accept.includes('text/html')) {
            return req.url;
          }
        }
      },
      '/contact': {
        target: 'http://localhost:8001',
        changeOrigin: true,
        bypass: (req) => {
          if (req.headers.accept && req.headers.accept.includes('text/html')) {
            return req.url;
          }
        }
      },
    }
  },
  build: {
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 5000,
    outDir: 'dist',
    emptyOutDir: true,
  },
});
