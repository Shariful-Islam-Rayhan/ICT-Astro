import { defineConfig } from 'astro/config';
import { lookupProductWeb } from './src/lib/webLookup.mjs';

const ictWebLookupDevPlugin = {
  name: 'ict-web-lookup-dev-api',
  configureServer(server) {
    server.middlewares.use('/api/web-lookup', async (req, res) => {
      try {
        const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
        const q = reqUrl.searchParams.get('q') || '';
        const data = await lookupProductWeb(q);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.end(JSON.stringify(data));
      } catch (err) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ ok: false, error: err instanceof Error ? err.message : 'Server error' }));
      }
    });
  },
};

export default defineConfig({
  site: process.env.SITE_URL || 'https://ict-international.ae',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  vite: {
    plugins: [ictWebLookupDevPlugin],
    build: {
      assetsInlineLimit: 0,
    },
  },
});
