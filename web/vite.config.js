import { defineConfig } from 'vite';

// base './' keeps every asset and bundle URL relative, so dist/ works from any static file server or sub-path.
export default defineConfig({
  base: './',
  define: { __ON_VERCEL__: JSON.stringify(process.env.VERCEL === '1') }, // Vercel sets VERCEL=1 in its builds
  server: { fs: { allow: ['..'] } }, // tokens.css and dba.css are imported from ../design
  build: { outDir: 'dist', emptyOutDir: true },
});
