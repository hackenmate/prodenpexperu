import React, {useEffect, useMemo, useState} from 'react';
import {Check, Share2, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {BlogArticle, BlogCategory} from '../types';
import {assetUrl, navigateToSeoRoute, withBasePath} from '../seo';
import {handleKeyActivate, SLIDE_EASE, SlideReveal} from './MotionPrimitives';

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
  const [activeCategory, setActiveCategory] = useState<'Todos' | BlogCategory>('Todos');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'Todos') return articles;
    return articles.filter((art) => art.category === activeCategory);
  }, [articles, activeCategory]);

  const activeArticle = useMemo(
    () => articles.find((a) => a.slug === selectedSlug) || null,
    [articles, selectedSlug]
  );

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSelectArticle(null);
        navigateToSeoRoute('/blog-beneficios-te-peruano', 'blog');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle, onSelectArticle]);

  const handleOpenArticle = (article: BlogArticle) => {
    onSelectArticle(article);
    navigateToSeoRoute(`/blog-beneficios-te-peruano/${article.slug}`, 'blog', {
      title: `${article.title} | Blog PRODENPEX`,
      description: article.excerpt.slice(0, 155),
    });
  };

  const handleCloseArticle = () => {
    onSelectArticle(null);
    navigateToSeoRoute('/blog-beneficios-te-peruano', 'blog');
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
      aria-labelledby="blog-heading"
      className="bg-white py-8 md:py-10 px-6 md:px-10 border-t border-[#0B2909]/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <SlideReveal
          direction="left"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1E5D0C]">
              Blog Informativo · Té Peruano y Huayopata
            </p>
            <h2
              id="blog-heading"
              className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-[#0B2909] leading-[0.95] mt-2 text-balance"
            >
              BENEFICIOS DEL
              <br />
              <span className="text-[#1E5D0C]">TÉ PERUANO.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-[#FAF7EB] border border-[#0B2909]/10"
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
                    className={`relative px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 z-10 ${
                      isSelected ? 'text-[#EAC100]' : 'text-[#0B2909]/75 hover:text-[#0B2909]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="blog-category-active"
                        transition={{type: 'spring', stiffness: 420, damping: 34}}
                        className="absolute inset-0 bg-[#092808] -z-10"
                      />
                    )}
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </SlideReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.26, ease: SLIDE_EASE}}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filteredArticles.map((article, idx) => (
              <motion.article
                key={article.slug}
                initial={{opacity: 0, y: 16}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.35, delay: idx * 0.05, ease: SLIDE_EASE}}
                whileHover={{y: -4}}
                role="button"
                tabIndex={0}
                onClick={() => handleOpenArticle(article)}
                onKeyDown={(e) => handleKeyActivate(e, () => handleOpenArticle(article))}
                className="group border border-[#0B2909]/12 bg-[#FAF7EB]/50 flex flex-col overflow-hidden transition-all hover:border-[#1E5D0C] hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5D0C]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#092808]/10">
                  <img
                    src={assetUrl(article.image)}
                    alt={article.title}
                    width={1200}
                    height={896}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
                      article.image.includes('image_66493ee5') ? 'object-[center_28%]' : 'object-center'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="p-5 md:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#1E5D0C] font-semibold">
                      <div className="flex flex-wrap items-center gap-2">
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#0B2909]/60 font-normal tabular-nums">
                          {article.readMinutes} min de lectura
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleShare(article.slug);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#0B2909]/60 hover:text-[#0B2909] transition-colors cursor-pointer"
                        aria-label={`Copiar enlace SEO de ${article.title}`}
                      >
                        {copiedSlug === article.slug ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#1E5D0C]" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <Share2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl font-bold uppercase leading-tight text-[#0B2909] mt-2 group-hover:text-[#1E5D0C] transition-colors">
                      {article.title}
                    </h3>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            onClick={handleCloseArticle}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 md:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-article-title"
          >
            <motion.div
              initial={{opacity: 0, scale: 0.96, y: 20}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.96, y: 14}}
              transition={{duration: 0.28, ease: SLIDE_EASE}}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF7EB] text-[#0B2909] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#0B2909]/20"
            >
              <div className="sticky top-0 z-10 bg-[#092808] text-white px-6 py-4 flex items-center justify-between gap-4">
                <div className="text-xs text-[#EAC100] font-semibold uppercase tracking-wider truncate">
                  {activeArticle.category} · {activeArticle.publishedAt}
                </div>
                <button
                  type="button"
                  onClick={handleCloseArticle}
                  className="p-1.5 text-white/80 hover:text-[#EAC100] transition-colors"
                  aria-label="Cerrar artículo"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="aspect-[16/9] w-full overflow-hidden bg-[#092808]/10">
                <img
                  src={assetUrl(activeArticle.image)}
                  alt={activeArticle.title}
                  width={1200}
                  height={896}
                  decoding="async"
                  className={`w-full h-full object-cover ${
                    activeArticle.image.includes('image_66493ee5') ? 'object-[center_28%]' : 'object-center'
                  }`}
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 md:p-10 space-y-5">
                <h3
                  id="modal-article-title"
                  className="font-display text-3xl md:text-4xl font-extrabold uppercase leading-tight text-[#092808]"
                >
                  {activeArticle.title}
                </h3>

                <div className="text-xs text-[#0B2909]/65 border-b border-[#0B2909]/10 pb-4">
                  Por {activeArticle.author} · Lectura de {activeArticle.readMinutes} minutos · URL:{' '}
                  <span className="font-mono">/blog-beneficios-te-peruano/{activeArticle.slug}</span>
                </div>

                <div className="space-y-4 text-base text-[#0B2909]/85 leading-relaxed">
                  {activeArticle.content.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="pt-6 border-t border-[#0B2909]/15 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#0B2909]/65">
                    ¿Deseas consultar por nuestras líneas de té?
                  </span>
                  <motion.button
                    whileTap={{scale: 0.98}}
                    type="button"
                    onClick={() => {
                      handleCloseArticle();
                      navigateToSeoRoute('/contacto', 'contacto');
                    }}
                    className="px-5 py-2.5 bg-[#092808] text-[#EAC100] text-sm font-semibold hover:bg-[#1E5D0C] hover:text-white transition-colors"
                  >
                    Ir a contacto comercial
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
