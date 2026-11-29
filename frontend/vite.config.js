import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
  root: './',

  // Required for GitHub Pages: https://kodukulasriramsap-droid.github.io/saferoute/
  base: '/saferoute/',

  server: {
    port: 5173,
    // Dev proxy — routes /api/v1/* to local Express backend
    proxy: {
      '/api/v1': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  },

  build: {
    outDir: 'dist',
    sourcemap: false,
    // Ensure assets use the correct base path in built HTML
    assetsDir: 'assets',
  }
}));
