import {SEO_ROUTES} from './src/data/seoRoutes.ts';
import {SEED_BLOG_ARTICLES} from './src/data/blogSeed.ts';
import type {BlogArticle} from './src/types.ts';

interface AssetsFetcher {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

interface Env {
  ASSETS: AssetsFetcher;
}

const CANONICAL_HOST = 'prodenpexperu.com';
const CANONICAL_ORIGIN = `https://${CANONICAL_HOST}`;
const WWW_HOST = 'www.prodenpexperu.com';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function replaceMetaContent(
  html: string,
  attrKey: 'name' | 'property',
  attrVal: string,
  content: string
): string {
  const escaped = escapeHtmlAttr(content);
  const regex = new RegExp(
    `(<meta\\s+[^>]*${attrKey}="${attrVal}"[^>]*content=")([^"]*)("[^>]*>)`,
    'i'
  );
  if (regex.test(html)) {
    return html.replace(regex, `$1${escaped}$3`);
  }
  const reverseRegex = new RegExp(
    `(<meta\\s+[^>]*content=")([^"]*)("[^>]*${attrKey}="${attrVal}"[^>]*>)`,
    'i'
  );
  return html.replace(reverseRegex, `$1${escaped}$3`);
}

function applyRouteSeo(
  templateHtml: string,
  cleanPath: string
): {html: string; status: number; xRobotsTag?: string} {
  let html = templateHtml;

  const matchedRoute = SEO_ROUTES.find((r) => r.path === cleanPath);
  let blogArticle: BlogArticle | undefined;
  if (!matchedRoute && cleanPath.startsWith('/blog-beneficios-te-peruano/')) {
    const slug = cleanPath.slice('/blog-beneficios-te-peruano/'.length);
    blogArticle = SEED_BLOG_ARTICLES.find((art) => art.slug === slug);
  }

  if (matchedRoute) {
    const canonicalUrl = `${CANONICAL_ORIGIN}${matchedRoute.path}`;
    html = html.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtmlText(matchedRoute.title)}</title>`
    );
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`
    );
    if (matchedRoute.indexable === false) {
      html = replaceMetaContent(html, 'name', 'robots', 'noindex, follow');
    }
    html = replaceMetaContent(html, 'name', 'description', matchedRoute.description);
    html = replaceMetaContent(html, 'property', 'og:title', matchedRoute.title);
    html = replaceMetaContent(html, 'property', 'og:description', matchedRoute.description);
    html = replaceMetaContent(html, 'property', 'og:url', canonicalUrl);
    html = replaceMetaContent(html, 'name', 'twitter:title', matchedRoute.title);
    html = replaceMetaContent(html, 'name', 'twitter:description', matchedRoute.description);

    return {
      html,
      status: 200,
      xRobotsTag: matchedRoute.indexable === false ? 'noindex, follow' : undefined,
    };
  }

  if (blogArticle) {
    const title = `${blogArticle.title} | Estudios PRODENPEX s.a.c.`;
    const description = blogArticle.excerpt.slice(0, 160);
    const canonicalUrl = `${CANONICAL_ORIGIN}/blog-beneficios-te-peruano/${blogArticle.slug}`;
    const articleImage = blogArticle.image.startsWith('http')
      ? blogArticle.image
      : `${CANONICAL_ORIGIN}${blogArticle.image}`;

    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(title)}</title>`);
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`
    );
    html = replaceMetaContent(html, 'name', 'description', description);
    html = replaceMetaContent(html, 'property', 'og:type', 'article');
    html = replaceMetaContent(html, 'property', 'og:title', title);
    html = replaceMetaContent(html, 'property', 'og:description', description);
    html = replaceMetaContent(html, 'property', 'og:url', canonicalUrl);
    html = replaceMetaContent(html, 'property', 'og:image', articleImage);
    html = replaceMetaContent(html, 'name', 'twitter:title', title);
    html = replaceMetaContent(html, 'name', 'twitter:description', description);
    html = replaceMetaContent(html, 'name', 'twitter:image', articleImage);
    return {html, status: 200};
  }

  // Genuine HTTP 404 + noindex on unknown paths to prevent Soft 404 errors in Search Console
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    '<title>Página no encontrada (404) | PRODENPEX s.a.c.</title>'
  );
  html = replaceMetaContent(html, 'name', 'robots', 'noindex, nofollow');
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/i, '');
  return {html, status: 404, xRobotsTag: 'noindex, nofollow'};
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // 1. Canonical 301 redirect from www.prodenpexperu.com or plain http://prodenpexperu.com to https://prodenpexperu.com
    if (url.hostname === WWW_HOST || (url.protocol === 'http:' && url.hostname === CANONICAL_HOST)) {
      url.hostname = CANONICAL_HOST;
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    const pathname = url.pathname;

    // 2. Reject /api/* cleanly on static Cloudflare Worker (prevent Soft 404 index.html fallback)
    if (pathname.startsWith('/api/')) {
      return new Response(JSON.stringify({error: 'Not found'}), {
        status: 404,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
        },
      });
    }

    // 3. Serve static files directly from ./dist (JS, CSS, media, sitemap.xml, robots.txt, etc.)
    const isFilePath = /\.[a-z0-9]+$/i.test(pathname);
    if (isFilePath && pathname !== '/index.html') {
      const assetResponse = await env.ASSETS.fetch(request);
      if (assetResponse.status !== 404) {
        return assetResponse;
      }
      return new Response('Not Found', {
        status: 404,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
        },
      });
    }

    // 4. Canonicalize trailing slash on non-root SPA routes (e.g. /productos/ -> /productos)
    if (pathname.length > 1 && pathname.endsWith('/')) {
      url.pathname = pathname.replace(/\/+$/, '');
      return Response.redirect(url.toString(), 301);
    }

    // 5. Redirect /index.html to canonical root /
    if (pathname === '/index.html') {
      url.pathname = '/';
      return Response.redirect(url.toString(), 301);
    }

    const cleanPath = pathname || '/';

    // Fetch dist/index.html unconditionally (without If-None-Match/If-Modified-Since)
    // so ASSETS never returns 304 and skips per-route SEO/404 rewriting.
    const indexUrl = new URL('/index.html', url.origin);
    const htmlResponse = await env.ASSETS.fetch(new Request(indexUrl.toString(), {method: 'GET'}));

    if (!htmlResponse.ok) {
      return env.ASSETS.fetch(request);
    }

    const templateHtml = await htmlResponse.text();
    const {html, status, xRobotsTag} = applyRouteSeo(templateHtml, cleanPath);

    const headers = new Headers(htmlResponse.headers);
    headers.set('Content-Type', 'text/html; charset=utf-8');
    if (xRobotsTag) {
      headers.set('X-Robots-Tag', xRobotsTag);
    } else {
      headers.delete('X-Robots-Tag');
    }

    return new Response(request.method === 'HEAD' ? null : html, {
      status,
      headers,
    });
  },
};
