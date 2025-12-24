import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path'; // ✅ 추가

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
  build: {
    assetsInlineLimit: 0, // 이미지 인라이닝 방지 (용량이 크기 때문)
    chunkSizeWarningLimit: 2000,
  },
});
