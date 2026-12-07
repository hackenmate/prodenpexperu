import {lazy, Suspense, useCallback, useEffect, useRef, useState} from 'react';
import {
  ArrowRight,
  Leaf,
  Share2,
} from 'lucide-react';
import {motion, MotionConfig} from 'motion/react';
import {Navbar} from './components/Navbar';
import {HeroPortada} from './components/HeroPortada';
import {CatalogSection} from './components/CatalogSection';
import {ProductionAndOriginSection} from './components/ProductionAndOriginSection';
import {BlogSection} from './components/BlogSection';
import {ContactSection} from './components/ContactSection';
import {CertificationsCarouselSection} from './components/CertificationsCarouselSection';
import {SharePage} from './components/SharePage';
import {ImageLightbox} from './components/ImageLightbox';
import {SLIDE_EASE} from './components/MotionPrimitives';
import {COMPANY_CONFIG} from './data/companyConfig';
import {SEED_BLOG_ARTICLES} from './data/blogSeed';
import {
  assetUrl,
  navigateToSeoRoute,
  SEO_ROUTES,
  stripBasePath,
  updateDocumentSeo,
  withBasePath,
} from './seo';
import {TeaLineId} from './types';

const PeruTeaMapsSection = lazy(() =>
  import('./components/PeruTeaMapsSection').then((m) => ({default: m.PeruTeaMapsSection}))
);

const SCROLL_SECTIONS = [
  'inicio',
  'productos',
  'nosotros',
  'origen-huayopata',
  'produccion',
  'mercados',
  'mapa-huayopata',
  'blog',
  'contacto',
  'certificaciones',
];

export default function App() {
  const [activePath, setActivePath] = useState<string>(() =>
    stripBasePath(window.location.pathname || '/')
  );
  const [activeSectionId, setActiveSectionId] = useState<string>('inicio');
  const [activeTeaLine, setActiveTeaLine] = useState<TeaLineId>('te-verde');
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [isLogoZoomed, setIsLogoZoomed] = useState(false);
  const [shouldLoadMap, setShouldLoadMap] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const p = stripBasePath(window.location.pathname || '/');
    return (
      p === '/ubicacion-huayopata' ||
      p.startsWith('/blog-beneficios-te-peruano') ||
      p === '/contacto' ||
      p === '/certificaciones'
    );
  });

  // Defer Google Maps JS bundle hydration until user scrolls or visits map/lower routes
  useEffect(() => {
    if (shouldLoadMap) return;
    if (
      activePath === '/ubicacion-huayopata' ||
      activePath.startsWith('/blog-beneficios-te-peruano') ||
      activePath === '/contacto' ||
      activePath === '/certificaciones'
    ) {
      setShouldLoadMap(true);
      return;
    }
    const onScroll = () => {
      if (window.scrollY > 180) {
        setShouldLoadMap(true);
      }
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, [shouldLoadMap, activePath]);

  // Google Maps Demo-Key quota defense listener
  useEffect(() => {
    const onQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  const [isUnknownRoute, setIsUnknownRoute] = useState(false);
  const pendingScrollSectionRef = useRef<string | null>(null);
  const prevPathRef = useRef<string>(activePath);

  // Sync descriptive SEO routes and browser history
  useEffect(() => {
    const syncPath = (rawPath: string) => {
      const path = stripBasePath(rawPath || '/');
      const comingFromShare = prevPathRef.current === '/compartir' && path !== '/compartir';
      prevPathRef.current = path;
      setActivePath(path);

      if (path.startsWith('/blog-beneficios-te-peruano/')) {
        const slug = path.replace('/blog-beneficios-te-peruano/', '').trim();
        setSelectedArticleSlug(slug || null);
        setIsUnknownRoute(false);
        setActiveSectionId('blog');
        pendingScrollSectionRef.current = comingFromShare ? 'blog' : null;
        return;
      }
      setSelectedArticleSlug(null);

      if (path === '/productos/te-verde') {
        setActiveTeaLine('te-verde');
      } else if (path === '/productos/te-negro') {
        setActiveTeaLine('te-negro');
      } else if (path === '/productos/te-rojo') {
        setActiveTeaLine('te-rojo');
      }

      const route = SEO_ROUTES.find((r) => r.path === path);
      if (route) {
        setIsUnknownRoute(false);
        setActiveSectionId(route.sectionId);
        updateDocumentSeo({
          title: route.title,
          description: route.description,
          path: route.path,
          indexable: route.indexable,
        });
        if (path !== '/compartir' && (comingFromShare || !document.getElementById(route.sectionId))) {
          pendingScrollSectionRef.current = route.sectionId;
        }
      } else {
        setIsUnknownRoute(true);
        document.title = 'Página no encontrada (404) | PRODENPEX s.a.c.';
        document
          .querySelector('meta[name="robots"]')
          ?.setAttribute('content', 'noindex, nofollow');
        document.querySelector('link[rel="canonical"]')?.remove();
      }
    };

    syncPath(window.location.pathname || '/');

    const handlePopState = () => syncPath(window.location.pathname || '/');
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // ScrollSpy via IntersectionObserver across all page sections + bottom-of-page guard for Contacto
  useEffect(() => {
    if (activePath === '/compartir') return;

    const sectionRatio = new Map<string, number>();

    const updateClosestSection = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100;
      if (nearBottom) {
        setActiveSectionId('certificaciones');
        return;
      }

      let bestId = '';
      let bestScore = -1;
      for (const id of SCROLL_SECTIONS) {
        const ratio = sectionRatio.get(id) ?? 0;
        if (ratio > bestScore) {
          bestScore = ratio;
          bestId = id;
        }
      }

      if (bestScore > 0 && bestId) {
        setActiveSectionId(bestId);
        return;
      }

      // Positional fallback relative to viewport anchor line
      const anchorY = 140;
      let fallbackId = 'inicio';
      for (const id of SCROLL_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY && rect.bottom > anchorY) {
          fallbackId = id;
          break;
        }
      }
      setActiveSectionId(fallbackId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.getAttribute('id');
          if (id) {
            sectionRatio.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          }
        }
        updateClosestSection();
      },
      {
        rootMargin: '-18% 0px -48% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    const observeAll = () => {
      for (const id of SCROLL_SECTIONS) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    };

    observeAll();
    // Re-observe once lazy Maps section resolves
    const lazyRetry = window.setTimeout(observeAll, 900);

    window.addEventListener('scroll', updateClosestSection, {passive: true});
    return () => {
      window.clearTimeout(lazyRetry);
      observer.disconnect();
      window.removeEventListener('scroll', updateClosestSection);
    };
  }, [activePath, shouldLoadMap]);

  // Deterministically scroll after route/view mount (including direct deep-link loads)
  useEffect(() => {
    if (activePath === '/compartir') return;
    const sectionId = pendingScrollSectionRef.current;
    if (!sectionId) return;
    pendingScrollSectionRef.current = null;

    const rafId = window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [activePath]);

  useEffect(() => {
    const initialRoute = SEO_ROUTES.find((r) => r.path === stripBasePath(window.location.pathname || '/'));
    if (initialRoute && initialRoute.path !== '/' && initialRoute.path !== '/compartir') {
      const rafId = window.requestAnimationFrame(() => {
        document.getElementById(initialRoute.sectionId)?.scrollIntoView({behavior: 'smooth', block: 'start'});
      });
      return () => window.cancelAnimationFrame(rafId);
    }
  }, []);

  const handleOpenLogoZoom = useCallback(() => setIsLogoZoomed(true), []);
  const handleCloseLogoZoom = useCallback(() => setIsLogoZoomed(false), []);
  const handleSelectArticle = useCallback(
    (art: (typeof SEED_BLOG_ARTICLES)[number] | null) =>
      setSelectedArticleSlug(art ? art.slug : null),
    []
  );

  // Update SEO metadata when landing directly on a legacy article slug
  useEffect(() => {
    if (!selectedArticleSlug) return;
    const found = SEED_BLOG_ARTICLES.find((a) => a.slug === selectedArticleSlug);
    if (found) {
      setIsUnknownRoute(false);
      updateDocumentSeo({
        title: `${found.title} | Estudios PRODENPEX s.a.c.`,
        description: found.excerpt.slice(0, 155),
        path: `/blog-beneficios-te-peruano/${found.slug}`,
      });
    } else {
      setIsUnknownRoute(true);
      document.title = 'Página no encontrada (404) | PRODENPEX s.a.c.';
      document
        .querySelector('meta[name="robots"]')
        ?.setAttribute('content', 'noindex, nofollow');
      document.querySelector('link[rel="canonical"]')?.remove();
    }
  }, [selectedArticleSlug]);

  const footerRoutes = SEO_ROUTES.filter(
    (r) =>
      r.path !== '/productos/te-verde' &&
      r.path !== '/productos/te-negro' &&
      r.path !== '/productos/te-rojo' &&
      r.path !== '/compartir'
  );
  const shareRoute = SEO_ROUTES.find((r) => r.path === '/compartir');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF7EB] text-[#174B14]">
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

        <Navbar activeSectionId={activeSectionId} onOpenLogoZoom={handleOpenLogoZoom} />

        <main className="flex-1">
          {activePath === '/compartir' ? (
            <motion.div
              key="route-compartir"
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.25, ease: SLIDE_EASE}}
            >
              <SharePage
                onSelectRoute={(path, sectionId) => {
                  pendingScrollSectionRef.current = sectionId;
                  navigateToSeoRoute(path, sectionId);
                }}
                onOpenLogoZoom={handleOpenLogoZoom}
              />
            </motion.div>
          ) : (
            <div key="route-main-deck">
              {isUnknownRoute && (
                <div
                  role="alert"
                  className="bg-[#EAC100] text-[#174B14] px-6 py-3 text-sm font-medium flex flex-wrap items-center justify-center gap-3 border-b border-[#174B14]/15"
                >
                  <span>La ruta solicitada no existe (404).</span>
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsUnknownRoute(false);
                      navigateToSeoRoute('/', 'inicio');
                    }}
                    className="font-bold underline hover:text-[#246E12]"
                  >
                    Volver a la página principal de PRODENPEX s.a.c.
                  </a>
                </div>
              )}

              {/* 1. HERO PORTADA (#174B14) */}
              <HeroPortada />

              {/* 2. PRODUCTOS A GRANEL (#FAF7EB) */}
              <CatalogSection
                activeLine={activeTeaLine}
                onSelectLine={setActiveTeaLine}
              />

              {/* 3. NOSOTROS (#174B14), HUAYOPATA (#FAF7EB), PRODUCCIÓN (#174B14), MERCADOS (#FAF7EB) */}
              <ProductionAndOriginSection />

              {/* 4. MAPA EN GOOGLE MAPS (#174B14) */}
              {shouldLoadMap ? (
                <Suspense
                  fallback={
                    <section
                      id="mapa-huayopata"
                      data-scroll-section="mapa-huayopata"
                      aria-label="Cargando mapa de Huayopata, Cusco"
                      className="bg-[#174B14] text-white py-12 px-6 md:px-10 min-h-[380px] flex items-center justify-center"
                    >
                      <p className="text-base text-white/90">
                        Cargando mapa interactivo de Huayopata, Cusco...
                      </p>
                    </section>
                  }
                >
                  <PeruTeaMapsSection />
                </Suspense>
              ) : (
                <section
                  id="mapa-huayopata"
                  data-scroll-section="mapa-huayopata"
                  aria-label="Ubicación en Huayopata, Cusco"
                  className="bg-[#174B14] text-white py-12 px-6 md:px-10 min-h-[380px] flex items-center justify-center"
                >
                  <p className="text-base text-white/90">
                    Cargando mapa interactivo de Huayopata, Cusco...
                  </p>
                </section>
              )}

              {/* 5. ESTUDIOS COMPLEMENTARIOS (#FAF7EB) */}
              <BlogSection
                articles={SEED_BLOG_ARTICLES}
                selectedSlug={selectedArticleSlug}
                onSelectArticle={handleSelectArticle}
              />

              {/* 6. CONTACTO COMERCIAL (#174B14) */}
              <ContactSection />

              {/* 7. CERTIFICADO ISO 9001 (#FAF7EB) */}
              <CertificationsCarouselSection />
            </div>
          )}
        </main>

        {/* FOOTER */}
        <footer className="bg-[linear-gradient(180deg,#10360E_0%,#0B280A_100%)] text-white border-t-2 border-[#EAC100] px-4 sm:px-6 md:px-10 py-10 sm:py-12">
          <div className="max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-8 border-b border-white/15 items-start">
              {/* Left 4 Cols: Brand & Plant */}
              <div className="md:col-span-4 space-y-4">
                <div className="flex items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => setIsLogoZoomed(true)}
                    aria-label="Ampliar logo oficial Té MAR PRODENPEX s.a.c."
                    className="w-14 h-14 rounded-2xl overflow-hidden bg-[#174B14] border border-[#EAC100]/50 shadow-md shrink-0 hover:scale-105 transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] cursor-zoom-in"
                  >
                    <img
                      src={assetUrl(COMPANY_CONFIG.logo.src)}
                      alt={COMPANY_CONFIG.logo.alt}
                      width={56}
                      height={56}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                  <div>
                    <p className="font-display text-2xl sm:text-[26px] font-extrabold uppercase tracking-wide leading-none">
                      <span className="text-white">
                        PRODENPEX{' '}
                        <span className="normal-case font-sans text-sm font-semibold tracking-normal text-white/90">
                          s.a.c.
                        </span>
                      </span>{' '}
                      <span className="text-[#EAC100]">- {COMPANY_CONFIG.brandMarkName}</span>
                    </p>
                    <p className="text-xs sm:text-sm text-white/75 mt-1">
                      Fábrica de Té MAR
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-xs">
                  {COMPANY_CONFIG.location.shortAddress}
                </p>
              </div>

              {/* Center 5 Cols: Clean 2-Column Structured Navigation */}
              <nav
                aria-label="Enlaces del pie de página"
                className="md:col-span-5 space-y-3"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-[#EAC100]">
                  Secciones del sitio
                </p>
                <ul className="grid grid-cols-2 gap-x-6 sm:gap-x-10 gap-y-2.5">
                  {footerRoutes.map((route) => (
                    <li key={route.path}>
                      <a
                        href={withBasePath(route.path)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToSeoRoute(route.path, route.sectionId);
                        }}
                        className="inline-block text-xs sm:text-sm font-medium text-white/85 hover:text-[#EAC100] hover:underline underline-offset-4 transition-colors py-0.5"
                      >
                        {route.footerLabel}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Right 3 Cols: Quick Actions */}
              <div className="md:col-span-3 flex flex-col md:items-end gap-3.5">
                <p className="text-xs font-bold uppercase tracking-widest text-[#EAC100]">
                  Acceso directo
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-3 w-full md:w-[220px]">
                  {shareRoute && (
                    <a
                      href={withBasePath(shareRoute.path)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToSeoRoute(shareRoute.path, shareRoute.sectionId);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-white/25 bg-white/5 hover:border-[#EAC100] hover:text-[#EAC100] text-xs sm:text-sm font-semibold text-white transition-all whitespace-nowrap"
                    >
                      <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{shareRoute.footerLabel}</span>
                    </a>
                  )}
                  <a
                    href={withBasePath('/')}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSeoRoute('/', 'inicio');
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[#EAC100]/80 bg-white/5 hover:bg-[#EAC100] text-xs sm:text-sm font-bold text-white hover:text-[#174B14] transition-all whitespace-nowrap"
                  >
                    <span>Volver al inicio</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-white/75">
              <span>
                © {new Date().getFullYear()} {COMPANY_CONFIG.legalName} · Fábrica de {COMPANY_CONFIG.brandMarkName} · Huayopata, Cusco, Perú.
              </span>
              <span className="inline-flex items-center gap-2 font-bold text-[#EAC100] tabular-nums shrink-0">
                <Leaf className="w-4 h-4 text-[#49A026] shrink-0" aria-hidden="true" />
                <span>RUC: {COMPANY_CONFIG.ruc.value}</span>
              </span>
            </div>
          </div>
        </footer>
        <ImageLightbox
          isOpen={isLogoZoomed}
          src={COMPANY_CONFIG.logo.src}
          alt={COMPANY_CONFIG.logo.alt}
          ariaLabel="Logo oficial Té MAR PRODENPEX s.a.c. ampliado"
          maxWidthClass="max-w-xl"
          onClose={handleCloseLogoZoom}
        />
      </div>
    </MotionConfig>
  );
}
