import {lazy, Suspense, useCallback, useEffect, useRef, useState} from 'react';
import {ArrowDown, ArrowUpRight, Pause, Play} from 'lucide-react';
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {Navbar} from './components/Navbar';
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
  slugifySpanish,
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

  const heroRef = useRef<HTMLElement | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isHeroVideoReady, setIsHeroVideoReady] = useState(false);
  const [isHeroVideoPlaying, setIsHeroVideoPlaying] = useState(true);

  const {scrollYProgress: heroScrollProgress} = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(heroScrollProgress, [0, 1], ['0%', '14%']);
  const heroBgScale = useTransform(heroScrollProgress, [0, 1], [1.04, 1.12]);

  useEffect(() => {
    const videoEl = heroVideoRef.current;
    if (!videoEl) return;
    if (prefersReducedMotion) {
      videoEl.pause();
      setIsHeroVideoPlaying(false);
      return;
    }
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise
        .then(() => setIsHeroVideoPlaying(true))
        .catch(() => setIsHeroVideoPlaying(false));
    }
  }, [prefersReducedMotion]);

  const toggleHeroVideo = useCallback(() => {
    const videoEl = heroVideoRef.current;
    if (!videoEl) return;
    if (videoEl.paused) {
      videoEl
        .play()
        .then(() => setIsHeroVideoPlaying(true))
        .catch(() => {});
    } else {
      videoEl.pause();
      setIsHeroVideoPlaying(false);
    }
  }, []);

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
      const slugBase = slugifySpanish(payload.title);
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

                {/* 1. HERO SECTION (Instant LCP base + smooth cross-fade into harvesting video, cinematic grading, parallax & editorial controls) */}
                <section
                  ref={heroRef}
                  id="inicio"
                  aria-labelledby="hero-heading"
                  className="relative min-h-[520px] lg:min-h-[580px] flex items-center bg-[#092808] text-white overflow-hidden"
                >
                  <motion.div
                    style={{y: heroBgY, scale: heroBgScale}}
                    className="absolute inset-0 pointer-events-none origin-center will-change-transform"
                    aria-hidden="true"
                  >
                    {/* Instant LCP fallback layer while video buffers or when paused */}
                    <img
                      src={assetUrl('/assets/optimized/hero_peru_tea_plantation.webp')}
                      alt="Plantaciones y cosecha de té en Huayopata, Cusco, Perú"
                      width={1376}
                      height={768}
                      fetchPriority="high"
                      decoding="sync"
                      className="w-full h-full object-cover object-center brightness-[0.9] contrast-[1.06] saturate-[1.08]"
                      referrerPolicy="no-referrer"
                    />

                    {/* Ambient Harvesting Video Layer */}
                    <video
                      ref={heroVideoRef}
                      src={assetUrl('/assets/aistudio/gemini_generated_video_4ce4c131_54f4af13.mp4')}
                      poster={assetUrl('/assets/optimized/hero_peru_tea_plantation.webp')}
                      autoPlay={!prefersReducedMotion}
                      loop
                      muted
                      playsInline
                      preload="auto"
                      onCanPlay={() => setIsHeroVideoReady(true)}
                      onLoadedData={() => setIsHeroVideoReady(true)}
                      className={`absolute inset-0 w-full h-full object-cover object-[58%_35%] brightness-[0.92] contrast-[1.08] saturate-[1.12] transition-opacity duration-700 ease-out ${
                        isHeroVideoReady ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </motion.div>

                  {/* Multi-layer Cinematic Scrims: Editorial Contrast + Sunlit Gold Rim Glow */}
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-[#061C05]/92 via-[#061C05]/58 to-[#061C05]/18 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#061C05]/80 via-transparent to-[#061C05]/45 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(ellipse at 74% 24%, rgba(234, 193, 0, 0.16) 0%, rgba(30, 93, 12, 0.08) 42%, transparent 72%)',
                    }}
                    aria-hidden="true"
                  />

                  {/* Subtle Editorial Video Playback Control */}
                  <button
                    type="button"
                    onClick={toggleHeroVideo}
                    aria-label={isHeroVideoPlaying ? 'Pausar video de cosecha' : 'Reproducir video de cosecha'}
                    className="absolute bottom-5 right-6 md:right-10 z-20 inline-flex items-center gap-2 px-3 py-1.5 bg-[#092808]/75 backdrop-blur-sm border border-white/20 text-[11px] font-semibold uppercase tracking-wider text-white/85 hover:text-[#EAC100] hover:border-[#EAC100]/60 transition-colors cursor-pointer"
                  >
                    {isHeroVideoPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-[#EAC100]" aria-hidden="true" />
                        <span>Pausar fondo</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-[#EAC100]" aria-hidden="true" />
                        <span>Reproducir fondo</span>
                      </>
                    )}
                  </button>

                  <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-10 py-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-8">
                      <motion.div
                        initial={{opacity: 0, x: -16}}
                        animate={{opacity: 1, x: 0}}
                        transition={{duration: 0.45, ease: SLIDE_EASE}}
                        className="flex items-center gap-3 mb-5"
                      >
                        <motion.span
                          initial={{scaleX: 0}}
                          animate={{scaleX: 1}}
                          transition={{duration: 0.5, ease: SLIDE_EASE}}
                          className="w-8 h-[2px] bg-[#EAC100] origin-left"
                          aria-hidden="true"
                        />
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAC100]">
                          Fábrica de té en Perú · Huayopata, Cusco
                        </span>
                      </motion.div>

                      <h1
                        id="hero-heading"
                        className="font-display font-extrabold uppercase tracking-tight leading-[0.92] text-white"
                        style={{fontSize: 'clamp(3.25rem, 6.5vw, 5.75rem)'}}
                      >
                        <motion.span
                          initial={{opacity: 0, y: 20}}
                          animate={{opacity: 1, y: 0}}
                          transition={{duration: 0.45, delay: 0.06, ease: SLIDE_EASE}}
                          className="block"
                        >
                          DESDE
                        </motion.span>
                        <motion.span
                          initial={{opacity: 0, y: 20}}
                          animate={{opacity: 1, y: 0}}
                          transition={{duration: 0.45, delay: 0.14, ease: SLIDE_EASE}}
                          className="block"
                        >
                          PERÚ,
                        </motion.span>
                        <motion.span
                          initial={{opacity: 0, y: 20}}
                          animate={{opacity: 1, y: 0}}
                          transition={{duration: 0.45, delay: 0.22, ease: SLIDE_EASE}}
                          className="block text-[#EAC100]"
                        >
                          AL MUNDO.
                        </motion.span>
                      </h1>

                      <motion.p
                        initial={{opacity: 0, y: 16}}
                        animate={{opacity: 1, y: 0}}
                        transition={{duration: 0.48, delay: 0.28, ease: SLIDE_EASE}}
                        className="mt-5 text-base md:text-lg text-white/90 max-w-md leading-relaxed"
                      >
                        Procesamiento, fabricación y envasado de té verde, té negro e infusiones en
                        Huayopata, Cusco.
                      </motion.p>

                      <motion.div
                        initial={{opacity: 0, y: 14}}
                        animate={{opacity: 1, y: 0}}
                        transition={{duration: 0.45, delay: 0.34, ease: SLIDE_EASE}}
                        className="mt-10 flex flex-wrap items-center gap-6"
                      >
                        <motion.a
                          whileHover={{y: -1}}
                          href="/nosotros"
                          onClick={(e) => {
                            e.preventDefault();
                            navigateToSeoRoute('/nosotros', 'nosotros');
                          }}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b border-white/50 pb-1.5 hover:text-[#EAC100] hover:border-[#EAC100] transition-colors"
                        >
                          <span>Nuestra historia</span>
                          <ArrowDown className="w-4 h-4" aria-hidden="true" />
                        </motion.a>

                        <motion.a
                          whileHover={{y: -2}}
                          whileTap={{scale: 0.98}}
                          href="/productos"
                          onClick={(e) => {
                            e.preventDefault();
                            navigateToSeoRoute('/productos', 'productos');
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#EAC100] text-[#092808] text-sm font-bold hover:bg-[#f6cf1a] transition-colors"
                        >
                          <span>Ver catálogo histórico</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </motion.a>
                      </motion.div>
                    </div>

                    {/* Official Page Brand Seal / Logo Card */}
                    <div className="lg:col-span-4 flex lg:justify-end">
                      <motion.div
                        initial={{opacity: 0, y: 20, scale: 0.96}}
                        animate={{opacity: 1, y: 0, scale: 1}}
                        transition={{duration: 0.55, delay: 0.2, ease: SLIDE_EASE}}
                        whileHover={{y: -4}}
                        className="bg-[#092808]/85 backdrop-blur-sm border border-[#EAC100]/45 p-4 max-w-[260px] w-full shadow-2xl"
                      >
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
                      </motion.div>
                    </div>
                  </div>
                </section>

                {/* 2. CATÁLOGO HISTÓRICO DE PRODUCTOS */}
                <CatalogSection
                  activeLine={activeTeaLine}
                  onSelectLine={setActiveTeaLine}
                  onInquireProduct={handleInquireFromCatalog}
                />

                {/* 3. NOSOTROS, ORIGEN HUAYOPATA, PRODUCCIÓN INDUSTRIAL Y MERCADOS */}
                <ProductionAndOriginSection onCommercialAction={handleCommercialAction} />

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
                <SlideReveal direction="zoom" className="bg-[#FAF7EB] pt-0 pb-8 px-6 flex justify-center">
                  <motion.div
                    whileHover={{y: -4, scale: 1.02}}
                    transition={{duration: 0.22, ease: SLIDE_EASE}}
                    className="bg-white px-6 py-4 rounded-xl shadow-lg border border-[#0B2909]/10"
                  >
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
