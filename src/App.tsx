import React, {lazy, Suspense, useCallback, useEffect, useState} from 'react';
import {ArrowDown, ArrowUpRight} from 'lucide-react';
import {Navbar} from './components/Navbar';
import {CatalogSection} from './components/CatalogSection';
import {ProductionAndOriginSection} from './components/ProductionAndOriginSection';
import {BlogSection} from './components/BlogSection';
import {ContactSection} from './components/ContactSection';
import {SharePage} from './components/SharePage';
import {COMPANY_CONFIG} from './data/companyConfig';
import {SEED_BLOG_ARTICLES} from './data/blogSeed';
import {
  assetUrl,
  isStaticHosting,
  navigateToSeoRoute,
  SEO_ROUTES,
  stripBasePath,
  updateDocumentSeo,
  withBasePath,
} from './seo';
import {BlogArticle, InquiryPurpose, TeaLineId} from './types';

const PeruTeaMapsSection = lazy(() =>
  import('./components/PeruTeaMapsSection').then((m) => ({default: m.PeruTeaMapsSection}))
);

export default function App() {
  const [activePath, setActivePath] = useState<string>(() =>
    stripBasePath(window.location.pathname || '/')
  );
  const [activeTeaLine, setActiveTeaLine] = useState<TeaLineId>('te-verde');
  const [articles, setArticles] = useState<BlogArticle[]>(SEED_BLOG_ARTICLES);
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  // Contact form prefill state from Catalog / Markets / Maps actions
  const [prefilledPurpose, setPrefilledPurpose] = useState<InquiryPurpose>('Solicitar cotización');
  const [prefilledProduct, setPrefilledProduct] = useState<string>('Línea de té verde');
  const [prefilledMarket, setPrefilledMarket] = useState<string>('Perú');

  // Google Maps Demo-Key quota defense listener
  useEffect(() => {
    const onQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  // Load Blog articles from backend (skip on static hosts like GitHub Pages to avoid 404 console errors)
  useEffect(() => {
    if (isStaticHosting()) return;
    fetch('/api/blog')
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        if (!res.ok || !ct.includes('application/json')) return null;
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data?.articles) && data.articles.length > 0) {
          setArticles(data.articles);
        }
      })
      .catch(() => {});
  }, []);

  const [isUnknownRoute, setIsUnknownRoute] = useState(false);

  // Sync descriptive SEO routes and browser history
  useEffect(() => {
    const syncPath = (rawPath: string) => {
      const path = stripBasePath(rawPath || '/');
      setActivePath(path);
      if (path.startsWith('/blog-beneficios-te-peruano/')) {
        const slug = path.replace('/blog-beneficios-te-peruano/', '').trim();
        setSelectedArticleSlug(slug || null);
        setIsUnknownRoute(false);
        return;
      }
      setSelectedArticleSlug(null);

      if (path === '/productos/te-verde') {
        setActiveTeaLine('te-verde');
      } else if (path === '/productos/te-negro') {
        setActiveTeaLine('te-negro');
      } else if (path === '/productos/infusiones') {
        setActiveTeaLine('infusiones');
      }

      const route = SEO_ROUTES.find((r) => r.path === path);
      if (route) {
        setIsUnknownRoute(false);
        updateDocumentSeo({
          title: route.title,
          description: route.description,
          path: route.path,
          indexable: route.indexable,
        });
        if (path !== '/compartir') {
          setTimeout(() => {
            const target = document.getElementById(route.sectionId);
            if (target && path !== '/') {
              target.scrollIntoView({behavior: 'smooth'});
            }
          }, 120);
        }
      } else {
        setIsUnknownRoute(true);
      }
    };

    syncPath(window.location.pathname || '/');

    const handlePopState = () => syncPath(window.location.pathname || '/');
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update SEO metadata once blog articles load if landing directly on an article URL
  useEffect(() => {
    if (!selectedArticleSlug || articles.length === 0) return;
    const found = articles.find((a) => a.slug === selectedArticleSlug);
    if (found) {
      setIsUnknownRoute(false);
      updateDocumentSeo({
        title: `${found.title} | Blog PRODENPEX`,
        description: found.excerpt.slice(0, 155),
        path: `/blog-beneficios-te-peruano/${found.slug}`,
      });
    } else {
      setIsUnknownRoute(true);
    }
  }, [selectedArticleSlug, articles]);

  const handleInquireFromCatalog = useCallback(
    (productName: string, purpose: InquiryPurpose) => {
      setPrefilledProduct(productName);
      setPrefilledPurpose(purpose);
      navigateToSeoRoute('/contacto', 'contacto');
    },
    []
  );

  const handleCommercialAction = useCallback(
    (purpose: InquiryPurpose, productHint?: string) => {
      setPrefilledPurpose(purpose);
      if (productHint) setPrefilledProduct(productHint);
      navigateToSeoRoute('/contacto', 'contacto');
    },
    []
  );

  const handleCreateArticle = useCallback(
    async (payload: Omit<BlogArticle, 'slug' | 'publishedAt'>) => {
      if (!isStaticHosting()) {
        try {
          const res = await fetch('/api/blog', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(payload),
          });
          const ct = res.headers.get('content-type') || '';
          if (res.ok && ct.includes('application/json')) {
            const data = await res.json();
            if (data?.article) {
              setArticles((prev) => [data.article, ...prev]);
              return;
            }
          }
        } catch {
          // Fallback to local state when deployed statically
        }
      }
      const slugBase = payload.title
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const localArticle: BlogArticle = {
        ...payload,
        slug: `${slugBase || 'articulo'}-${Date.now().toString().slice(-4)}`,
        publishedAt: 'Borrador local',
      };
      setArticles((prev) => [localArticle, ...prev]);
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7EB] text-[#0B2909]">
      {/* Google Maps Demo-Key Quota Banner (Case A Requirement) */}
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar activePath={activePath} />

      <main className="flex-1">
        {activePath === '/compartir' ? (
          <SharePage
            onSelectRoute={(path, sectionId) => {
              setActivePath(path);
              navigateToSeoRoute(path, sectionId);
              if (path !== '/compartir') {
                setTimeout(() => {
                  document.getElementById(sectionId)?.scrollIntoView({behavior: 'smooth'});
                }, 100);
              }
            }}
          />
        ) : (
          <>
        {isUnknownRoute && (
          <div
            role="alert"
            className="bg-[#EAC100] text-[#092808] px-6 py-3 text-xs md:text-sm font-medium flex flex-wrap items-center justify-center gap-3 border-b border-[#092808]/15"
          >
            <span>La ruta solicitada no existe (404).</span>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setIsUnknownRoute(false);
                navigateToSeoRoute('/', 'inicio');
              }}
              className="font-bold underline hover:text-[#1E5D0C]"
            >
              Volver a la página principal de PRODENPEX
            </a>
          </div>
        )}

        {/* 1. HERO SECTION (Preserving approved layout + verified Huayopata identity) */}
        <section
          id="inicio"
          aria-labelledby="hero-heading"
          className="relative min-h-[600px] lg:min-h-[680px] flex items-center bg-[#092808] text-white overflow-hidden"
        >
          <img
            src={assetUrl('/assets/optimized/hero_peru_tea_plantation.webp')}
            alt="Plantaciones de té en las montañas de Huayopata, Cusco, Perú"
            width={1376}
            height={768}
            fetchPriority="high"
            decoding="sync"
            className="absolute inset-0 w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#061C05]/92 via-[#061C05]/65 to-[#061C05]/25"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-[2px] bg-[#EAC100]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAC100]">
                  Fábrica de té en Perú · Huayopata, Cusco
                </span>
              </div>

              <h1
                id="hero-heading"
                className="font-display font-extrabold uppercase tracking-tight leading-[0.92] text-white"
                style={{fontSize: 'clamp(3.25rem, 6.5vw, 5.75rem)'}}
              >
                DESDE
                <br />
                PERÚ,
                <br />
                <span className="text-[#EAC100]">AL MUNDO.</span>
              </h1>

              <p className="mt-6 text-base md:text-lg text-white/90 max-w-lg leading-relaxed">
                {COMPANY_CONFIG.activity} Planta industrial ubicada en Huayopata, La Convención,
                Cusco, con tradición familiar vinculada al té verde, té negro e infusiones.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a
                  href="/nosotros"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSeoRoute('/nosotros', 'nosotros');
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b border-white/50 pb-1.5 hover:text-[#EAC100] hover:border-[#EAC100] transition-colors"
                >
                  <span>Nuestra historia</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="/productos"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSeoRoute('/productos', 'productos');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#EAC100] text-[#092808] text-sm font-bold hover:bg-[#f6cf1a] transition-colors"
                >
                  <span>Ver catálogo histórico</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Official Page Brand Seal / Logo Card (image_80acd344.png) */}
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="bg-[#092808]/85 backdrop-blur-sm border border-[#EAC100]/45 p-4 max-w-[260px] w-full shadow-2xl">
                <img
                  src={assetUrl('/assets/optimized/prodenpex-logo.webp')}
                  alt="Té Mar PRODENPEX - Green Tea, Black Tea, Iced Tea"
                  width={512}
                  height={512}
                  decoding="async"
                  className="w-full aspect-square object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="pt-3 flex items-center justify-between text-[11px] uppercase tracking-wider text-white/80">
                  <span>{COMPANY_CONFIG.tradeName}</span>
                  <span className="text-[#EAC100] font-semibold">Huayopata · Cusco</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CATÁLOGO HISTÓRICO DE PRODUCTOS (Té Verde, Té Negro, Infusiones) */}
        <CatalogSection
          activeLine={activeTeaLine}
          onSelectLine={setActiveTeaLine}
          onInquireProduct={handleInquireFromCatalog}
        />

        {/* 3. NOSOTROS, ORIGEN HUAYOPATA, PRODUCCIÓN INDUSTRIAL Y MERCADOS */}
        <ProductionAndOriginSection onCommercialAction={handleCommercialAction} />

        {/* 4. MAPA INTERACTIVO EN GOOGLE MAPS (Huayopata, La Convención, Cusco) */}
        <Suspense
          fallback={
            <section
              id="mapa-huayopata"
              aria-label="Cargando mapa de Huayopata, Cusco"
              className="bg-[#FAF7EB] py-20 px-6 md:px-10 min-h-[540px] flex items-center justify-center border-t border-[#0B2909]/10"
            >
              <p className="text-sm text-[#0B2909]/70">
                Cargando mapa interactivo de Huayopata, Cusco...
              </p>
            </section>
          }
        >
          <PeruTeaMapsSection
            onSelectLocationForQuote={(locationLabel) => setPrefilledMarket(locationLabel)}
          />
        </Suspense>

        {/* 5. BLOG SOBRE BENEFICIOS DEL TÉ PERUANO */}
        <BlogSection
          articles={articles}
          selectedSlug={selectedArticleSlug}
          onSelectArticle={(art) => setSelectedArticleSlug(art ? art.slug : null)}
          onCreateArticle={handleCreateArticle}
        />

        {/* 6. CONTACTO EMPRESARIAL Y SOLICITUD DE COTIZACIÓN */}
        <ContactSection
          prefilledPurpose={prefilledPurpose}
          prefilledProduct={prefilledProduct}
          prefilledMarket={prefilledMarket}
        />

        {/* Sticker flotante del certificado debajo de Contacto */}
        <div className="bg-[#FAF7EB] pb-14 px-6 flex justify-center">
          <div className="bg-white px-6 py-4 rounded-xl shadow-lg border border-[#0B2909]/10 transition-transform duration-200 hover:-translate-y-1">
            <img
              src={assetUrl('/assets/optimized/iso-sticker.webp')}
              alt="Certificado ISO 9001:2015"
              width={600}
              height={231}
              loading="lazy"
              decoding="async"
              className="h-20 md:h-24 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-[#092808] text-white border-t border-white/10 px-6 md:px-10 py-10">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="flex items-center gap-3">
              <img
                src={assetUrl('/assets/optimized/prodenpex-logo.webp')}
                alt="Logo PRODENPEX Té Mar"
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
                className="w-10 h-10 object-cover border border-[#EAC100]/40"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#EAC100]">
                  {COMPANY_CONFIG.tradeName}
                </p>
                <p className="text-xs text-white/70">
                  {COMPANY_CONFIG.location.shortAddress}
                </p>
              </div>
            </div>

            <nav
              aria-label="Enlaces del pie de página"
              className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/75"
            >
              {SEO_ROUTES.slice(1).map((route) => (
                <a
                  key={route.path}
                  href={withBasePath(route.path)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSeoRoute(route.path, route.sectionId);
                  }}
                  className="hover:text-[#EAC100] transition-colors"
                >
                  {route.path.replace('/', '').replace(/\//g, ' · ').replace(/-/g, ' ')}
                </a>
              ))}
              <a href={withBasePath('/sitemap.xml')} className="hover:text-[#EAC100] transition-colors">
                sitemap.xml
              </a>
            </nav>

            <a
              href={withBasePath('/')}
              onClick={(e) => {
                e.preventDefault();
                navigateToSeoRoute('/', 'inicio');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#EAC100] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Volver al inicio</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/55">
            <span>
              © {new Date().getFullYear()} {COMPANY_CONFIG.tradeName}. Fabricante de té peruano en
              Huayopata, Cusco.
            </span>
            <span>RUC histórico publicado: {COMPANY_CONFIG.historicalRuc.value}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
