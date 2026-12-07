import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Maximize2, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {HISTORICAL_PRODUCTS, PRODUCT_LINES} from '../data/catalog';
import {assetUrl, navigateToSeoRoute} from '../seo';
import {HistoricalProduct, TeaLineId} from '../types';
import {SLIDE_EASE, SlideReveal} from './MotionPrimitives';
import {TeaSprigIcon} from './TeaIcons';

interface CatalogSectionProps {
  activeLine: TeaLineId;
  onSelectLine: (line: TeaLineId) => void;
}

interface LineVisualConfig {
  tabActiveClass: string;
  accentTextClass: string;
  cardSurfaceClass: string;
  ctaHoverClass: string;
  modalHeaderClass: string;
  modalBadgeClass: string;
  cupImage: string;
  cupAlt: string;
  cupCaption: string;
  cupWidth: number;
  cupHeight: number;
  gradeImage: string;
  gradeAlt: string;
  gradeCaption: string;
  gradeWidth: number;
  gradeHeight: number;
  productWidth: number;
  productHeight: number;
  productPositionClass: string;
}

const LINE_VISUALS: Record<TeaLineId, LineVisualConfig> = {
  'te-verde': {
    tabActiveClass: 'bg-[#174B14] text-[#EAC100] shadow-sm',
    accentTextClass: 'text-[#246E12]',
    cardSurfaceClass: 'border-[#246E12]/18 bg-[#FAF7EB]/65',
    ctaHoverClass: 'hover:border-[#174B14] hover:bg-[#174B14] hover:text-[#EAC100]',
    modalHeaderClass: 'bg-[#174B14]',
    modalBadgeClass: 'text-[#EAC100]',
    cupImage: '/assets/optimized/taza-te-verde.webp',
    cupAlt: 'Taza de infusión de té verde peruano Té MAR',
    cupCaption: 'Taza de té verde',
    cupWidth: 720,
    cupHeight: 664,
    gradeImage: '/assets/optimized/polvo-te-verde.webp',
    gradeAlt: 'Té verde peruano grado 20/40 Té MAR',
    gradeCaption: 'Grado 20/40 de té verde',
    gradeWidth: 540,
    gradeHeight: 580,
    productWidth: 1448,
    productHeight: 1086,
    productPositionClass: 'object-center',
  },
  'te-negro': {
    tabActiveClass: 'bg-[#2B1F16] text-[#EAC100] shadow-sm',
    accentTextClass: 'text-[#5C3A21]',
    cardSurfaceClass: 'border-[#5C3A21]/18 bg-[#F7F3EA]',
    ctaHoverClass: 'hover:border-[#2B1F16] hover:bg-[#2B1F16] hover:text-[#EAC100]',
    modalHeaderClass: 'bg-[#2B1F16]',
    modalBadgeClass: 'text-[#EAC100]',
    cupImage: '/assets/aistudio/image_d9f18029.png',
    cupAlt: 'Taza de infusión de té negro peruano Té MAR',
    cupCaption: 'Taza de té negro',
    cupWidth: 1306,
    cupHeight: 1204,
    gradeImage: '/assets/aistudio/image_05ea1d49.png',
    gradeAlt: 'Té negro peruano grado 20/40 Té MAR',
    gradeCaption: 'Grado 20/40 de té negro',
    gradeWidth: 1024,
    gradeHeight: 1024,
    productWidth: 1422,
    productHeight: 1106,
    productPositionClass: 'object-center',
  },
  'te-rojo': {
    tabActiveClass: 'bg-[#7B241C] text-[#FDEBD0] shadow-sm',
    accentTextClass: 'text-[#922B21]',
    cardSurfaceClass: 'border-[#922B21]/18 bg-[#FDF7F5]',
    ctaHoverClass: 'hover:border-[#7B241C] hover:bg-[#7B241C] hover:text-[#FDEBD0]',
    modalHeaderClass: 'bg-[#7B241C]',
    modalBadgeClass: 'text-[#FDEBD0]',
    cupImage: '/assets/aistudio/image_1b4fd591.png',
    cupAlt: 'Taza de infusión de té rojo peruano Té MAR',
    cupCaption: 'Taza de té rojo',
    cupWidth: 1306,
    cupHeight: 1204,
    gradeImage: '/assets/aistudio/image_7c1959df.png',
    gradeAlt: 'Té rojo peruano grado 20/40 Té MAR',
    gradeCaption: 'Grado 20/40 de té rojo',
    gradeWidth: 1436,
    gradeHeight: 1096,
    productWidth: 1086,
    productHeight: 1448,
    productPositionClass: 'object-[center_62%]',
  },
};

const ProductSpecsBody: React.FC<{
  product: HistoricalProduct;
  accentTextClass: string;
}> = ({product, accentTextClass}) => {
  return (
    <div className="space-y-4">
      <p className="text-base text-[#174B14] leading-relaxed">{product.description}</p>

      <div className="pt-3 border-t border-[#174B14]/12">
        <p className={`text-xs font-bold uppercase tracking-wider ${accentTextClass}`}>
          Características técnicas
        </p>
        <ul className="mt-1.5 space-y-1.5 text-base text-[#174B14]/90 list-disc list-inside">
          {product.characteristics.map((c, cIdx) => (
            <li key={cIdx}>{c}</li>
          ))}
        </ul>
      </div>

      <div className="pt-3 border-t border-[#174B14]/12">
        <p className={`text-xs font-bold uppercase tracking-wider ${accentTextClass}`}>
          Presentación comercial
        </p>
        <p className="text-base text-[#174B14] mt-1">{product.presentations.join(' · ')}</p>
        <p className="text-sm text-[#174B14]/85 mt-1">{product.commercialInfo}</p>
      </div>
    </div>
  );
};

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  activeLine,
  onSelectLine,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProduct, setSelectedProduct] = useState<HistoricalProduct | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!selectedProduct) return;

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
        setSelectedProduct(null);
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
  }, [selectedProduct]);

  const currentLineMeta = useMemo(
    () => PRODUCT_LINES.find((l) => l.id === activeLine) || PRODUCT_LINES[0],
    [activeLine]
  );

  const lineProducts = useMemo(
    () => HISTORICAL_PRODUCTS.filter((p) => p.lineId === activeLine),
    [activeLine]
  );

  const activeVisual = LINE_VISUALS[activeLine] || LINE_VISUALS['te-verde'];
  const modalVisual = selectedProduct
    ? LINE_VISUALS[selectedProduct.lineId] || activeVisual
    : activeVisual;

  const handleSelectLine = (lineId: TeaLineId) => {
    onSelectLine(lineId);
    const meta = PRODUCT_LINES.find((l) => l.id === lineId);
    if (meta) {
      navigateToSeoRoute(`/productos/${meta.slug}`, 'productos');
    }
  };

  return (
    <section
      id="productos"
      data-scroll-section="productos"
      aria-labelledby="catalogo-heading"
      className="bg-[#FAF7EB] text-[#174B14] py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <SlideReveal
          direction="left"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div>
            <p className="text-xs sm:text-[13px] font-bold uppercase tracking-widest text-[#246E12]">
              Líneas Productivas · Té MAR de PRODENPEX <span className="normal-case">s.a.c.</span>
            </p>
            <h2
              id="catalogo-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight leading-[0.94] text-[#174B14] mt-2 text-balance"
            >
              VENTA A GRANEL.
              <br />
              <span className="text-[#246E12]">LÍNEAS EN SACOS.</span>
            </h2>
          </div>

          <p className="max-w-md text-base text-[#174B14]/85 font-normal leading-relaxed">
            Tres variedades puras elaboradas en Huayopata, Cusco, destinadas a envasadores, distribuidores e industria alimentaria y farmacéutica sin mezclas ni fraccionamiento.
          </p>
        </SlideReveal>

        {/* Softened Rounded Showcase Container */}
        <SlideReveal
          direction="up"
          className="bg-white rounded-3xl border border-[#174B14]/12 p-5 sm:p-8 shadow-sm"
        >
          <div
            id={`linea-${currentLineMeta.slug}`}
            className="pb-6 sm:pb-8 border-b border-[#174B14]/10 space-y-6"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
              <p
                className={`text-xs sm:text-[13px] font-bold uppercase tracking-wider transition-colors duration-200 ${activeVisual.accentTextClass}`}
              >
                {currentLineMeta.numberLabel}
              </p>

              <div
                className="grid grid-cols-1 sm:inline-flex sm:flex-wrap gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-[#FAF7EB] border border-[#174B14]/12 w-full sm:w-auto shrink-0"
                role="tablist"
                aria-label="Seleccionar línea de té a granel"
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                    e.preventDefault();
                    const idx = PRODUCT_LINES.findIndex((l) => l.id === activeLine);
                    const nextIdx =
                      (idx + (e.key === 'ArrowRight' ? 1 : -1) + PRODUCT_LINES.length) %
                      PRODUCT_LINES.length;
                    const nextLine = PRODUCT_LINES[nextIdx];
                    handleSelectLine(nextLine.id);
                    document.getElementById(`tab-${nextLine.id}`)?.focus();
                  }
                }}
              >
                {PRODUCT_LINES.map((line) => {
                  const isSelected = line.id === activeLine;
                  const lineVisual = LINE_VISUALS[line.id];
                  return (
                    <button
                      key={line.id}
                      type="button"
                      role="tab"
                      id={`tab-${line.id}`}
                      aria-controls={isSelected ? `panel-${line.id}` : undefined}
                      aria-selected={isSelected}
                      onClick={() => handleSelectLine(line.id)}
                      className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? lineVisual.tabActiveClass
                          : 'bg-transparent text-[#174B14] hover:bg-[#174B14]/10'
                      }`}
                    >
                      {line.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-6 sm:gap-8 lg:gap-10 pt-1">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <h3 className="font-display text-3xl md:text-4xl font-extrabold uppercase text-[#174B14]">
                  {currentLineMeta.name}
                </h3>
                <p className="text-base text-[#174B14]/85 mt-3 max-w-xl leading-relaxed">
                  {currentLineMeta.description}
                </p>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6 items-stretch w-full">
                <figure className="h-full rounded-2xl border border-[#174B14]/12 bg-white p-4 sm:p-6 flex flex-col items-center justify-between text-center shadow-sm">
                  <div className="w-full aspect-square max-w-[135px] sm:max-w-[190px] overflow-hidden rounded-xl bg-white flex items-center justify-center">
                    <img
                      src={assetUrl(activeVisual.cupImage)}
                      alt={activeVisual.cupAlt}
                      width={activeVisual.cupWidth}
                      height={activeVisual.cupHeight}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <figcaption
                    className={`mt-3 text-[11px] sm:text-[13px] font-bold uppercase tracking-wider transition-colors duration-200 ${activeVisual.accentTextClass}`}
                  >
                    {activeVisual.cupCaption}
                  </figcaption>
                </figure>

                <figure className="h-full rounded-2xl border border-[#174B14]/12 bg-white p-4 sm:p-6 flex flex-col items-center justify-between text-center shadow-sm">
                  <div className="w-full aspect-square max-w-[135px] sm:max-w-[190px] overflow-hidden rounded-xl bg-white flex items-center justify-center">
                    <img
                      src={assetUrl(activeVisual.gradeImage)}
                      alt={activeVisual.gradeAlt}
                      width={activeVisual.gradeWidth}
                      height={activeVisual.gradeHeight}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <figcaption
                    className={`mt-3 text-[11px] sm:text-[13px] font-bold uppercase tracking-wider transition-colors duration-200 ${activeVisual.accentTextClass}`}
                  >
                    {activeVisual.gradeCaption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>

          <div
            role="tabpanel"
            id={`panel-${currentLineMeta.id}`}
            aria-labelledby={`tab-${currentLineMeta.id}`}
            className="mt-6 sm:mt-8 min-h-[360px]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLine}
                initial={prefersReducedMotion ? false : {opacity: 0}}
                animate={{opacity: 1}}
                exit={prefersReducedMotion ? undefined : {opacity: 0}}
                transition={{duration: 0.16, ease: SLIDE_EASE}}
              >
                {lineProducts.map((product) => {
                  const visual = LINE_VISUALS[product.lineId] || activeVisual;
                  return (
                    <article
                      key={product.id}
                      className={`rounded-2xl border ${visual.cardSurfaceClass} text-[#174B14] overflow-hidden min-h-[340px] flex flex-col justify-between transition-colors duration-200`}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch flex-1">
                        <div className="md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[380px] lg:min-h-[420px] w-full overflow-hidden bg-[#174B14]">
                          <img
                            src={assetUrl(product.image)}
                            alt={`${product.name} – PRODENPEX s.a.c.`}
                            width={visual.productWidth}
                            height={visual.productHeight}
                            loading="lazy"
                            decoding="async"
                            className={`w-full h-full object-cover ${visual.productPositionClass}`}
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div className="md:col-span-7 p-5 sm:p-6 md:p-8 flex flex-col justify-between gap-6">
                          <div className="space-y-3">
                            <p
                              className={`text-xs sm:text-[13px] font-bold uppercase tracking-wider ${visual.accentTextClass}`}
                            >
                              {product.availabilityLabel}
                            </p>
                            <h4 className="font-display text-3xl md:text-4xl font-extrabold uppercase text-[#174B14] leading-tight">
                              {product.name}
                            </h4>
                            <p className="text-base text-[#174B14]/90 leading-relaxed max-w-xl">
                              {product.description}
                            </p>

                            <ul className="space-y-2 pt-2">
                              {product.characteristics.map((feat, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-base text-[#174B14]/90"
                                >
                                  <TeaSprigIcon
                                    className={`w-5 h-5 shrink-0 mt-0.5 ${visual.accentTextClass}`}
                                  />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-5 border-t border-[#174B14]/10 flex flex-wrap items-center justify-between gap-4">
                            <span className="text-xs sm:text-sm font-medium text-[#174B14]/75">
                              {product.presentations.join(' · ')}
                            </span>
                            <button
                              type="button"
                              onClick={() => setSelectedProduct(product)}
                              className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[#174B14]/25 bg-white text-[#174B14] text-xs sm:text-sm font-semibold ${visual.ctaHoverClass} transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer`}
                            >
                              <Maximize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>Ver ficha completa</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </SlideReveal>
      </div>

      {/* Rounded Accessible Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
          >
            <motion.div
              ref={modalRef}
              initial={prefersReducedMotion ? false : {opacity: 0, scale: 0.97, y: 12}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={prefersReducedMotion ? undefined : {opacity: 0, scale: 0.97, y: 8}}
              transition={{duration: 0.2, ease: SLIDE_EASE}}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF7EB] text-[#174B14] max-w-3xl w-full max-h-[90svh] rounded-3xl overflow-y-auto border border-[#174B14]/20 shadow-2xl"
            >
              <div
                className={`sticky top-0 z-10 ${modalVisual.modalHeaderClass} text-white px-5 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-4`}
              >
                <span
                  className={`text-xs sm:text-[13px] font-bold uppercase tracking-wider ${modalVisual.modalBadgeClass}`}
                >
                  {selectedProduct.availabilityLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="text-white hover:text-[#EAC100] hover:bg-white/10 rounded-full min-w-[44px] min-h-[44px] inline-flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Cerrar ficha de producto"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-5 aspect-[4/3] md:aspect-auto bg-[#174B14]">
                  <img
                    src={assetUrl(selectedProduct.image)}
                    alt={selectedProduct.name}
                    width={modalVisual.productWidth}
                    height={modalVisual.productHeight}
                    decoding="async"
                    className={`w-full h-full object-cover ${modalVisual.productPositionClass}`}
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="md:col-span-7 p-5 sm:p-6 md:p-8 space-y-5">
                  <h3
                    id="product-modal-title"
                    className="font-display text-3xl font-extrabold uppercase text-[#174B14]"
                  >
                    {selectedProduct.name}
                  </h3>
                  <ProductSpecsBody
                    product={selectedProduct}
                    accentTextClass={modalVisual.accentTextClass}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
