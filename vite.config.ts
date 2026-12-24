import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        'jardim-virginia': 'jardim-virginia/index.html',
        planejamento: 'planejamento/index.html',
      },
    },
  },
});
