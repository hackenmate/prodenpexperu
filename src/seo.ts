import {SEO_ROUTES, type SeoMetaConfig} from './data/seoRoutes.ts';

export {SEO_ROUTES};
export type {SeoMetaConfig};

export function slugifySpanish(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function isStaticHosting(): boolean {
  if (import.meta.env?.VITE_STATIC_MODE === 'true') return true;
  if (typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io')) {
    return true;
  }
  return false;
}

export function getBasePath(): string {
  const base = (import.meta.env?.BASE_URL || '/').trim();
  if (base === '/' || !base) return '';
  return `/${base.replace(/^\/+|\/+$/g, '')}`;
}

export function assetUrl(path: string): string {
  if (!path.startsWith('/')) return path;
  const basePath = getBasePath();
  if (!basePath || path.startsWith(`${basePath}/`)) return path;
  return `${basePath}${path}`;
}

export function withBasePath(routePath: string): string {
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
  const basePath = getBasePath();
  if (!basePath) return normalized;
  return normalized === '/' ? `${basePath}/` : `${basePath}${normalized}`;
}

export function stripBasePath(pathname: string): string {
  const raw = pathname || '/';
  const basePath = getBasePath();
  let stripped = raw;
  if (basePath && raw.startsWith(basePath)) {
    stripped = raw.slice(basePath.length) || '/';
  }
  return stripped === '/' ? '/' : stripped.replace(/\/+$/, '');
}

export function getCanonicalBaseUrl(): string {
  const configured = (import.meta.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
  if (configured && configured.startsWith('http')) {
    return configured;
  }
  return `${window.location.origin}${getBasePath()}`;
}

export function updateDocumentSeo(meta: {
  title: string;
  description: string;
  path: string;
  indexable?: boolean;
}) {
  document.title = meta.title;
  const canonicalUrl = `${getCanonicalBaseUrl()}${meta.path}`;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMeta('meta[name="description"]', meta.description);
  setMeta(
    'meta[name="robots"]',
    meta.indexable === false
      ? 'noindex, follow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );
  setMeta('meta[property="og:title"]', meta.title);
  setMeta('meta[property="og:description"]', meta.description);
  setMeta('meta[property="og:url"]', canonicalUrl);
  setMeta('meta[name="twitter:title"]', meta.title);
  setMeta('meta[name="twitter:description"]', meta.description);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);
}

export function navigateToSeoRoute(
  path: string,
  sectionId?: string,
  customMeta?: {title: string; description: string}
) {
  const matched = SEO_ROUTES.find((r) => r.path === path) || SEO_ROUTES[0];
  const targetTitle = customMeta?.title || matched.title;
  const targetDesc = customMeta?.description || matched.description;
  const fullBrowserPath = withBasePath(path);

  if (window.location.pathname !== fullBrowserPath) {
    window.history.pushState(
      {sectionId: sectionId || matched.sectionId},
      targetTitle,
      fullBrowserPath
    );
    window.dispatchEvent(new PopStateEvent('popstate'));
  }

  updateDocumentSeo({
    title: targetTitle,
    description: targetDesc,
    path,
    indexable: matched.indexable,
  });

  if (path === '/compartir') {
    window.scrollTo({top: 0, behavior: 'smooth'});
    return;
  }

  const targetSectionId = sectionId || matched.sectionId;
  const el = document.getElementById(targetSectionId);
  if (el) {
    el.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
}
