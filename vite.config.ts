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
        apply: 'build' as const,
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
          const rootLlms = path.resolve(__dirname, 'llms.txt');
          if (fs.existsSync(distDir) && fs.existsSync(rootLlms)) {
            fs.copyFileSync(rootLlms, path.join(distDir, 'llms.txt'));
          }
          const rootRobots = path.resolve(__dirname, 'robots.txt');
          if (fs.existsSync(distDir) && fs.existsSync(rootRobots)) {
            fs.copyFileSync(rootRobots, path.join(distDir, 'robots.txt'));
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
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
