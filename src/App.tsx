import {lazy, Suspense, useEffect, useRef, useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {motion, MotionConfig} from 'motion/react';
import {Navbar} from './components/Navbar';
import {HeroPortada} from './components/HeroPortada';
import {CatalogSection} from './components/CatalogSection';
import {ProductionAndOriginSection} from './components/ProductionAndOriginSection';
import {BlogSection} from './components/BlogSection';
import {ContactSection} from './components/ContactSection';
import {SharePage} from './components/SharePage';
import {SLIDE_EASE, SlideReveal} from './components/MotionPrimitives';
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

export default function App() {
  const [activePath, setActivePath] = useState<string>(() =>
    stripBasePath(window.location.pathname || '/')
  );
  const [activeTeaLine, setActiveTeaLine] = useState<TeaLineId>('te-verde');
  const [articles, setArticles] = useState<BlogArticle[]>(SEED_BLOG_ARTICLES);
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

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
        pendingScrollSectionRef.current = comingFromShare ? 'blog' : null;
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

  // Deterministically scroll after route/view mount (prevents race when leaving /compartir)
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

  return (
    <MotionConfig reducedMotion="user">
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
            <motion.div
              key="route-main-deck"
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.2}}
            >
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

                {/* 1. HERO PORTADA (Video de entrada + animación del logo hacia el costado superior derecho) */}
                <HeroPortada />

                {/* 2. CATÁLOGO HISTÓRICO DE PRODUCTOS */}
                <CatalogSection
                  activeLine={activeTeaLine}
                  onSelectLine={setActiveTeaLine}
                />

                {/* 3. NOSOTROS, ORIGEN HUAYOPATA, PRODUCCIÓN INDUSTRIAL Y MERCADOS */}
                <ProductionAndOriginSection />

                {/* 4. MAPA INTERACTIVO EN GOOGLE MAPS (Fábrica De Té Yanayaco - Huayopata, Cusco) */}
                <Suspense
                  fallback={
                    <section
                      id="mapa-huayopata"
                      aria-label="Cargando mapa de Huayopata, Cusco"
                      className="bg-[#FAF7EB] py-12 px-6 md:px-10 min-h-[380px] flex items-center justify-center border-t border-[#0B2909]/10"
                    >
                      <p className="text-sm text-[#0B2909]/70">
                        Cargando mapa interactivo de Huayopata, Cusco...
                      </p>
                    </section>
                  }
                >
                  <PeruTeaMapsSection />
                </Suspense>

                {/* 5. BLOG SOBRE BENEFICIOS DEL TÉ PERUANO */}
                <BlogSection
                  articles={articles}
                  selectedSlug={selectedArticleSlug}
                  onSelectArticle={(art) => setSelectedArticleSlug(art ? art.slug : null)}
                />

                {/* 6. CONTACTO EMPRESARIAL */}
                <ContactSection />

                {/* Sticker flotante del certificado debajo de Contacto */}
                <SlideReveal direction="zoom" className="bg-[#FAF7EB] pt-0 pb-8 px-6 flex justify-center">
                  <motion.div
                    whileHover={{y: -4, scale: 1.025}}
                    transition={{duration: 0.22, ease: SLIDE_EASE}}
                    className="relative overflow-hidden px-7 py-4.5 rounded-xl border border-slate-400/75 ring-1 ring-inset ring-white/85 bg-[linear-gradient(135deg,#d7dee6_0%,#f8fafc_20%,#b4c0cc_44%,#ffffff_53%,#cdd6e0_76%,#98a4b3_100%)] shadow-[0_12px_28px_-8px_rgba(15,23,42,0.28),inset_0_1px_1px_rgba(255,255,255,0.95)]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/55 via-transparent to-slate-500/15"
                    />
                    <img
                      src={assetUrl('/assets/optimized/iso-sticker.webp')}
                      alt="Certificado ISO 9001:2015"
                      width={600}
                      height={231}
                      loading="lazy"
                      decoding="async"
                      className="relative z-10 h-20 md:h-24 w-auto object-contain mix-blend-multiply grayscale contrast-[1.22] brightness-[0.96] drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]"
                      referrerPolicy="no-referrer"
                    />
                    <motion.div
                      aria-hidden="true"
                      initial={{x: '-140%'}}
                      animate={{x: '240%'}}
                      transition={{
                        repeat: Infinity,
                        repeatDelay: 3,
                        duration: 1.5,
                        ease: 'easeInOut',
                      }}
                      className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 z-20 skew-x-[-24deg] bg-gradient-to-r from-transparent via-white/75 to-transparent"
                    />
                  </motion.div>
                </SlideReveal>
            </motion.div>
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
                <a
                  href={withBasePath('/sitemap.xml')}
                  className="hover:text-[#EAC100] transition-colors"
                >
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
                © {new Date().getFullYear()} {COMPANY_CONFIG.tradeName}. Fabricante de té peruano
                en Huayopata, Cusco.
              </span>
              <span>RUC histórico publicado: {COMPANY_CONFIG.historicalRuc.value}</span>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
