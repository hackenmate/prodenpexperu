import React, {useEffect, useMemo, useRef, useState} from 'react';
import {ArrowUpRight, MessageCircle, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {HISTORICAL_PRODUCTS, PRODUCT_LINES} from '../data/catalog';
import {COMPANY_CONFIG} from '../data/companyConfig';
import {assetUrl, navigateToSeoRoute} from '../seo';
import {HistoricalProduct, TeaLineId} from '../types';
import {SLIDE_EASE, SlideReveal} from './MotionPrimitives';
import {TeaButton, TeaInfusionLayer, type TeaInfusionTone, useTeaInfusion} from './TeaButton';
import {TeaSprigIcon, TeaSteamOverlay, UnfoldingLeafGlyph} from './TeaIcons';

interface CatalogSectionProps {
  activeLine: TeaLineId;
  onSelectLine: (line: TeaLineId) => void;
}

interface LineVisualConfig {
  infusionTone: TeaInfusionTone;
  tabBgHex: string;
  tabTextHex: string;
  accentTextClass: string;
  steamColorClass: string;
  showcaseTopBorderClass: string;
  showcaseBorderClass: string;
  cardBorderClass: string;
  cardTopStripClass: string;
  modalHeaderClass: string;
  modalBadgeClass: string;
  ctaLabel: string;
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
    infusionTone: 'green',
    tabBgHex: '#174B14',
    tabTextHex: '#EAC100',
    accentTextClass: 'text-[#246E12]',
    steamColorClass: 'text-[#246E12]',
    showcaseTopBorderClass: 'border-t-[#246E12]',
    showcaseBorderClass: 'border-[#246E12]/30',
    cardBorderClass: 'border-[#246E12]/35 bg-[#FFFFFF]',
    cardTopStripClass: 'bg-[#246E12]',
    modalHeaderClass: 'bg-[#174B14]',
    modalBadgeClass: 'text-[#EAC100]',
    ctaLabel: 'Ver ficha del té verde',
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
    infusionTone: 'amber',
    tabBgHex: '#4A290D',
    tabTextHex: '#EAC100',
    accentTextClass: 'text-[#4A290D]',
    steamColorClass: 'text-[#593514]',
    showcaseTopBorderClass: 'border-t-[#593514]',
    showcaseBorderClass: 'border-[#593514]/35',
    cardBorderClass: 'border-[#593514]/40 bg-[#FFFFFF]',
    cardTopStripClass: 'bg-[#593514]',
    modalHeaderClass: 'bg-[#361D08]',
    modalBadgeClass: 'text-[#EAC100]',
    ctaLabel: 'Ver ficha del té negro',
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
    infusionTone: 'crimson',
    tabBgHex: '#7A1C1C',
    tabTextHex: '#FAF7EB',
    accentTextClass: 'text-[#7A1C1C]',
    steamColorClass: 'text-[#8C2318]',
    showcaseTopBorderClass: 'border-t-[#8C2318]',
    showcaseBorderClass: 'border-[#8C2318]/35',
    cardBorderClass: 'border-[#8C2318]/40 bg-[#FFFFFF]',
    cardTopStripClass: 'bg-[#8C2318]',
    modalHeaderClass: 'bg-[#6A1610]',
    modalBadgeClass: 'text-[#FAF7EB]',
    ctaLabel: 'Ver ficha del té rojo',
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

      <div className="pt-3 border-t border-[#174B14]/15">
        <p className={`text-xs font-bold uppercase tracking-wider ${accentTextClass}`}>
          Características técnicas
        </p>
        <ul className="mt-2 space-y-1.5 text-base text-[#174B14]/90 list-disc list-inside">
          {product.characteristics.map((c, cIdx) => (
            <li key={cIdx}>{c}</li>
          ))}
        </ul>
      </div>

      <div className="pt-3 border-t border-[#174B14]/15">
        <p className={`text-xs font-bold uppercase tracking-wider ${accentTextClass}`}>
          Presentación comercial
        </p>
        <p className="text-base text-[#174B14] mt-1">{product.presentations.join(', ')}</p>
        <p className="text-sm text-[#174B14]/85 mt-1">{product.commercialInfo}</p>
      </div>
    </div>
  );
};

const InfusedProductArticle: React.FC<{
  product: HistoricalProduct;
  visual: LineVisualConfig;
  onOpenDetail: (p: HistoricalProduct) => void;
  whatsappHref: string;
}> = ({product, visual, onOpenDetail, whatsappHref}) => {
  const {origin, active, prefersReducedMotion, handlers} = useTeaInfusion();

  return (
    <article
      {...handlers}
      className={`relative overflow-hidden rounded-xl border ${visual.cardBorderClass} text-[#174B14] min-h-[340px] flex flex-col justify-between transition-colors duration-200`}
    >
      {/* Persistent line color coding band at top of card */}
      <div className={`h-1.5 w-full ${visual.cardTopStripClass} relative z-20`} aria-hidden="true" />

      {/* Tea-infusion signature overlay from cursor entry or touch press */}
      <TeaInfusionLayer
        origin={origin}
        active={active}
        tone={visual.infusionTone}
        reducedMotion={prefersReducedMotion}
      />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-stretch flex-1">
        <div className="md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[380px] lg:min-h-[420px] w-full overflow-hidden bg-[#10360E]">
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
            <p className={`text-sm font-bold ${visual.accentTextClass}`}>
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
                <li key={i} className="flex items-start gap-2.5 text-base text-[#174B14]/90">
                  <TeaSprigIcon className={`w-5 h-5 shrink-0 mt-0.5 ${visual.accentTextClass}`} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-[#174B14]/15 flex flex-wrap items-center justify-between gap-4">
            <span className="text-sm font-medium text-[#174B14]/85">
              {product.presentations.join(', ')}
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <TeaButton
                variant="secondary"
                surface="light"
                infusionTone={visual.infusionTone}
                onClick={() => onOpenDetail(product)}
              >
                {visual.ctaLabel}
              </TeaButton>
              <TeaButton
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                surface="light"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Cotizar por WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </TeaButton>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  activeLine,
  onSelectLine,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProduct, setSelectedProduct] = useState<HistoricalProduct | null>(null);
  const [cupSteaming, setCupSteaming] = useState(false);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const steamTimerRef = useRef<number | null>(null);

  const primaryWhatsapp =
    COMPANY_CONFIG.contact.phones.find((p) => 'whatsappHref' in p && p.whatsappHref)
      ?.whatsappHref || 'https://wa.me/51989911414';

  useEffect(() => {
    return () => {
      if (steamTimerRef.current !== null) {
        window.clearTimeout(steamTimerRef.current);
      }
    };
  }, []);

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

  const triggerCupSteam = (durationMs?: number) => {
    if (steamTimerRef.current !== null) {
      window.clearTimeout(steamTimerRef.current);
      steamTimerRef.current = null;
    }
    setCupSteaming(true);
    if (durationMs) {
      steamTimerRef.current = window.setTimeout(() => setCupSteaming(false), durationMs);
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
            <h2
              id="catalogo-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight leading-[0.94] text-[#174B14] text-balance"
            >
              VENTA A GRANEL, <span className="text-[#246E12]">LÍNEAS EN SACOS.</span>
            </h2>
          </div>

          <p className="max-w-lg text-base text-[#174B14]/85 font-normal leading-relaxed">
            Tres variedades puras elaboradas en Huayopata, Cusco, destinadas a envasadores, distribuidores e industria alimentaria y farmacéutica sin mezclas ni fraccionamiento.
          </p>
        </SlideReveal>

        {/* Architectural container permanently color-coded to active tea line */}
        <SlideReveal
          direction="up"
          className={`bg-white rounded-2xl border border-t-4 ${activeVisual.showcaseBorderClass} ${activeVisual.showcaseTopBorderClass} p-5 sm:p-8 transition-colors duration-200`}
        >
          <div
            id={`linea-${currentLineMeta.slug}`}
            className="pb-6 sm:pb-8 border-b border-[#174B14]/15 space-y-6"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
              <p className={`text-sm font-bold transition-colors duration-200 ${activeVisual.accentTextClass}`}>
                {currentLineMeta.numberLabel}
              </p>

              <div
                className="grid grid-cols-1 sm:inline-flex sm:flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#FAF7EB] border border-[#174B14]/15 w-full sm:w-auto shrink-0"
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
                    <motion.button
                      key={line.id}
                      type="button"
                      role="tab"
                      id={`tab-${line.id}`}
                      aria-controls={isSelected ? `panel-${line.id}` : undefined}
                      aria-selected={isSelected}
                      whileTap={prefersReducedMotion ? undefined : {scale: 0.97}}
                      onClick={() => handleSelectLine(line.id)}
                      className={`relative min-h-[44px] px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B14] ${
                        isSelected ? '' : 'text-[#174B14] hover:bg-[#174B14]/8'
                      }`}
                      style={isSelected ? {color: lineVisual.tabTextHex} : undefined}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId={prefersReducedMotion ? undefined : 'catalog-line-tab-bg'}
                          transition={{type: 'spring', stiffness: 430, damping: 32}}
                          className="absolute inset-0 rounded-lg"
                          style={{backgroundColor: lineVisual.tabBgHex}}
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{line.name}</span>
                    </motion.button>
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
                {/* Cup figure with subtle steam micro-interaction on hover or touch */}
                <figure
                  tabIndex={0}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'touch') triggerCupSteam();
                  }}
                  onPointerLeave={() => setCupSteaming(false)}
                  onPointerDown={() => triggerCupSteam(1800)}
                  onFocus={() => triggerCupSteam()}
                  onBlur={() => setCupSteaming(false)}
                  className={`relative h-full rounded-xl border border-t-2 ${activeVisual.showcaseBorderClass} ${activeVisual.showcaseTopBorderClass} bg-white p-4 sm:p-6 flex flex-col items-center justify-between text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B14] cursor-default transition-colors duration-200`}
                >
                  <div className="relative w-full aspect-square max-w-[135px] sm:max-w-[190px] overflow-visible rounded-lg bg-white flex items-center justify-center">
                    <TeaSteamOverlay
                      active={cupSteaming}
                      colorClass={activeVisual.steamColorClass}
                    />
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
                    className={`mt-3 text-xs sm:text-sm font-bold transition-colors duration-200 ${activeVisual.accentTextClass}`}
                  >
                    {activeVisual.cupCaption}
                  </figcaption>
                </figure>

                <figure
                  className={`h-full rounded-xl border border-t-2 ${activeVisual.showcaseBorderClass} ${activeVisual.showcaseTopBorderClass} bg-white p-4 sm:p-6 flex flex-col items-center justify-between text-center transition-colors duration-200`}
                >
                  <div className="w-full aspect-square max-w-[135px] sm:max-w-[190px] overflow-hidden rounded-lg bg-white flex items-center justify-center">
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
                    className={`mt-3 text-xs sm:text-sm font-bold transition-colors duration-200 ${activeVisual.accentTextClass}`}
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
                {lineProducts.map((product) => (
                  <InfusedProductArticle
                    key={product.id}
                    product={product}
                    visual={LINE_VISUALS[product.lineId] || activeVisual}
                    onOpenDetail={setSelectedProduct}
                    whatsappHref={primaryWhatsapp}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </SlideReveal>
      </div>

      {/* Product Detail Modal with Unfolding Leaf Micro-Interaction */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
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
              className="bg-[#FAF7EB] text-[#174B14] max-w-3xl w-full max-h-[90svh] rounded-2xl overflow-y-auto border border-[#174B14]/25"
            >
              <div
                className={`sticky top-0 z-10 ${modalVisual.modalHeaderClass} text-white px-5 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-4`}
              >
                <span
                  className={`inline-flex items-center gap-2 text-xs sm:text-sm font-bold ${modalVisual.modalBadgeClass}`}
                >
                  <UnfoldingLeafGlyph open={true} className="w-5 h-5 shrink-0" />
                  <span>{selectedProduct.availabilityLabel}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="text-white hover:text-[#EAC100] hover:bg-white/10 active:scale-[0.94] rounded-full min-w-[44px] min-h-[44px] inline-flex items-center justify-center transition-[transform,background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] cursor-pointer"
                  aria-label="Cerrar ficha de producto"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-5 aspect-[4/3] md:aspect-auto bg-[#10360E]">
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

                <div className="md:col-span-7 p-5 sm:p-6 md:p-8 flex flex-col justify-between gap-5">
                  <div className="space-y-5">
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

                  <div className="pt-4 border-t border-[#174B14]/15 flex flex-wrap items-center gap-3">
                    <TeaButton
                      href={primaryWhatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="whatsapp"
                      surface="light"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Cotizar por WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </TeaButton>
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
