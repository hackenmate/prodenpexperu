import {lazy, Suspense, useEffect, useRef, useState} from 'react';
import {
  ArrowRight,
  Compass,
  Factory,
  FileText,
  Handshake,
  Leaf,
  Mail,
  MapPin,
  Share2,
  Users,
} from 'lucide-react';
import {motion, MotionConfig} from 'motion/react';
import {Navbar} from './components/Navbar';
import {HeroPortada} from './components/HeroPortada';
import {CatalogSection} from './components/CatalogSection';
import {ProductionAndOriginSection} from './components/ProductionAndOriginSection';
import {BlogSection} from './components/BlogSection';
import {ContactSection} from './components/ContactSection';
import {SharePage} from './components/SharePage';
import {SLIDE_EASE} from './components/MotionPrimitives';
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
import {BlogArticle, TeaLineId} from './types';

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
];

export default function App() {
  const [activePath, setActivePath] = useState<string>(() =>
    stripBasePath(window.location.pathname || '/')
  );
  const [activeSectionId, setActiveSectionId] = useState<string>('inicio');
  const [activeTeaLine, setActiveTeaLine] = useState<TeaLineId>('te-verde');
  const [articles, setArticles] = useState<BlogArticle[]>(SEED_BLOG_ARTICLES);
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [shouldLoadMap, setShouldLoadMap] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.location.pathname.includes('ubicacion-huayopata')
  );

  // Defer Google Maps JS bundle hydration until user scrolls or visits map route
  useEffect(() => {
    if (shouldLoadMap) return;
    if (activePath === '/ubicacion-huayopata') {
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

  // Load Blog articles from backend (skip on static hosts like GitHub Pages)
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
        if (path !== '/compartir' && (path !== '/' || comingFromShare)) {
          pendingScrollSectionRef.current = route.sectionId;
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

  // ScrollSpy via IntersectionObserver across all page sections + bottom-of-page guard for Contacto
  useEffect(() => {
    if (activePath === '/compartir') return;

    const sectionRatio = new Map<string, number>();

    const updateClosestSection = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100;
      if (nearBottom) {
        setActiveSectionId('contacto');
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
  }, [activePath]);

  // Deterministically scroll after route/view mount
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

  const footerRoutes = SEO_ROUTES.filter(
    (r) =>
      r.path !== '/' &&
      r.path !== '/productos/te-verde' &&
      r.path !== '/productos/te-negro'
  );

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

        <Navbar activeSectionId={activeSectionId} />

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
                    Volver a la página principal de PRODENPEX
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

              {/* 5. BLOG (#FAF7EB) */}
              <BlogSection
                articles={articles}
                selectedSlug={selectedArticleSlug}
                onSelectArticle={(art) => setSelectedArticleSlug(art ? art.slug : null)}
              />

              {/* 6. CONTACTO COMERCIAL & ISO 9001:2015 (#174B14) */}
              <ContactSection />
            </div>
          )}
        </main>

        {/* FOOTER */}
        <footer className="bg-[radial-gradient(ellipse_at_top_right,rgba(36,110,18,0.28),transparent_55%),linear-gradient(180deg,#10360E_0%,#0B280A_100%)] text-white border-t-2 border-[#EAC100] px-4 sm:px-6 md:px-10 py-8 sm:py-10">
          <div className="max-w-[1440px] mx-auto">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-8 border-b border-[#246E12]/55">
              {/* Brand Block */}
              <div className="flex items-center gap-3.5 sm:gap-4 shrink-0">
                <img
                  src={assetUrl('/assets/optimized/prodenpex-logo.webp')}
                  alt="Logo PRODENPEX Té MAR"
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-contain bg-[#174B14] border border-[#EAC100]/50 shadow-md shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="space-y-1">
                  <p className="font-display text-2xl sm:text-[28px] font-extrabold uppercase tracking-wide leading-none">
                    <span className="text-white">
                      {COMPANY_CONFIG.tradeName}{' '}
                      <span className="normal-case font-sans text-sm sm:text-base font-semibold tracking-normal text-white/90">
                        s.a.c.
                      </span>
                    </span>{' '}
                    <span className="text-[#EAC100]">- {COMPANY_CONFIG.brandMarkName}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-white/80 leading-snug max-w-[260px]">
                    Fábrica de Té MAR · {COMPANY_CONFIG.location.shortAddress}
                  </p>
                </div>
              </div>

              {/* Centered Icon + Label Route Grid Flanked by Hairline Dividers */}
              <nav
                aria-label="Enlaces del pie de página"
                className="w-full lg:w-auto lg:flex-1 lg:border-x lg:border-white/20 lg:px-8"
              >
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap lg:justify-center gap-x-4 sm:gap-x-8 gap-y-4 sm:gap-y-5 max-w-[680px] mx-auto">
                  {footerRoutes.map((route) => {
                    const FooterIcon =
                      route.path === '/productos'
                        ? Leaf
                        : route.path === '/nosotros'
                          ? Users
                          : route.path === '/origen-huayopata'
                            ? MapPin
                            : route.path === '/produccion-industrial'
                              ? Factory
                              : route.path === '/mercados'
                                ? Handshake
                                : route.path === '/ubicacion-huayopata'
                                  ? Compass
                                  : route.path === '/blog-beneficios-te-peruano'
                                    ? FileText
                                    : route.path === '/contacto'
                                      ? Mail
                                      : Share2;
                    return (
                      <a
                        key={route.path}
                        href={withBasePath(route.path)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToSeoRoute(route.path, route.sectionId);
                        }}
                        className="group flex flex-col items-start lg:items-center text-left lg:text-center gap-1.5 lg:min-w-[108px] text-xs sm:text-[13px] font-medium text-white/85 hover:text-[#EAC100] transition-colors py-1"
                      >
                        <FooterIcon
                          className="w-5 h-5 text-white/85 group-hover:text-[#EAC100] transition-colors shrink-0"
                          aria-hidden="true"
                        />
                        <span className="leading-tight">{route.footerLabel}</span>
                      </a>
                    );
                  })}
                </div>
              </nav>

              {/* Right Return CTA */}
              <a
                href={withBasePath('/')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSeoRoute('/', 'inicio');
                }}
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] w-full sm:w-auto px-6 py-2.5 rounded-full border-2 border-[#EAC100]/85 bg-white/5 hover:bg-[#EAC100] text-sm font-bold text-white hover:text-[#174B14] transition-all whitespace-nowrap shrink-0"
              >
                <span>Volver al inicio</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-white/80">
              <span>
                © {new Date().getFullYear()} {COMPANY_CONFIG.legalName} ({COMPANY_CONFIG.factoryName}), Fabricante de té verde y té negro a granel en Huayopata, Cusco.
              </span>
              <div className="flex items-center gap-4 shrink-0">
                <span className="hidden sm:block h-5 w-px bg-white/20" aria-hidden="true" />
                <span className="inline-flex items-center gap-2 font-bold text-[#EAC100]">
                  <Leaf className="w-4 h-4 text-[#49A026] shrink-0" aria-hidden="true" />
                  <span>RUC: {COMPANY_CONFIG.ruc.value}</span>
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
