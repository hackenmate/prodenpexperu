import React, {useEffect, useMemo, useState} from 'react';
import {ArrowUpRight, ChevronDown, EyeOff, FileText, Info, Maximize2, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {HISTORICAL_PRODUCTS, PRODUCT_LINES} from '../data/catalog';
import {assetUrl, navigateToSeoRoute, withBasePath} from '../seo';
import {HistoricalProduct, InquiryPurpose, TeaLineId} from '../types';
import {SLIDE_EASE, SlideReveal, SlideStaggerGrid, SlideStaggerItem} from './MotionPrimitives';

interface CatalogSectionProps {
  activeLine: TeaLineId;
  onSelectLine: (line: TeaLineId) => void;
  onInquireProduct: (productName: string, purpose: InquiryPurpose) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  activeLine,
  onSelectLine,
  onInquireProduct,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<HistoricalProduct | null>(null);
  const [expandedProductIds, setExpandedProductIds] = useState<Record<string, boolean>>({});
  const [showLineDetails, setShowLineDetails] = useState(false);

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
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
    setShowLineDetails(false);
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
      aria-labelledby="catalogo-heading"
      className="bg-[#FAF7EB] py-8 md:py-10 px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Editorial Heading: Title + Concise Subtitle Only */}
        <SlideReveal
          direction="wipe"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1E5D0C]">
              Archivo de Líneas Productivas · PRODENPEX
            </p>
            <h2
              id="catalogo-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight leading-[0.94] text-[#0B2909] mt-2 text-balance"
            >
              CATÁLOGO HISTÓRICO.
              <br />
              <span className="text-[#1E5D0C]">TRES LÍNEAS DE TÉ.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm text-[#0B2909]/70 font-medium">
            Té verde, té negro e infusiones de Huayopata, Cusco.
          </p>
        </SlideReveal>

        {/* 3 Visual Line Overview Cards (Title + Subtitle Only) */}
        <SlideStaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {PRODUCT_LINES.map((line) => {
            const isSelected = line.id === activeLine;
            return (
              <SlideStaggerItem key={line.id}>
                <motion.a
                  whileHover={{y: -5}}
                  whileTap={{scale: 0.99}}
                  transition={{duration: 0.2, ease: SLIDE_EASE}}
                  href={withBasePath(`/productos/${line.slug}`)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectLine(line.id);
                  }}
                  aria-current={isSelected ? 'page' : undefined}
                  className={`group block relative aspect-[4/3] w-full overflow-hidden rounded-lg cursor-pointer bg-[#092808] border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] shadow-md ${
                    isSelected
                      ? 'border-[#EAC100] ring-2 ring-[#092808]/20'
                      : 'border-transparent hover:border-[#1E5D0C]'
                  }`}
                >
                  <img
                    src={assetUrl(line.coverImage)}
                    alt={line.name}
                    width={1200}
                    height={896}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    referrerPolicy="no-referrer"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#061C05]/92 via-[#061C05]/30 to-transparent"
                    aria-hidden="true"
                  />

                  <span
                    className={`absolute top-4 right-4 w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200 ${
                      isSelected
                        ? 'bg-[#EAC100] text-[#092808] border-[#EAC100] scale-105'
                        : 'border-white/40 bg-black/20 text-white group-hover:bg-[#EAC100] group-hover:text-[#092808] group-hover:rotate-12'
                    }`}
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>

                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-[#EAC100]">
                      {line.numberLabel}
                    </p>
                    <h3 className="font-display text-2xl md:text-3xl font-extrabold uppercase mt-1">
                      {line.name}
                    </h3>
                    <p className="text-xs text-white/85 mt-1 truncate">{line.subtitle}</p>
                  </div>
                </motion.a>
              </SlideStaggerItem>
            );
          })}
        </SlideStaggerGrid>

        {/* Individual Product Line Section Header & Tabs */}
        <SlideReveal
          direction="up"
          className="bg-white border border-[#0B2909]/12 p-5 md:p-7 shadow-xs"
        >
          <div
            id={`linea-${currentLineMeta.slug}`}
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#0B2909]/10"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentLineMeta.id}
                initial={{opacity: 0, x: -14}}
                animate={{opacity: 1, x: 0}}
                exit={{opacity: 0, x: 14}}
                transition={{duration: 0.22, ease: SLIDE_EASE}}
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1E5D0C]">
                  {currentLineMeta.numberLabel} · {currentLineMeta.subtitle}
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-1">
                  <h3 className="font-display text-3xl md:text-4xl font-extrabold uppercase text-[#092808]">
                    {currentLineMeta.name}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowLineDetails((prev) => !prev)}
                    aria-expanded={showLineDetails}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5D0C] hover:text-[#092808] border-b border-[#1E5D0C]/40 pb-0.5 transition-colors cursor-pointer"
                  >
                    <span>{showLineDetails ? 'Ocultar ficha de línea' : 'Ver ficha de línea'}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        showLineDetails ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            <div
              className="flex flex-wrap gap-1 p-1 bg-[#FAF7EB] border border-[#0B2909]/10 self-start"
              role="tablist"
              aria-label="Seleccionar línea de productos"
            >
              {PRODUCT_LINES.map((line) => {
                const isSelected = line.id === activeLine;
                return (
                  <button
                    key={line.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectLine(line.id)}
                    className={`relative px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 z-10 cursor-pointer ${
                      isSelected ? 'text-[#EAC100]' : 'text-[#0B2909]/75 hover:text-[#0B2909]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="catalog-tab-indicator"
                        transition={{type: 'spring', stiffness: 420, damping: 34}}
                        className="absolute inset-0 bg-[#092808] -z-10"
                      />
                    )}
                    {line.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Expandable Line Description & Vigencia Comercial Notice */}
          <AnimatePresence>
            {showLineDetails && (
              <motion.div
                initial={{opacity: 0, height: 0}}
                animate={{opacity: 1, height: 'auto'}}
                exit={{opacity: 0, height: 0}}
                transition={{duration: 0.28, ease: SLIDE_EASE}}
                className="overflow-hidden"
              >
                <div className="pt-5 space-y-3">
                  <p className="text-sm text-[#0B2909]/80 leading-relaxed max-w-3xl">
                    {currentLineMeta.description}
                  </p>
                  <div className="flex items-start gap-3 bg-[#FAF7EB] border border-[#0B2909]/12 px-4 py-3 text-xs text-[#0B2909]/80">
                    <Info className="w-4 h-4 text-[#1E5D0C] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong>Vigencia comercial:</strong> Catálogo histórico de PRODENPEX. Los
                      productos marcados como <em>vigencia por confirmar</em> requieren consulta
                      directa para verificar producción actual.
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Animated Slide Grid: Compact Title+Subtitle at rest, Card-Swap Transition on "Ver ficha" */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLine}
              initial={{opacity: 0, x: 24}}
              animate={{opacity: 1, x: 0}}
              exit={{opacity: 0, x: -24}}
              transition={{duration: 0.28, ease: SLIDE_EASE}}
              className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch"
            >
              {lineProducts.map((product, idx) => {
                const isExpanded = Boolean(expandedProductIds[product.id]);

                return (
                  <motion.article
                    key={product.id}
                    initial={{opacity: 0, y: 18}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.32, delay: idx * 0.05, ease: SLIDE_EASE}}
                    whileHover={{y: -4}}
                    className={`group border flex flex-col justify-between overflow-hidden transition-all ${
                      isExpanded
                        ? 'border-[#092808] bg-[#092808] text-white shadow-lg'
                        : 'border-[#0B2909]/12 bg-[#FAF7EB]/40 text-[#0B2909] hover:border-[#1E5D0C] hover:shadow-md'
                    }`}
                  >
                    <AnimatePresence mode="wait">
                      {!isExpanded ? (
                        <motion.div
                          key="compact-face"
                          initial={{opacity: 0, y: 10}}
                          animate={{opacity: 1, y: 0}}
                          exit={{opacity: 0, y: -12}}
                          transition={{duration: 0.24, ease: SLIDE_EASE}}
                          className="flex-1 flex flex-col justify-between"
                        >
                          <div>
                            <div className="aspect-[4/3] w-full overflow-hidden bg-[#092808]/10">
                              <img
                                src={assetUrl(product.image)}
                                alt={`${product.name} – PRODENPEX`}
                                width={1200}
                                height={896}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                                referrerPolicy="no-referrer"
                              />
                            </div>

                            <div className="p-4 pb-3">
                              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1E5D0C]">
                                {product.availabilityLabel}
                              </p>
                              <h4 className="font-display text-2xl font-bold uppercase text-[#092808] mt-0.5 leading-tight">
                                {product.name}
                              </h4>
                            </div>
                          </div>

                          <div className="px-4 pb-4 pt-1 flex items-center justify-between gap-2">
                            <motion.button
                              whileTap={{scale: 0.98}}
                              type="button"
                              onClick={() => toggleProductFicha(product.id)}
                              className="flex-1 py-2.5 px-4 bg-[#092808] text-[#EAC100] text-xs font-bold uppercase tracking-wider hover:bg-[#1E5D0C] hover:text-white transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Ver ficha</span>
                            </motion.button>
                            <motion.button
                              whileTap={{scale: 0.98}}
                              type="button"
                              onClick={() =>
                                onInquireProduct(
                                  product.name,
                                  product.name.toLowerCase().includes('granel')
                                    ? 'Consultar por ventas mayoristas'
                                    : 'Solicitar cotización'
                                )
                              }
                              className="py-2.5 px-3.5 border border-[#092808]/25 text-xs font-semibold text-[#092808] hover:border-[#092808] transition-colors cursor-pointer"
                            >
                              Consultar
                            </motion.button>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="ficha-face"
                          initial={{opacity: 0, y: 14}}
                          animate={{opacity: 1, y: 0}}
                          exit={{opacity: 0, y: -10}}
                          transition={{duration: 0.26, ease: SLIDE_EASE}}
                          className="flex-1 flex flex-col justify-between p-5"
                        >
                          <div className="space-y-3">
                            <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/15">
                              <div>
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#EAC100]">
                                  {product.availabilityLabel}
                                </p>
                                <h4 className="font-display text-2xl font-bold uppercase text-white mt-0.5">
                                  {product.name}
                                </h4>
                              </div>
                              <button
                                type="button"
                                onClick={() => setSelectedProduct(product)}
                                title="Ampliar ficha en ventana"
                                aria-label={`Ampliar ficha de ${product.name}`}
                                className="p-1.5 text-white/75 hover:text-[#EAC100] transition-colors cursor-pointer shrink-0"
                              >
                                <Maximize2 className="w-4 h-4" aria-hidden="true" />
                              </button>
                            </div>

                            <p className="text-xs text-white/85 leading-relaxed">
                              {product.description}
                            </p>

                            <div className="pt-2 border-t border-white/15">
                              <p className="text-[11px] font-bold uppercase text-[#EAC100]">
                                Características
                              </p>
                              <ul className="mt-1 space-y-1 text-xs text-white/80 list-disc list-inside">
                                {product.characteristics.map((c, cIdx) => (
                                  <li key={cIdx}>{c}</li>
                                ))}
                              </ul>
                            </div>

                            <div className="pt-2 border-t border-white/15">
                              <p className="text-[11px] font-bold uppercase text-[#EAC100]">
                                Presentaciones y registro comercial
                              </p>
                              <p className="text-xs text-white/85 mt-1">
                                {product.presentations.join(' · ')}
                              </p>
                              <p className="text-[11px] text-white/65 mt-1">
                                {product.commercialInfo}
                              </p>
                            </div>
                          </div>

                          <div className="pt-4 mt-4 border-t border-white/15 flex items-center justify-between gap-2">
                            <motion.button
                              whileTap={{scale: 0.98}}
                              type="button"
                              onClick={() =>
                                onInquireProduct(
                                  product.name,
                                  product.name.toLowerCase().includes('granel')
                                    ? 'Consultar por ventas mayoristas'
                                    : 'Solicitar cotización'
                                )
                              }
                              className="flex-1 py-2.5 px-3 bg-[#EAC100] text-[#092808] text-xs font-bold uppercase tracking-wider hover:bg-[#f6cf1a] transition-colors text-center cursor-pointer"
                            >
                              Consultar
                            </motion.button>
                            <motion.button
                              whileTap={{scale: 0.98}}
                              type="button"
                              onClick={() => toggleProductFicha(product.id)}
                              className="py-2.5 px-3 border border-white/30 text-xs font-semibold text-white hover:border-[#EAC100] hover:text-[#EAC100] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Cerrar ficha</span>
                            </motion.button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </SlideReveal>
      </div>

      {/* Product Detail Modal with Slide/Spring Transition */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 md:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
          >
            <motion.div
              initial={{opacity: 0, scale: 0.95, y: 18}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.96, y: 12}}
              transition={{duration: 0.28, ease: SLIDE_EASE}}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF7EB] text-[#0B2909] max-w-2xl w-full overflow-hidden border border-[#0B2909]/20 shadow-2xl"
            >
              <div className="bg-[#092808] text-white px-6 py-4 flex items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#EAC100]">
                  {selectedProduct.availabilityLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="text-white/80 hover:text-[#EAC100] p-1"
                  aria-label="Cerrar detalle de producto"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-5 aspect-[4/3] md:aspect-auto">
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

                <div className="md:col-span-7 p-6 md:p-8 space-y-4">
                  <h3
                    id="product-modal-title"
                    className="font-display text-3xl font-extrabold uppercase text-[#092808]"
                  >
                    {selectedProduct.name}
                  </h3>
                  <p className="text-sm text-[#0B2909]/80 leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  <div className="space-y-2 text-xs pt-2 border-t border-[#0B2909]/10">
                    <div>
                      <p className="font-bold uppercase text-[#1E5D0C]">Características</p>
                      <ul className="mt-1 space-y-1 list-disc list-inside text-[#0B2909]/80">
                        {selectedProduct.characteristics.map((c, idx) => (
                          <li key={idx}>{c}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-bold uppercase text-[#1E5D0C]">Presentaciones</p>
                      <p className="text-[#0B2909]/80 mt-0.5">
                        {selectedProduct.presentations.join(' · ')}
                      </p>
                    </div>
                    <div>
                      <p className="font-bold uppercase text-[#1E5D0C]">Información comercial</p>
                      <p className="text-[#0B2909]/80 mt-0.5">{selectedProduct.commercialInfo}</p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <motion.button
                      whileTap={{scale: 0.98}}
                      type="button"
                      onClick={() => {
                        const productName = selectedProduct.name;
                        setSelectedProduct(null);
                        onInquireProduct(productName, 'Solicitar cotización');
                      }}
                      className="w-full py-3 bg-[#092808] text-[#EAC100] text-xs font-bold hover:bg-[#1E5D0C] hover:text-white transition-colors"
                    >
                      Consultar sobre {selectedProduct.name}
                    </motion.button>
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
