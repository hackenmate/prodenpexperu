import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {FlaskConical, X, ZoomIn} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {BlogArticle} from '../types';
import {assetUrl, navigateToSeoRoute} from '../seo';
import {DocumentZoomModal, type ZoomableDocument} from './DocumentZoomModal';
import {SLIDE_EASE, SlideReveal} from './MotionPrimitives';

interface BlogSectionProps {
  articles: BlogArticle[];
  selectedSlug: string | null;
  onSelectArticle: (article: BlogArticle | null) => void;
}

const COMPLEMENTARY_STUDY_DOC: ZoomableDocument = {
  id: 'estudio-unmsm-te-verde-huayopata',
  eyebrow: 'Estudio Científico Original · VI Congreso de Ciencias Agrarias',
  title: 'Potencial Antioxidante y Polifenoles del Té Verde Nacional',
  subtitle:
    'Investigación realizada por el Instituto de Bioquímica y Nutrición (UNMSM) y Facultad de Zootecnia (UNALM), con participación de la UNT sobre muestras de té verde de Huayopata, Cusco.',
  image: '/assets/aistudio/image_7ffee914.png',
  imageAlt:
    'Póster científico: Potencial antioxidante y contenidos de polifenoles del té verde nacional (Huayopata, Cusco) — UNMSM, UNALM y UNT',
  details: [
    {
      label: 'Instituciones participantes',
      value: 'UNMSM · UNALM · UNT · VI Congreso de Ciencias Agrarias (2014)',
    },
    {
      label: 'Autoras',
      value: 'Silvia Suárez-Cuna, María E. Villanueva-Espinoza y María E. Rodrigo-Rojas',
    },
    {
      label: 'Proyecto subvencionado',
      value: 'N° 014-2016-INIA-PNIA-UPMSI-IE (Programa Nacional de Innovación Agraria)',
    },
    {
      label: 'Colaboración en origen',
      value: 'Ing. Cristóbal Mar Sota — Huayopata, La Convención, Cusco, Perú',
    },
    {
      label: 'Metodología',
      value: 'Extractos acuosos al 0.15% (infusión caliente 30 min y fría 24 h); espectros UV-Vis 200–500 nm',
    },
    {
      label: 'Hallazgo principal',
      value: 'Pico de absorbancia en 278 nm coincidente con patrón de catequina (0.25 mM)',
    },
  ],
  note: 'Haz clic en la imagen para hacer zoom y leer la tabla de resultados, espectrofotogramas UV-Vis y conclusiones completas.',
};

const LAB_RESULTS = [
  {
    assay: 'ABTS (µM Trolox/g)',
    hot: '13.4 ± 0.8',
    cold: '11.6 ± 0.2',
  },
  {
    assay: 'DPPH (µM AAE/g)',
    hot: '4.4 ± 0.06',
    cold: '14.0 ± 0.12',
  },
  {
    assay: 'Fenoles totales (mg EAG/g)',
    hot: '16.4 ± 3.7',
    cold: '13.3 ± 5.1',
  },
  {
    assay: 'Flavonoides (mg EC/g)',
    hot: '7.10 ± 2.9',
    cold: '1.00 ± 1.7',
  },
];

export const BlogSection: React.FC<BlogSectionProps> = ({
  articles,
  selectedSlug,
  onSelectArticle,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [zoomedStudy, setZoomedStudy] = useState<ZoomableDocument | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const onSelectArticleRef = useRef(onSelectArticle);

  useEffect(() => {
    onSelectArticleRef.current = onSelectArticle;
  }, [onSelectArticle]);

  const activeArticle = useMemo(
    () => articles.find((a) => a.slug === selectedSlug) || null,
    [articles, selectedSlug]
  );

  const handleCloseArticle = useCallback(() => {
    onSelectArticleRef.current(null);
    navigateToSeoRoute('/blog-beneficios-te-peruano', 'blog');
  }, []);

  const handleCloseZoom = useCallback(() => setZoomedStudy(null), []);

  const activeArticleSlug = activeArticle?.slug ?? null;

  useEffect(() => {
    if (!activeArticleSlug) return;

    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      const firstFocusable = modalRef.current?.querySelector<HTMLElement>(
        'button, [href], [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseArticle();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button, [href], [tabindex]:not([tabindex="-1"])'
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
  }, [activeArticleSlug, handleCloseArticle]);

  return (
    <section
      id="blog"
      data-scroll-section="blog"
      aria-labelledby="blog-heading"
      className="bg-[#FAF7EB] text-[#174B14] py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto space-y-8 sm:space-y-10">
        <SlideReveal direction="left" className="max-w-3xl space-y-3">
          <p className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold uppercase tracking-widest text-[#246E12]">
            <FlaskConical className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Estudios Complementarios · Beneficios del Té Peruano</span>
          </p>
          <h2
            id="blog-heading"
            className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-[#174B14] leading-[0.95] text-balance"
          >
            ESTUDIOS
            <br />
            <span className="text-[#246E12]">COMPLEMENTARIOS.</span>
          </h2>
          <p className="text-base text-[#174B14]/85 leading-relaxed">
            Evidencia científica realizada por investigadores de la Universidad Nacional Mayor de San Marcos (UNMSM), UNALM y UNT sobre el potencial antioxidante, polifenoles, flavonoides y catequinas del té verde cultivado en Huayopata, Cusco.
          </p>
        </SlideReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left 6 Cols: Scientific Poster (clickable to zoom) */}
          <SlideReveal direction="left" className="lg:col-span-6 flex">
            <button
              type="button"
              onClick={() => setZoomedStudy(COMPLEMENTARY_STUDY_DOC)}
              aria-label="Ampliar póster científico sobre potencial antioxidante del té verde de Huayopata"
              className="group w-full h-full bg-white rounded-3xl border border-[#174B14]/12 p-5 sm:p-6 shadow-md hover:shadow-xl hover:border-[#246E12]/40 transition-all duration-200 text-left flex flex-col justify-between cursor-zoom-in"
            >
              <div className="flex-1 flex items-center justify-center overflow-hidden rounded-2xl bg-white">
                <img
                  src={assetUrl(COMPLEMENTARY_STUDY_DOC.image)}
                  alt={COMPLEMENTARY_STUDY_DOC.imageAlt}
                  width={1086}
                  height={1448}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </div>
              <p className="mt-5 pt-4 border-t border-[#174B14]/10 text-xs sm:text-sm text-[#174B14]/75 font-medium w-full">
                Póster científico original — VI Congreso de Ciencias Agrarias (UNMSM · UNALM · UNT). Haz clic en la imagen para ampliar.
              </p>
            </button>
          </SlideReveal>

          {/* Right 6 Cols: Structured Study Findings & Data Table */}
          <SlideReveal
            direction="right"
            className="lg:col-span-6 bg-white rounded-3xl border border-[#174B14]/12 p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-6"
          >
            <div className="space-y-6">
              <div className="space-y-2 border-b border-[#174B14]/10 pb-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                  UNMSM · UNALM · UNT · Proyecto N° 014-2016-INIA-PNIA
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase leading-tight text-[#174B14] text-balance">
                  Potencial antioxidante y contenido de polifenoles del té verde nacional
                </h3>
                <p className="text-sm text-[#174B14]/80 leading-relaxed">
                  Silvia Suárez-Cuna, María E. Villanueva-Espinoza y María E. Rodrigo-Rojas — Instituto de Bioquímica y Nutrición (UNMSM) y Facultad de Zootecnia (UNALM). Muestras de té verde de Huayopata, La Convención, Cusco (colaboración Ing. Cristóbal Mar Sota).
                </p>
              </div>

              {/* Table 1 from the Poster */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                  Resultados en extractos acuosos al 0.15% (Tabla 1)
                </p>
                <div className="overflow-x-auto rounded-2xl border border-[#174B14]/12">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead className="bg-[#FAF7EB] text-[#174B14] text-xs uppercase tracking-wider">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-bold">
                          Ensayo
                        </th>
                        <th scope="col" className="px-4 py-3 font-bold text-right">
                          T° Caliente (30 min)
                        </th>
                        <th scope="col" className="px-4 py-3 font-bold text-right">
                          T° Frío (24 h)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#174B14]/10 tabular-nums">
                      {LAB_RESULTS.map((row) => (
                        <tr key={row.assay} className="hover:bg-[#FAF7EB]/50 transition-colors">
                          <td className="px-4 py-3 font-semibold text-[#174B14]">{row.assay}</td>
                          <td className="px-4 py-3 text-right text-[#174B14]/90">{row.hot}</td>
                          <td className="px-4 py-3 text-right text-[#174B14]/90">{row.cold}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-[#174B14]/70 leading-relaxed">
                  AAE: Equivalente a ácido ascórbico · EAG: Equivalente a ácido gálico · EC: Equivalente a catequina.
                </p>
              </div>

              <div className="space-y-2 border-t border-[#174B14]/10 pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                  Conclusión del estudio espectrofotométrico
                </p>
                <p className="text-sm sm:text-base text-[#174B14]/90 leading-relaxed">
                  Los extractos acuosos de té verde de Huayopata obtenidos tanto en infusión caliente como en frío exhiben capacidad antioxidante y contenido equivalente de metabolitos secundarios. El barrido UV-Vis (200–500 nm) coincide con el pico de absorbancia de la catequina (278 nm), confirmando su aporte natural de polifenoles y flavonoides.
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-[#174B14]/10 flex items-center justify-between gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#246E12]">
                Documento científico completo
              </span>
              <button
                type="button"
                onClick={() => setZoomedStudy(COMPLEMENTARY_STUDY_DOC)}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#174B14] text-[#EAC100] text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#246E12] hover:text-white transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ZoomIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ver estudio con zoom</span>
              </button>
            </div>
          </SlideReveal>
        </div>
      </div>

      {/* Zoomable Poster Viewer */}
      <DocumentZoomModal
        documentItem={zoomedStudy}
        onClose={handleCloseZoom}
      />

      {/* Deep-Link Legacy Article Reader Modal (for direct /blog-beneficios-te-peruano/:slug URLs) */}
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

              <div className="aspect-[16/9] w-full overflow-hidden bg-[#174B14]">
                <img
                  src={assetUrl(activeArticle.image)}
                  alt={activeArticle.title}
                  width={1536}
                  height={1024}
                  decoding="async"
                  className="w-full h-full object-cover"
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
