import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Assumes the Firebase project ID is 'hindi-animex' and region is 'us-central1'
// The user should update this if their project ID is different.
const FIREBASE_PROJECT_ID = 'hindi-animex';
const FIREBASE_REGION = 'us-central1';

// http://127.0.0.1:5001/hindi-animex/us-central1/health
const emu = (name: string) => `http://127.0.0.1:5001/${FIREBASE_PROJECT_ID}/${FIREBASE_REGION}/${name}`;

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/functions/health': {
        target: emu('health'),
        changeOrigin: true,
        rewrite: (path) => path.replace('/functions/health', ''),
      },
      '/functions/stocks': {
        target: emu('stocks'),
        changeOrigin: true,
        rewrite: (path) => path.replace('/functions/stocks', ''),
      },
      '/functions/ai/explain': {
        target: emu('ai'),
        changeOrigin: true,
        rewrite: (path) => path.replace('/functions/ai/explain', ''),
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
  },
});
