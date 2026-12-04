import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Check, Share2, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {BlogArticle, BlogCategory} from '../types';
import {assetUrl, navigateToSeoRoute, withBasePath} from '../seo';
import {SLIDE_EASE, SlideReveal} from './MotionPrimitives';
import {TeaSprigIcon} from './TeaIcons';

interface BlogSectionProps {
  articles: BlogArticle[];
  selectedSlug: string | null;
  onSelectArticle: (article: BlogArticle | null) => void;
}

const CATEGORIES: Array<'Todos' | BlogCategory> = [
  'Todos',
  'Té Verde',
  'Té Negro',
  'Origen y Tradición',
];

export const BlogSection: React.FC<BlogSectionProps> = ({
  articles,
  selectedSlug,
  onSelectArticle,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<'Todos' | BlogCategory>('Todos');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'Todos') return articles;
    return articles.filter((art) => art.category === activeCategory);
  }, [articles, activeCategory]);

  const activeArticle = useMemo(
    () => articles.find((a) => a.slug === selectedSlug) || null,
    [articles, selectedSlug]
  );

  const handleCloseArticle = () => {
    onSelectArticle(null);
    navigateToSeoRoute('/blog-beneficios-te-peruano', 'blog');
  };

  useEffect(() => {
    if (!activeArticle) return;

    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      const firstFocusable = modalRef.current?.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSelectArticle(null);
        navigateToSeoRoute('/blog-beneficios-te-peruano', 'blog');
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => !el.hasAttribute('disabled'));
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [activeArticle, onSelectArticle]);

  const handleOpenArticle = (article: BlogArticle) => {
    onSelectArticle(article);
    navigateToSeoRoute(`/blog-beneficios-te-peruano/${article.slug}`, 'blog', {
      title: `${article.title} | Blog PRODENPEX`,
      description: article.excerpt.slice(0, 155),
    });
  };

  const handleShare = async (slug: string) => {
    const shareUrl = `${window.location.origin}${withBasePath(`/blog-beneficios-te-peruano/${slug}`)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <section
      id="blog"
      data-scroll-section="blog"
      aria-labelledby="blog-heading"
      className="bg-[#FAF7EB] text-[#174B14] py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <SlideReveal
          direction="left"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 sm:mb-8"
        >
          <div>
            <p className="text-xs sm:text-[13px] font-bold uppercase tracking-widest text-[#246E12]">
              Blog Informativo · Té Peruano y Huayopata
            </p>
            <h2
              id="blog-heading"
              className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-[#174B14] leading-[0.95] mt-2 text-balance"
            >
              BENEFICIOS DEL
              <br />
              <span className="text-[#246E12]">TÉ PERUANO.</span>
            </h2>
          </div>

          <div
            className="grid grid-cols-2 sm:inline-flex items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-white border border-[#174B14]/12 w-full sm:w-auto shadow-xs"
            role="tablist"
            aria-label="Filtrar artículos por categoría"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[44px] px-3 sm:px-4 py-2 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#174B14] text-[#EAC100] shadow-sm'
                      : 'bg-transparent text-[#174B14] hover:bg-[#174B14]/8'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </SlideReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={prefersReducedMotion ? false : {opacity: 0}}
            animate={{opacity: 1}}
            exit={prefersReducedMotion ? undefined : {opacity: 0}}
            transition={{duration: 0.16, ease: SLIDE_EASE}}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="group rounded-3xl border border-[#174B14]/12 bg-white flex flex-col justify-between overflow-hidden hover:border-[#174B14]/35 hover:shadow-md transition-all duration-200 shadow-xs"
              >
                <div>
                  <div
                    className={`aspect-[16/10] w-full overflow-hidden ${
                      article.image.includes('image_cb50fcd0')
                        ? 'bg-white border-b border-[#174B14]/10 p-3'
                        : 'bg-[#174B14]'
                    }`}
                  >
                    <img
                      src={assetUrl(article.image)}
                      alt={article.title}
                      width={1536}
                      height={1024}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                        article.image.includes('image_cb50fcd0')
                          ? 'object-contain'
                          : `object-cover ${
                              article.image.includes('image_66493ee5')
                                ? 'object-[center_28%]'
                                : 'object-center'
                            }`
                      }`}
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#246E12] font-bold uppercase tracking-wider">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5">
                          <TeaSprigIcon className="w-4 h-4 shrink-0" />
                          <span>{article.category}</span>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#174B14]/75 font-semibold normal-case tabular-nums">
                          {article.readMinutes} min de lectura
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleShare(article.slug)}
                        className="inline-flex items-center justify-center gap-1 min-w-[44px] min-h-[44px] px-2.5 rounded-full text-xs font-semibold text-[#174B14]/75 hover:bg-[#174B14]/8 hover:text-[#174B14] transition-all cursor-pointer"
                        aria-label={`Copiar enlace de ${article.title}`}
                      >
                        {copiedSlug === article.slug ? (
                          <>
                            <Check className="w-4 h-4 text-[#246E12]" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <Share2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl font-extrabold uppercase leading-tight text-[#174B14]">
                      {article.title}
                    </h3>
                    <p className="text-base text-[#174B14]/85 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => handleOpenArticle(article)}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-[#174B14] text-[#EAC100] text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#246E12] hover:text-white hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                  >
                    Leer artículo completo
                  </button>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Rounded Accessible Blog Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            onClick={handleCloseArticle}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-article-title"
          >
            <motion.div
              ref={modalRef}
              initial={prefersReducedMotion ? false : {opacity: 0, scale: 0.97, y: 12}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={prefersReducedMotion ? undefined : {opacity: 0, scale: 0.97, y: 8}}
              transition={{duration: 0.2, ease: SLIDE_EASE}}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF7EB] text-[#174B14] max-w-3xl w-full max-h-[90vh] rounded-3xl overflow-y-auto shadow-2xl border border-[#174B14]/20"
            >
              <div className="sticky top-0 z-10 bg-[#174B14] text-white px-6 py-3 flex items-center justify-between gap-4">
                <div className="text-xs sm:text-sm text-[#EAC100] font-bold uppercase tracking-wider truncate">
                  {activeArticle.category}
                </div>
                <button
                  type="button"
                  onClick={handleCloseArticle}
                  className="min-w-[44px] min-h-[44px] rounded-full inline-flex items-center justify-center text-white hover:bg-white/10 hover:text-[#EAC100] transition-colors cursor-pointer"
                  aria-label="Cerrar artículo"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div
                className={`aspect-[16/9] w-full overflow-hidden ${
                  activeArticle.image.includes('image_cb50fcd0')
                    ? 'bg-white border-b border-[#174B14]/12 p-4'
                    : 'bg-[#174B14]'
                }`}
              >
                <img
                  src={assetUrl(activeArticle.image)}
                  alt={activeArticle.title}
                  width={1536}
                  height={1024}
                  decoding="async"
                  className={`w-full h-full ${
                    activeArticle.image.includes('image_cb50fcd0')
                      ? 'object-contain'
                      : `object-cover ${
                          activeArticle.image.includes('image_66493ee5')
                            ? 'object-[center_28%]'
                            : 'object-center'
                        }`
                  }`}
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 md:p-10 space-y-5">
                <h3
                  id="modal-article-title"
                  className="font-display text-3xl md:text-4xl font-extrabold uppercase leading-tight text-[#174B14]"
                >
                  {activeArticle.title}
                </h3>

                <div className="text-sm text-[#174B14]/75 border-b border-[#174B14]/12 pb-4 font-medium">
                  Por {activeArticle.author} · Lectura de {activeArticle.readMinutes} minutos
                </div>

                <div className="space-y-4 text-base text-[#174B14] leading-relaxed">
                  {activeArticle.content.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
