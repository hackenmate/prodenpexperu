import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import dotenv from 'dotenv';
import {createServer as createViteServer} from 'vite';
import {SEO_ROUTES} from './src/data/seoRoutes.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const BLOG_FILE = path.join(DATA_DIR, 'blog.json');
const DEFAULT_CANONICAL_ORIGIN = 'https://www.prodenpex.pe';

interface ContactInquiry {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  market: string;
  purpose: string;
  productInterest: string;
  message: string;
  createdAt: string;
}

interface BlogArticle {
  slug: string;
  title: string;
  category: 'Té Verde' | 'Té Negro' | 'Infusiones' | 'Origen y Tradición';
  excerpt: string;
  content: string[];
  author: string;
  publishedAt: string;
  readMinutes: number;
  image: string;
  seoKeywords: string[];
}

const LEGACY_IMAGE_MAP: Record<string, string> = {
  '/src/assets/images/green_tea_leaves_macro_1795823602518.jpg':
    '/assets/optimized/green_tea_leaves_macro.webp',
  '/src/assets/images/black_tea_leaves_macro_1795823602038.jpg':
    '/assets/optimized/black_tea_leaves_macro.webp',
  '/src/assets/images/hero_peru_tea_plantation_1795823602109.jpg':
    '/assets/optimized/hero_peru_tea_plantation.webp',
  '/src/assets/images/blog_peru_tea_cup_1795823603130.jpg':
    '/assets/optimized/blog_peru_tea_cup.webp',
  '/src/assets/images/tea_factory_conveyor_1795823602867.jpg':
    '/assets/optimized/tea_factory_conveyor.webp',
  '/src/assets/images/export_tea_logistics_1795823602351.jpg':
    '/assets/optimized/export_tea_logistics.webp',
};

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
}

function seedBlog(): BlogArticle[] {
  return [
    {
      slug: 'propiedades-te-verde-peruano-huayopata',
      title: 'Té verde peruano: propiedades naturales de la hoja sin oxidación',
      category: 'Té Verde',
      excerpt:
        'A diferencia del té negro, el té verde conserva las catequinas y polifenoles propios de la hoja fresca mediante un procesamiento temprano en planta.',
      content: [
        'El té verde se obtiene a partir de hojas de Camellia sinensis que no pasan por una etapa de oxidación prolongada. Gracias a ello, mantiene sus polifenoles naturales, su color vegetal y una infusión ligera y aromática.',
        'En el distrito de Huayopata, provincia de La Convención, Cusco, el cultivo y procesamiento del té verde ha formado parte de la tradición agrícola e industrial local vinculada a PRODENPEX.',
        'Tanto en su versión pura como en combinaciones con durazno, mandarina o hierba luisa, el té verde peruano ofrece una alternativa versátil para consumidores que buscan infusiones cotidianas con bajo contenido calórico.',
      ],
      author: 'Equipo Editorial PRODENPEX',
      publishedAt: 'Archivo informativo',
      readMinutes: 4,
      image: '/assets/optimized/green_tea_leaves_macro.webp',
      seoKeywords: ['té verde peruano', 'té de Huayopata', 'PRODENPEX'],
    },
    {
      slug: 'te-negro-peruano-caracter-tradicion-cusco',
      title: 'Té negro peruano: aroma cálido, cuerpo e infusión tradicional',
      category: 'Té Negro',
      excerpt:
        'El procesamiento tradicional de la hoja de té negro desarrolla su color ámbar característico y combina de forma natural con especias como la canela y el clavo.',
      content: [
        'En la elaboración de té negro, las hojas pasan por marchitamiento, enrollado y oxidación controlada antes del secado. Este proceso transforma los compuestos de la hoja fresca y aporta un sabor más intenso y redondo en taza.',
        'Dentro de los registros históricos de PRODENPEX, el té negro ocupa un lugar central tanto en formato puro como en mezcla especiada con canela y clavo, así como en presentaciones a granel para el comercio mayorista.',
        'Su versatilidad permite prepararlo solo o acompañado, siendo habitual en servicios de hotelería, autoservicios y distribución tradicional.',
      ],
      author: 'Equipo Editorial PRODENPEX',
      publishedAt: 'Archivo informativo',
      readMinutes: 4,
      image: '/assets/optimized/black_tea_leaves_macro.webp',
      seoKeywords: ['té negro peruano', 'fabricante de té peruano', 'procesamiento de té'],
    },
    {
      slug: 'huayopata-la-convencion-identidad-tealera-cusco',
      title: 'Huayopata, La Convención: entorno agrícola e identidad tealera en Cusco',
      category: 'Origen y Tradición',
      excerpt:
        'Conoce cómo la geografía agrícola de Huayopata, en Cusco, ha sostenido la tradición familiar e industrial vinculada al cultivo de té en el sur del Perú.',
      content: [
        'Ubicado en la provincia de La Convención, región Cusco, el distrito de Huayopata reúne condiciones de ceja de selva que históricamente permitieron el establecimiento de plantaciones de té en el país.',
        'En el sector Yanayaco Chico s/n se ubica la planta industrial de PRODENPEX, conectando el entorno agrícola de plantaciones descritas tradicionalmente como tipo jardín con el procesamiento y envasado de hojas de té.',
        'La identidad territorial de Huayopata sigue siendo inseparable de la historia tealera de Cusco y del desarrollo de productores locales dedicados a la hoja de té.',
      ],
      author: 'Equipo Editorial PRODENPEX',
      publishedAt: 'Archivo informativo',
      readMinutes: 5,
      image: '/assets/optimized/hero_peru_tea_plantation.webp',
      seoKeywords: ['té de Huayopata', 'productores de té en Cusco', 'fábrica de té en Perú'],
    },
    {
      slug: 'infusiones-tradicionales-manzanilla-y-anis-fresco',
      title: 'Infusiones herbales en la mesa peruana: manzanilla y anís fresco',
      category: 'Infusiones',
      excerpt:
        'Además del té verde y el té negro, las infusiones de manzanilla y anís fresco forman parte del consumo herbal tradicional tras las comidas.',
      content: [
        'Las infusiones libres de teína, como la manzanilla y el anís fresco, ocupan un espacio constante en los hogares, restaurantes y hoteles del Perú por su suavidad aromática.',
        'En el catálogo histórico de PRODENPEX, la línea de infusiones complementa las variedades derivadas de Camellia sinensis para atender distintos momentos de consumo a lo largo del día.',
        'Quienes buscan distribución o presentaciones disponibles pueden consultar directamente con el área comercial sobre la vigencia actual de esta línea.',
      ],
      author: 'Equipo Editorial PRODENPEX',
      publishedAt: 'Archivo informativo',
      readMinutes: 3,
      image: '/assets/optimized/blog_peru_tea_cup.webp',
      seoKeywords: ['infusiones peruanas', 'manzanilla y anís', 'PRODENPEX'],
    },
  ];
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
  const articles = readJsonFile<BlogArticle[]>(BLOG_FILE, seedBlog);
  let migrated = false;
  const normalized = articles.map((art) => {
    const mapped = LEGACY_IMAGE_MAP[art.image];
    if (mapped && mapped !== art.image) {
      migrated = true;
      return {...art, image: mapped};
    }
    return art;
  });
  if (migrated) {
    writeJsonFile(BLOG_FILE, normalized);
  }
  return normalized;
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

function replaceMetaContent(html: string, attrKey: 'name' | 'property', attrVal: string, content: string): string {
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

  // Unknown route: return real HTTP 404 + noindex to avoid Soft-404 indexing
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Página no encontrada (404) | PRODENPEX</title>');
  html = replaceMetaContent(html, 'name', 'robots', 'noindex, nofollow');
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/i, '');
  return {html, status: 404};
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json());

  // Google Maps runtime config endpoint
  app.get('/api/maps-config', (_req, res) => {
    const apiKey = process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY || '';
    res.json({apiKey});
  });

  // Commercial contact & quotation inquiries endpoint
  app.post('/api/inquiries', (req, res) => {
    const body = req.body ?? {};
    const name = String(body.name || '').trim();
    const company = String(body.company || '').trim();
    const email = String(body.email || '').trim();
    const message = String(body.message || '').trim();

    if (!name || !email || !email.includes('@')) {
      return res.status(400).json({
        error: 'Por favor ingresa tu nombre y un correo electrónico válido.',
      });
    }

    const inquiries = readJsonFile<ContactInquiry[]>(INQUIRIES_FILE, () => []);
    const inquiry: ContactInquiry = {
      id: `inq-${Date.now()}`,
      name,
      company: company || 'Particular / Sin especificar',
      email,
      phone: String(body.phone || '').trim(),
      market: String(body.market || 'Perú').trim(),
      purpose: String(body.purpose || 'Contacto comercial'),
      productInterest: String(body.productInterest || 'Consulta general'),
      message: message || 'Solicitud de información comercial.',
      createdAt: new Date().toISOString(),
    };

    writeJsonFile(INQUIRIES_FILE, [inquiry, ...inquiries]);
    res.status(201).json({inquiry});
  });

  // Blog endpoints
  app.get('/api/blog', (_req, res) => {
    const articles = getBlogArticles();
    res.json({articles});
  });

  app.post('/api/blog', (req, res) => {
    const body = req.body ?? {};
    const title = String(body.title || '').trim();
    const excerpt = String(body.excerpt || '').trim();
    if (!title || !excerpt) {
      return res.status(400).json({error: 'Título y resumen son obligatorios.'});
    }
    const slugBase = title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const articles = getBlogArticles();
    const newArticle: BlogArticle = {
      slug: `${slugBase || 'articulo'}-${Date.now().toString().slice(-4)}`,
      title,
      category: body.category || 'Té Verde',
      excerpt,
      content: Array.isArray(body.content)
        ? body.content
        : String(body.content || excerpt)
            .split('\n\n')
            .filter(Boolean),
      author: String(body.author || 'Equipo Editorial PRODENPEX'),
      publishedAt: 'Publicación reciente',
      readMinutes: Math.max(2, Number(body.readMinutes) || 4),
      image: body.image || '/assets/optimized/blog_peru_tea_cup.webp',
      seoKeywords: Array.isArray(body.seoKeywords)
        ? body.seoKeywords
        : ['té peruano', 'PRODENPEX'],
    };

    const updated = [newArticle, ...articles];
    writeJsonFile(BLOG_FILE, updated);
    res.status(201).json({article: newArticle});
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

    const staticUrls = SEO_ROUTES.map((route) => ({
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
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      if (req.path.startsWith('/api/') || path.extname(req.path)) {
        return next();
      }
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

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PRODENPEX server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
