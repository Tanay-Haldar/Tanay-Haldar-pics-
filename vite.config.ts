import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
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

          // Mirror public/images -> dist/public/images and root sitemap.xml -> dist/sitemap.xml
          // so ./public/images/... links in the standalone index.html resolve identically in prod and GitHub Pages.
          const publicImages = path.resolve(__dirname, 'public/images');
          const distPublicImages = path.resolve(distDir, 'public/images');
          if (fs.existsSync(distDir) && fs.existsSync(publicImages)) {
            fs.cpSync(publicImages, distPublicImages, {recursive: true, force: true});
          }
          const rootSitemap = path.resolve(__dirname, 'sitemap.xml');
          if (fs.existsSync(distDir) && fs.existsSync(rootSitemap)) {
            fs.copyFileSync(rootSitemap, path.join(distDir, 'sitemap.xml'));
          }
        },
      },
    ],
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
