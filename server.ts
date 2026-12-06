import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';
import { PHOTO_PLATES } from './src/data/archiveData.ts';
import { buildImageSitemapXml, buildSchemaGraph } from './src/utils/seoSchema.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

function resolveBaseUrl(req: Request): string {
  const envUrl = process.env.APP_URL;
  if (envUrl && envUrl !== 'MY_APP_URL' && /^https?:\/\//.test(envUrl)) {
    return envUrl.replace(/\/+$/, '');
  }
  const proto = req.headers['x-forwarded-proto']?.toString().split(',')[0] || req.protocol || 'http';
  const host = req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function injectSeoMetadata(html: string, baseUrl: string): string {
  const leadPlate = PHOTO_PLATES.find((p) => p.isLeadPortrait) ?? PHOTO_PLATES[0];
  const heroImgUrl = `${baseUrl}/public${leadPlate.localUrl}`;
  const jsonLd = JSON.stringify(buildSchemaGraph(baseUrl, '/public'), null, 2).replace(/<\//g, '<\\/');
  const jsonLdBlock = `<!--DYNAMIC_JSON_LD_START-->\n    <script type="application/ld+json">\n${jsonLd}\n    </script>\n    <!--DYNAMIC_JSON_LD_END-->`;

  let output = html.replace(
    /<!--DYNAMIC_JSON_LD_START-->[\s\S]*?<!--DYNAMIC_JSON_LD_END-->/,
    jsonLdBlock,
  );

  output = output
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${baseUrl}/" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${baseUrl}/" />`,
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${heroImgUrl}" />`,
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${heroImgUrl}" />`,
    );

  return output;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);

  const imagesDir = path.resolve(__dirname, 'public/images');
  app.use('/public/images', express.static(imagesDir, { maxAge: '7d' }));
  app.use('/images', express.static(imagesDir, { maxAge: '7d' }));

  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        '',
        'User-agent: Googlebot-Image',
        'Allow: /images/',
        'Allow: /public/images/',
        '',
        `Sitemap: ${baseUrl}/sitemap.xml`,
      ].join('\n'),
    );
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    res.type('application/xml').send(buildImageSitemapXml(baseUrl, '/public'));
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', plates: PHOTO_PLATES.length });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use(async (req: Request, res: Response, next) => {
      if (req.method !== 'GET') return next();
      try {
        const rawHtml = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        const enriched = injectSeoMetadata(transformed, resolveBaseUrl(req));
        res.status(200).set({ 'Content-Type': 'text/html' }).end(enriched);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '7d',
      }),
    );

    app.use((req: Request, res: Response, next) => {
      if (req.method !== 'GET') return next();
      const indexPath = path.join(distDir, 'index.html');
      const fallbackPath = path.resolve(__dirname, 'index.html');
      const targetPath = fs.existsSync(indexPath) ? indexPath : fallbackPath;
      const rawHtml = fs.readFileSync(targetPath, 'utf-8');
      const enriched = injectSeoMetadata(rawHtml, resolveBaseUrl(req));
      res.status(200).set({ 'Content-Type': 'text/html' }).end(enriched);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Tanay Haldar Archive server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
