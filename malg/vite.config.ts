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
      '/qna': 'http://localhost:8001',
      '/notice': 'http://localhost:8001',
      '/faq': 'http://localhost:8001',
      '/self': 'http://localhost:8001',
      '/contact': 'http://localhost:8001',
    }
  },
  build: {
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 2000,
  },
});
