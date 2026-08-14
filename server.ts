import { CommonEngine } from '@angular/ssr';
import express from 'express';
import { join } from 'path';
import { existsSync } from 'fs';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { APP_BASE_HREF } from '@angular/common';
import { fileURLToPath } from 'url';
import bootstrap from './src/main.server';

const PRERENDERED_ROUTES = ['/', '/university', '/negocios'];
const API_URL = process.env.API_URL || 'http://localhost:8080';

export function app(): express.Express {
  const server = express();
  const serverDistFolder = join(fileURLToPath(import.meta.url), '..');
  const browserDistFolder = join(serverDistFolder, '../browser');
  const indexHtml = join(serverDistFolder, 'index.server.html');

  const commonEngine = new CommonEngine();

  server.set('view engine', 'html');
  server.set('views', browserDistFolder);

  server.use('/assets', express.static(join(browserDistFolder, 'assets'), { maxAge: '1y', immutable: true }));
  server.use(express.static(browserDistFolder, { index: false }));

  server.use('/api', createProxyMiddleware({
    target: API_URL,
    changeOrigin: true,
    pathRewrite: { '^/api': '/api' },
  }));

  server.get('*', (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const { protocol, originalUrl, baseUrl, headers } = req;
    const pathname = new URL(originalUrl, `${protocol}://${headers.host}`).pathname;

    const prerenderedFile = pathname === '/'
      ? join(browserDistFolder, 'index.html')
      : join(browserDistFolder, pathname, 'index.html');

    if (PRERENDERED_ROUTES.includes(pathname) && existsSync(prerenderedFile)) {
      return res.sendFile(prerenderedFile);
    }

    commonEngine
      .render({
        bootstrap,
        documentFilePath: indexHtml,
        url: `${protocol}://${headers.host}${originalUrl}`,
        publicPath: browserDistFolder,
        providers: [{ provide: APP_BASE_HREF, useValue: baseUrl }],
      })
      .then((html) => res.send(html))
      .catch((err) => next(err));
  });

  return server;
}

function run(): void {
  const port = process.env['PORT'] || 4000;
  const server = app();
  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
    console.log(`API proxy target: ${API_URL}`);
  });
}

run();
