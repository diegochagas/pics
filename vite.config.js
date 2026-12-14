import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The app is published to GitHub Pages at https://diegochagas.github.io/pics/,
// so assets must be served from /pics/ and `npm run deploy` publishes build/.
export default defineConfig({
  base: '/pics/',
  plugins: [react()],
  build: { outDir: 'build' },
  test: { environment: 'jsdom' },
});
