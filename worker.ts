interface AssetsFetcher {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

interface Env {
  ASSETS: AssetsFetcher;
}

const CANONICAL_HOST = 'prodenpexperu.com';
const WWW_HOST = 'www.prodenpexperu.com';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Canonical 301 redirect from www.prodenpexperu.com to https://prodenpexperu.com
    if (url.hostname === WWW_HOST) {
      url.hostname = CANONICAL_HOST;
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    const pathname = url.pathname;
    const isFilePath = /\.[a-z0-9]+$/i.test(pathname);

    // Serve static files directly from ./dist (JS, CSS, media, sitemap.xml, robots.txt, etc.)
    if (isFilePath && pathname !== '/index.html') {
      const assetResponse = await env.ASSETS.fetch(request);
      if (assetResponse.status !== 404) {
        return assetResponse;
      }
    }

    // Serve compiled dist/index.html for root and all SPA routes without empty responses
    const indexUrl = new URL('/index.html', url.origin);
    const htmlResponse = await env.ASSETS.fetch(
      new Request(indexUrl.toString(), {
        method: request.method === 'HEAD' ? 'HEAD' : 'GET',
        headers: request.headers,
      })
    );

    if (htmlResponse.ok) {
      const headers = new Headers(htmlResponse.headers);
      headers.set('Content-Type', 'text/html; charset=utf-8');
      return new Response(request.method === 'HEAD' ? null : htmlResponse.body, {
        status: 200,
        headers,
      });
    }

    return env.ASSETS.fetch(request);
  },
};
