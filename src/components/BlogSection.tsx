import React, {useEffect, useMemo, useState} from 'react';
import {ArrowUpRight, BookOpen, Check, Plus, Share2, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {BlogArticle, BlogCategory} from '../types';
import {assetUrl, navigateToSeoRoute, withBasePath} from '../seo';
import {SLIDE_EASE, SlideReveal} from './MotionPrimitives';

interface BlogSectionProps {
  articles: BlogArticle[];
  selectedSlug: string | null;
  onSelectArticle: (article: BlogArticle | null) => void;
  onCreateArticle: (article: Omit<BlogArticle, 'slug' | 'publishedAt'>) => Promise<void>;
}

const CATEGORIES: Array<'Todos' | BlogCategory> = [
  'Todos',
  'Té Verde',
  'Té Negro',
  'Infusiones',
  'Origen y Tradición',
];

export const BlogSection: React.FC<BlogSectionProps> = ({
  articles,
  selectedSlug,
  onSelectArticle,
  onCreateArticle,
}) => {
  const [activeCategory, setActiveCategory] = useState<'Todos' | BlogCategory>('Todos');
  const [showPublishForm, setShowPublishForm] = useState(false);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<BlogCategory>('Té Verde');
  const [excerpt, setExcerpt] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [submitting, setSubmitting] = useState(false);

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

  const handlePublishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !excerpt.trim()) return;
    setSubmitting(true);
    try {
      await onCreateArticle({
        title: title.trim(),
        category,
        excerpt: excerpt.trim(),
        content: bodyText
          .split('\n\n')
          .map((p) => p.trim())
          .filter(Boolean),
        author: 'Equipo Editorial PRODENPEX',
        readMinutes: Math.max(3, Math.ceil(bodyText.split(/\s+/).length / 160)),
        image: '/assets/optimized/blog_peru_tea_cup.webp',
        seoKeywords: ['té peruano', 'PRODENPEX', category.toLowerCase()],
      });
      setTitle('');
      setExcerpt('');
      setBodyText('');
      setShowPublishForm(false);
    } finally {
      setSubmitting(false);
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

            <motion.button
              whileTap={{scale: 0.97}}
              type="button"
              onClick={() => setShowPublishForm((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border border-[#092808] text-[#092808] hover:bg-[#092808] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Publicar artículo</span>
            </motion.button>
          </div>
        </SlideReveal>

        <AnimatePresence>
          {showPublishForm && (
            <motion.form
              initial={{opacity: 0, y: -14}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -12}}
              transition={{duration: 0.28, ease: SLIDE_EASE}}
              onSubmit={handlePublishSubmit}
              className="mb-10 bg-[#FAF7EB] border border-[#0B2909]/15 p-6 md:p-8 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold uppercase text-[#0B2909]">
                  Nuevo artículo sobre el té peruano
                </h3>
                <button
                  type="button"
                  onClick={() => setShowPublishForm(false)}
                  className="text-xs font-semibold text-[#0B2909]/70 hover:text-[#0B2909]"
                >
                  Cancelar
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold uppercase text-[#0B2909]/80 mb-1.5">
                    Título SEO del artículo
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ej. Características del té verde producido en Huayopata..."
                    className="w-full bg-white border border-[#0B2909]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1E5D0C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-[#0B2909]/80 mb-1.5">
                    Categoría
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as BlogCategory)}
                    className="w-full bg-white border border-[#0B2909]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1E5D0C]"
                  >
                    <option value="Té Verde">Té Verde</option>
                    <option value="Té Negro">Té Negro</option>
                    <option value="Infusiones">Infusiones</option>
                    <option value="Origen y Tradición">Origen y Tradición</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#0B2909]/80 mb-1.5">
                  Resumen (Meta Description)
                </label>
                <input
                  type="text"
                  required
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Resumen breve de 1–2 frases..."
                  className="w-full bg-white border border-[#0B2909]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1E5D0C]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#0B2909]/80 mb-1.5">
                  Contenido del artículo (separa párrafos con doble salto de línea)
                </label>
                <textarea
                  rows={4}
                  required
                  value={bodyText}
                  onChange={(e) => setBodyText(e.target.value)}
                  placeholder="Escribe sobre el té peruano, sus variedades o la tradición tealera de Huayopata..."
                  className="w-full bg-white border border-[#0B2909]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1E5D0C]"
                />
              </div>
              <motion.button
                whileTap={{scale: 0.98}}
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 bg-[#092808] text-[#EAC100] text-sm font-semibold hover:bg-[#1E5D0C] hover:text-white transition-colors"
              >
                {submitting ? 'Publicando...' : 'Publicar en el blog'}
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>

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
                className="group border border-[#0B2909]/12 bg-[#FAF7EB]/50 flex flex-col overflow-hidden transition-all hover:border-[#1E5D0C] hover:shadow-md"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#092808]/10">
                  <img
                    src={assetUrl(article.image)}
                    alt={article.title}
                    width={1200}
                    height={896}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="p-5 md:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#1E5D0C] font-semibold">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#0B2909]/60 font-normal tabular-nums">
                        {article.readMinutes} min de lectura
                      </span>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl font-bold uppercase leading-tight text-[#0B2909] mt-2">
                      <a
                        href={withBasePath(`/blog-beneficios-te-peruano/${article.slug}`)}
                        onClick={(e) => {
                          e.preventDefault();
                          handleOpenArticle(article);
                        }}
                        className="hover:text-[#1E5D0C] transition-colors"
                      >
                        {article.title}
                      </a>
                    </h3>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-[#0B2909]/10 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => handleOpenArticle(article)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#092808] hover:text-[#1E5D0C] transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                      <span>Ver ficha y leer</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShare(article.slug)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B2909]/65 hover:text-[#0B2909] transition-colors"
                      aria-label={`Copiar enlace SEO de ${article.title}`}
                    >
                      {copiedSlug === article.slug ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1E5D0C]" />
                          <span>Enlace copiado</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" />
                          <span>Compartir</span>
                        </>
                      )}
                    </button>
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

              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={assetUrl(activeArticle.image)}
                  alt={activeArticle.title}
                  width={1200}
                  height={896}
                  decoding="async"
                  className="w-full h-full object-cover"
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
