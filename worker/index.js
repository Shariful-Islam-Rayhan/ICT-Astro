import { lookupProductWeb } from '../src/lib/webLookup.mjs';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/web-lookup' || url.pathname === '/api/web-lookup/') {
      const q = url.searchParams.get('q') || '';
      const data = await lookupProductWeb(q);
      return new Response(JSON.stringify(data), {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'public, max-age=300',
        },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
