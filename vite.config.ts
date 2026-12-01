import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages(https://jihye978911.github.io/chat-web/)는 /chat-web/ 아래에서 서비스되므로
// 빌드할 때만 base를 바꾼다. 로컬 개발 서버는 기존처럼 루트(/)에서 동작.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/chat-web/' : '/',
  plugins: [react()],
  server: { port: 5173 },
}));
