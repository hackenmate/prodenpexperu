import React, {useEffect, useMemo, useRef, useState} from 'react';
import {ArrowUpRight, Maximize2, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {HISTORICAL_PRODUCTS, PRODUCT_LINES} from '../data/catalog';
import {assetUrl, navigateToSeoRoute} from '../seo';
import {HistoricalProduct, TeaLineId} from '../types';
import {SLIDE_EASE, SlideReveal} from './MotionPrimitives';
import {TeaSackIcon, TeaSprigIcon} from './TeaIcons';

interface CatalogSectionProps {
  activeLine: TeaLineId;
  onSelectLine: (line: TeaLineId) => void;
}

const ProductSpecsBody: React.FC<{
  product: HistoricalProduct;
  tone: 'dark' | 'light';
}> = ({product, tone}) => {
  const isDark = tone === 'dark';
  const dividerClass = isDark ? 'pt-3 border-t border-white/20' : 'pt-3 border-t border-[#174B14]/12';
  const headingClass = isDark
    ? 'text-xs font-bold uppercase tracking-wider text-[#EAC100]'
    : 'text-xs font-bold uppercase tracking-wider text-[#246E12]';
  const bodyClass = isDark ? 'text-base text-white/95 leading-relaxed' : 'text-base text-[#174B14] leading-relaxed';
  const listClass = isDark
    ? 'mt-1.5 space-y-1.5 text-base text-white/90 list-disc list-inside'
    : 'mt-1.5 space-y-1.5 text-base text-[#174B14]/90 list-disc list-inside';
  const noteClass = isDark ? 'text-sm text-white/85 mt-1' : 'text-sm text-[#174B14]/85 mt-1';

  return (
    <div className="space-y-4">
      <p className={bodyClass}>{product.description}</p>

      <div className={dividerClass}>
        <p className={headingClass}>Características técnicas</p>
        <ul className={listClass}>
          {product.characteristics.map((c, cIdx) => (
            <li key={cIdx}>{c}</li>
          ))}
        </ul>
      </div>

      <div className={dividerClass}>
        <p className={headingClass}>Presentación comercial</p>
        <p className={isDark ? 'text-base text-white mt-1' : 'text-base text-[#174B14] mt-1'}>
          {product.presentations.join(' · ')}
        </p>
        <p className={noteClass}>{product.commercialInfo}</p>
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
  const [expandedProductIds, setExpandedProductIds] = useState<Record<string, boolean>>({});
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

  const handleSelectLine = (lineId: TeaLineId) => {
    onSelectLine(lineId);
    const meta = PRODUCT_LINES.find((l) => l.id === lineId);
    if (meta) {
      navigateToSeoRoute(`/productos/${meta.slug}`, 'productos');
    }
  };

  const toggleProductFicha = (productId: string) => {
    setExpandedProductIds((prev) => ({...prev, [productId]: !prev[productId]}));
  };

  return (
    <section
      id="productos"
      data-scroll-section="productos"
      aria-labelledby="catalogo-heading"
      className="bg-[#FAF7EB] text-[#174B14] py-12 md:py-16 px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <SlideReveal
          direction="left"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8"
        >
          <div>
            <p className="text-xs sm:text-[13px] font-bold uppercase tracking-widest text-[#246E12]">
              Líneas Productivas · Té MAR de PRODENPEX
            </p>
            <h2
              id="catalogo-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight leading-[0.94] text-[#174B14] mt-2 text-balance"
            >
              VENTA A GRANEL.
              <br />
              <span className="text-[#246E12]">DOS LÍNEAS EN SACOS.</span>
            </h2>
          </div>

          <p className="max-w-md text-base text-[#174B14]/85 font-normal leading-relaxed">
            Té verde y té negro marca Té MAR elaborados en Huayopata y comercializados únicamente a granel en sacos, sin subproductos ni infusiones.
          </p>
        </SlideReveal>

        {/* Softened Rounded Showcase Container */}
        <SlideReveal
          direction="up"
          className="bg-white rounded-3xl border border-[#174B14]/12 p-5 sm:p-8 shadow-sm"
        >
          <div
            id={`linea-${currentLineMeta.slug}`}
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#174B14]/10"
          >
            <div>
              <p className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#246E12]">
                {currentLineMeta.numberLabel}
              </p>
              <h3 className="font-display text-3xl md:text-4xl font-extrabold uppercase text-[#174B14] mt-1">
                {currentLineMeta.name}
              </h3>
              <p className="text-base text-[#174B14]/85 mt-1 max-w-2xl">
                {currentLineMeta.description}
              </p>
            </div>

            <div
              className="flex flex-wrap gap-1.5 p-1.5 rounded-full bg-[#FAF7EB] border border-[#174B14]/12 self-start shrink-0"
              role="tablist"
              aria-label="Seleccionar línea de té a granel"
            >
              {PRODUCT_LINES.map((line) => {
                const isSelected = line.id === activeLine;
                return (
                  <button
                    key={line.id}
                    type="button"
                    role="tab"
                    id={`tab-${line.id}`}
                    aria-controls={`panel-${line.id}`}
                    aria-selected={isSelected}
                    onClick={() => handleSelectLine(line.id)}
                    className={`min-h-[44px] px-5 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#174B14] text-[#EAC100] shadow-sm'
                        : 'bg-transparent text-[#174B14] hover:bg-[#174B14]/10'
                    }`}
                  >
                    {line.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-2xl bg-[#FAF7EB] border border-[#174B14]/10 px-4 py-3.5 text-sm text-[#174B14]">
            <TeaSackIcon className="w-5 h-5 text-[#246E12] shrink-0 mt-0.5" />
            <span>
              <strong>Modalidad de suministro:</strong> Comercialización exclusiva a granel en sacos
              directo de Fábrica de Té MAR – PRODENPEX, sin mezclas ni presentaciones minoristas.
            </span>
          </div>

          <div
            role="tabpanel"
            id={`panel-${currentLineMeta.id}`}
            aria-labelledby={`tab-${currentLineMeta.id}`}
            className="mt-6 min-h-[360px]"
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
                  const isExpanded = Boolean(expandedProductIds[product.id]);

                  return (
                    <article
                      key={product.id}
                      className={`rounded-2xl border overflow-hidden transition-colors min-h-[340px] flex flex-col justify-between ${
                        isExpanded
                          ? 'border-[#174B14] bg-[#174B14] text-white'
                          : 'border-[#174B14]/12 bg-[#FAF7EB]/65 text-[#174B14]'
                      }`}
                    >
                      {!isExpanded ? (
                        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch flex-1">
                          <div className="md:col-span-5 aspect-[16/10] md:aspect-auto md:min-h-[340px] w-full overflow-hidden bg-[#174B14]">
                            <img
                              src={assetUrl(product.image)}
                              alt={`${product.name} – Marca Té MAR de PRODENPEX`}
                              width={1200}
                              height={896}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover object-center"
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between space-y-5">
                            <div className="space-y-3">
                              <p className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#246E12]">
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
                                    <TeaSprigIcon className="w-5 h-5 text-[#246E12] shrink-0 mt-0.5" />
                                    <span>{feat}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="pt-4 border-t border-[#174B14]/10 flex flex-wrap items-center gap-3">
                              <button
                                type="button"
                                onClick={() => navigateToSeoRoute('/contacto', 'contacto')}
                                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#174B14] text-[#EAC100] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-sm hover:bg-[#246E12] hover:text-white hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                              >
                                <span>Solicitar cotización</span>
                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                              </button>

                              <button
                                type="button"
                                onClick={() => setSelectedProduct(product)}
                                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[#174B14]/25 bg-white text-[#174B14] text-xs sm:text-sm font-semibold hover:border-[#174B14] hover:bg-[#174B14]/5 transition-all duration-200 cursor-pointer"
                              >
                                <Maximize2 className="w-4 h-4" aria-hidden="true" />
                                <span>Ver ficha completa</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                          <div className="space-y-4">
                            <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/20">
                              <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-[#EAC100]">
                                  {product.availabilityLabel}
                                </p>
                                <h4 className="font-display text-3xl font-extrabold uppercase text-white mt-1">
                                  {product.name}
                                </h4>
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleProductFicha(product.id)}
                                aria-label={`Cerrar ficha de ${product.name}`}
                                className="min-w-[44px] min-h-[44px] rounded-full inline-flex items-center justify-center text-white hover:bg-white/10 hover:text-[#EAC100] cursor-pointer"
                              >
                                <X className="w-5 h-5" aria-hidden="true" />
                              </button>
                            </div>
                            <ProductSpecsBody product={product} tone="dark" />
                          </div>
                        </div>
                      )}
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
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 md:p-6 overflow-y-auto"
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
              className="bg-[#FAF7EB] text-[#174B14] max-w-3xl w-full rounded-3xl overflow-hidden border border-[#174B14]/20 shadow-2xl"
            >
              <div className="bg-[#174B14] text-white px-6 py-4 flex items-center justify-between gap-4">
                <span className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#EAC100]">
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
                    width={1200}
                    height={896}
                    decoding="async"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="md:col-span-7 p-6 md:p-8 space-y-5">
                  <h3
                    id="product-modal-title"
                    className="font-display text-3xl font-extrabold uppercase text-[#174B14]"
                  >
                    {selectedProduct.name}
                  </h3>
                  <ProductSpecsBody product={selectedProduct} tone="light" />

                  <div className="pt-4 border-t border-[#174B14]/12">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProduct(null);
                        navigateToSeoRoute('/contacto', 'contacto');
                      }}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#174B14] text-[#EAC100] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-sm hover:bg-[#246E12] hover:text-white transition-all duration-200 cursor-pointer"
                    >
                      <span>Solicitar cotización de {selectedProduct.name}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
