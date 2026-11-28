import {SEO_ROUTES, SeoMetaConfig} from './data/seoRoutes';

export {SEO_ROUTES};
export type {SeoMetaConfig};

export function getCanonicalBaseUrl(): string {
  const configured = (import.meta.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
  if (configured && configured.startsWith('http')) {
    return configured;
  }
  return window.location.origin;
}

export function updateDocumentSeo(meta: {title: string; description: string; path: string}) {
  document.title = meta.title;
  const canonicalUrl = `${getCanonicalBaseUrl()}${meta.path}`;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMeta('meta[name="description"]', meta.description);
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

  if (window.location.pathname !== path) {
    window.history.pushState({sectionId: sectionId || matched.sectionId}, targetTitle, path);
  }

  updateDocumentSeo({
    title: targetTitle,
    description: targetDesc,
    path,
  });

  const targetSectionId = sectionId || matched.sectionId;
  const el = document.getElementById(targetSectionId);
  if (el) {
    el.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
}
