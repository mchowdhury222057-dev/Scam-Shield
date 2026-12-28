import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    // Calls to /api go to the backend, so the frontend needs no API URL in development.
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
});
