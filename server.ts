import express from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import {fileURLToPath} from 'url';
import dotenv from 'dotenv';
import {SEO_ROUTES} from './src/data/seoRoutes.ts';
import {SEED_BLOG_ARTICLES} from './src/data/blogSeed.ts';
import type {BlogArticle, ContactInquiry} from './src/types.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getPort(): number {
  const portFlagIdx = process.argv.indexOf('--port');
  if (portFlagIdx !== -1 && process.argv[portFlagIdx + 1]) {
    const cliPort = Number(process.argv[portFlagIdx + 1]);
    if (Number.isFinite(cliPort) && cliPort > 0) {
      return cliPort;
    }
  }
  return Number(process.env.PORT) || 3000;
}

const PORT = getPort();
const DATA_DIR = path.resolve(__dirname, 'data');
const BLOG_FILE = path.join(DATA_DIR, 'blog.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const DEFAULT_CANONICAL_ORIGIN = 'https://prodenpexperu.com';

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
}

function seedBlog(): BlogArticle[] {
  return SEED_BLOG_ARTICLES.map((art) => ({
    ...art,
    content: [...art.content],
    seoKeywords: [...art.seoKeywords],
  }));
}

function readJsonFile<T>(filePath: string, fallbackFactory: () => T): T {
  ensureDataDir();
  if (!fs.existsSync(filePath)) {
    const initial = fallbackFactory();
    fs.writeFileSync(filePath, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch {
    const initial = fallbackFactory();
    fs.writeFileSync(filePath, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
}

function writeJsonFile<T>(filePath: string, data: T) {
  ensureDataDir();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

function getBlogArticles(): BlogArticle[] {
  return readJsonFile<BlogArticle[]>(BLOG_FILE, seedBlog);
}

function getSiteUrl(req?: express.Request): string {
  const candidates = [process.env.SITE_URL, process.env.VITE_SITE_URL, process.env.APP_URL];
  for (const candidate of candidates) {
    const trimmed = (candidate || '').trim().replace(/\/+$/, '');
    if (trimmed && trimmed.startsWith('http') && !trimmed.includes('MY_APP_URL')) {
      return trimmed;
    }
  }
  if (req) {
    const host = req.get('x-forwarded-host') || req.get('host');
    const proto = (req.get('x-forwarded-proto') || req.protocol || 'https').split(',')[0].trim();
    if (host) {
      return `${proto}://${host}`.replace(/\/+$/, '');
    }
  }
  return DEFAULT_CANONICAL_ORIGIN;
}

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

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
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

function injectSeoHtml(templateHtml: string, req: express.Request): {html: string; status: number} {
  const cleanPath = req.path === '/' ? '/' : req.path.replace(/\/+$/, '');
  const siteUrl = getSiteUrl(req);
  let html = templateHtml.replaceAll(DEFAULT_CANONICAL_ORIGIN, siteUrl);

  const matchedRoute = SEO_ROUTES.find((r) => r.path === cleanPath);
  let blogArticle: BlogArticle | undefined;
  if (!matchedRoute && cleanPath.startsWith('/blog-beneficios-te-peruano/')) {
    const slug = cleanPath.slice('/blog-beneficios-te-peruano/'.length);
    blogArticle = getBlogArticles().find((art) => art.slug === slug);
  }

  if (matchedRoute) {
    const canonicalUrl = `${siteUrl}${matchedRoute.path}`;
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(matchedRoute.title)}</title>`);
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
    return {html, status: 200};
  }

  if (blogArticle) {
    const title = `${blogArticle.title} | Blog PRODENPEX`;
    const description = blogArticle.excerpt.slice(0, 160);
    const canonicalUrl = `${siteUrl}/blog-beneficios-te-peruano/${blogArticle.slug}`;
    const articleImage = blogArticle.image.startsWith('http')
      ? blogArticle.image
      : `${siteUrl}${blogArticle.image}`;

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

    const blogPostingSchema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: blogArticle.title,
      description,
      image: articleImage,
      inLanguage: 'es-PE',
      mainEntityOfPage: canonicalUrl,
      author: {
        '@type': 'Organization',
        name: blogArticle.author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'PRODENPEX',
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/assets/optimized/prodenpex-logo.png`,
        },
      },
    };
    html = html.replace(
      '</head>',
      `  <script type="application/ld+json">${JSON.stringify(blogPostingSchema).replace(/</g, '\\u003c')}</script>\n  </head>`
    );
    return {html, status: 200};
  }

  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Página no encontrada (404) | PRODENPEX</title>');
  html = replaceMetaContent(html, 'name', 'robots', 'noindex, nofollow');
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/i, '');
  return {html, status: 404};
}

const VALID_PRODUCT_INTERESTS = new Set([
  'Línea de té verde (a granel)',
  'Línea de té negro (a granel)',
  'Ambas líneas (a granel)',
]);

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.set('trust proxy', true);
  app.use(express.json({limit: '32kb'}));

  app.get('/api/health', (_req, res) => {
    res.json({ok: true});
  });

  // Google Maps runtime config endpoint
  app.get('/api/maps-config', (_req, res) => {
    const apiKey = process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY || '';
    res.json({apiKey});
  });

  // Blog endpoint
  app.get('/api/blog', (_req, res) => {
    const articles = getBlogArticles();
    res.json({articles});
  });

  // Commercial B2B inquiry endpoint
  app.post('/api/inquiries', (req, res) => {
    const body = (req.body || {}) as Partial<ContactInquiry>;
    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
    const company = typeof body.company === 'string' ? body.company.trim().slice(0, 140) : '';
    const email = typeof body.email === 'string' ? body.email.trim().slice(0, 140) : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 40) : '';
    const productInterest =
      typeof body.productInterest === 'string' && VALID_PRODUCT_INTERESTS.has(body.productInterest)
        ? (body.productInterest as ContactInquiry['productInterest'])
        : 'Ambas líneas (a granel)';
    const estimatedQuantity =
      typeof body.estimatedQuantity === 'string' ? body.estimatedQuantity.trim().slice(0, 100) : '';
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 1200) : '';

    if (name.length < 2) {
      return res.status(400).json({error: 'Ingresa un nombre válido para tu solicitud.'});
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({error: 'Ingresa un correo electrónico válido.'});
    }
    if (message.length < 5) {
      return res.status(400).json({error: 'Indícanos brevemente tu requerimiento comercial.'});
    }

    const record: ContactInquiry = {
      id: `inq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      company: company || 'Comprador mayorista',
      email,
      phone,
      productInterest,
      estimatedQuantity: estimatedQuantity || 'Por definir',
      message,
      createdAt: new Date().toISOString(),
    };

    const existing = readJsonFile<ContactInquiry[]>(INQUIRIES_FILE, () => []);
    existing.push(record);
    writeJsonFile(INQUIRIES_FILE, existing.slice(-500));

    return res.status(201).json({ok: true, inquiryId: record.id});
  });

  // Dynamic robots.txt using centralized SITE_URL
  app.get('/robots.txt', (req, res) => {
    const siteUrl = getSiteUrl(req);
    const body = [
      'User-agent: *',
      'Allow: /',
      'Disallow: /api/',
      '',
      `Sitemap: ${siteUrl}/sitemap.xml`,
      '',
    ].join('\n');
    res.set('Content-Type', 'text/plain; charset=utf-8').send(body);
  });

  // Dynamic sitemap.xml with absolute URLs for all routes + blog articles
  app.get('/sitemap.xml', (req, res) => {
    const siteUrl = getSiteUrl(req);
    const articles = getBlogArticles();

    const staticUrls = SEO_ROUTES.filter((route) => route.indexable !== false).map((route) => ({
      loc: `${siteUrl}${route.path}`,
      changefreq: route.changefreq,
      priority: route.priority,
    }));

    const articleUrls = articles.map((art) => ({
      loc: `${siteUrl}/blog-beneficios-te-peruano/${art.slug}`,
      changefreq: 'monthly',
      priority: '0.75',
    }));

    const allUrls = [...staticUrls, ...articleUrls];
    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...allUrls.map(
        (u) =>
          `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
      ),
      '</urlset>',
      '',
    ].join('\n');

    res.set('Content-Type', 'application/xml; charset=utf-8').send(xml);
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    if (!process.env.DISABLE_HMR) {
      process.env.DISABLE_HMR = 'true';
    }
    const isHmrDisabled = process.env.DISABLE_HMR === 'true';

    const vitePromise = import('vite').then(({createServer: createViteServer}) =>
      createViteServer({
        server: {
          middlewareMode: true,
          hmr: isHmrDisabled ? false : {server: httpServer},
          ...(isHmrDisabled ? {ws: false} : {}),
        },
        appType: 'custom',
      })
    );

    app.use('/assets', express.static(path.resolve(__dirname, 'public/assets')));
    app.use(async (req, res, next) => {
      try {
        const vite = await vitePromise;
        vite.middlewares(req, res, next);
      } catch (err) {
        next(err);
      }
    });

    app.get('*', async (req, res, next) => {
      if (req.path.startsWith('/api/') || path.extname(req.path)) {
        return next();
      }
      const vite = await vitePromise;
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        const rawTemplate = fs.readFileSync(templatePath, 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawTemplate);
        const {html, status} = injectSeoHtml(transformed, req);
        res.status(status).set({'Content-Type': 'text/html; charset=utf-8'}).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const optimizedAssetsDir = path.join(distDir, 'assets', 'optimized');
    if (fs.existsSync(optimizedAssetsDir)) {
      app.use(
        '/assets/optimized',
        express.static(optimizedAssetsDir, {maxAge: '365d', immutable: true})
      );
    }
    app.use(express.static(distDir, {index: false}));

    const cachedTemplate = fs.existsSync(path.join(distDir, 'index.html'))
      ? fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8')
      : '';

    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/') || path.extname(req.path)) {
        return res.status(404).type('text/plain').send('Not Found');
      }
      const {html, status} = injectSeoHtml(cachedTemplate, req);
      res.status(status).set({'Content-Type': 'text/html; charset=utf-8'}).end(html);
    });
  }

  httpServer.on('error', (err) => {
    console.error('Server listen error:', err);
    process.exit(1);
  });

  const shutdown = () => {
    httpServer.close(() => process.exit(0));
  };
  process.once('SIGTERM', shutdown);
  process.once('SIGINT', shutdown);

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`PRODENPEX server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start PRODENPEX server:', err);
  process.exit(1);
});
