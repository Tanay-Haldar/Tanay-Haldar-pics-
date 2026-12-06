import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          // Sync compiled single-chunk app.js and app.css into gh-pages-app/
          // so GitHub Pages "Deploy from branch: main / (root)" works with zero build config.
          const distAssetsDir = path.resolve(distDir, 'assets');
          const ghPagesAppDir = path.resolve(__dirname, 'gh-pages-app');
          if (fs.existsSync(distAssetsDir)) {
            fs.mkdirSync(ghPagesAppDir, {recursive: true});
            const jsSrc = path.join(distAssetsDir, 'app.js');
            const cssSrc = path.join(distAssetsDir, 'app.css');
            if (fs.existsSync(jsSrc)) {
              fs.copyFileSync(jsSrc, path.join(ghPagesAppDir, 'app.js'));
            }
            if (fs.existsSync(cssSrc)) {
              fs.copyFileSync(cssSrc, path.join(ghPagesAppDir, 'app.css'));
            }
          }
        },
      },
    ],
    build: {
      cssCodeSplit: false,
      rollupOptions: {
        output: {
          inlineDynamicImports: true,
          entryFileNames: 'assets/app.js',
          chunkFileNames: 'assets/[name].js',
          assetFileNames: (assetInfo) => {
            if (assetInfo.names?.some((n) => n.endsWith('.css')) || assetInfo.name?.endsWith('.css')) {
              return 'assets/app.css';
            }
            return 'assets/[name][extname]';
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
