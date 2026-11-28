import React, {useState} from 'react';
import {
  ArrowUpRight,
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Factory,
  FileText,
  Globe2,
  MapPin,
  Mountain,
  Store,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {COMPANY_CONFIG, PRODUCTION_AREAS} from '../data/companyConfig';
import {assetUrl, navigateToSeoRoute, withBasePath} from '../seo';
import {InquiryPurpose} from '../types';
import {SLIDE_EASE, SlideReveal, SlideStaggerGrid, SlideStaggerItem} from './MotionPrimitives';

interface ProductionAndOriginSectionProps {
  onCommercialAction: (purpose: InquiryPurpose, productHint?: string) => void;
}

export const ProductionAndOriginSection: React.FC<ProductionAndOriginSectionProps> = ({
  onCommercialAction,
}) => {
  const [selectedAreaId, setSelectedAreaId] = useState<string>(PRODUCTION_AREAS[0].id);
  const [showNosotrosFicha, setShowNosotrosFicha] = useState(false);
  const [showOrigenFicha, setShowOrigenFicha] = useState(false);
  const [showStageFicha, setShowStageFicha] = useState(false);
  const [showNationalFicha, setShowNationalFicha] = useState(false);
  const [showIntlFicha, setShowIntlFicha] = useState(false);

  const activeIndex = Math.max(
    0,
    PRODUCTION_AREAS.findIndex((area) => area.id === selectedAreaId)
  );
  const activeArea = PRODUCTION_AREAS[activeIndex] || PRODUCTION_AREAS[0];

  const handleStepStage = (delta: number) => {
    const nextIdx = (activeIndex + delta + PRODUCTION_AREAS.length) % PRODUCTION_AREAS.length;
    setSelectedAreaId(PRODUCTION_AREAS[nextIdx].id);
  };

  return (
    <>
      {/* 1. NOSOTROS — HISTORIA Y TRAYECTORIA */}
      <section
        id="nosotros"
        aria-labelledby="nosotros-heading"
        className="bg-[#092808] text-white overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-stretch">
          {/* Left 50%: Factory Conveyor Photo */}
          <SlideReveal
            direction="left"
            className="relative min-h-[280px] lg:min-h-[400px] overflow-hidden"
          >
            <motion.img
              initial={{scale: 1.06}}
              whileInView={{scale: 1}}
              viewport={{once: true, amount: 0.15}}
              transition={{duration: 0.85, ease: SLIDE_EASE}}
              src={assetUrl('/assets/optimized/tea_factory_conveyor.webp')}
              alt="Procesamiento de hojas de té en la planta industrial de PRODENPEX en Huayopata, Cusco"
              width={1200}
              height={896}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#061C05]/85 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-6 left-7 right-7">
              <p className="font-display text-xl md:text-2xl font-bold uppercase tracking-wide text-white">
                EL TÉ ES NUESTRO OFICIO.
              </p>
              <p className="text-xs text-white/75 mt-1">
                {COMPANY_CONFIG.location.shortAddress}
              </p>
            </div>
          </SlideReveal>

          {/* Right 50%: Title + Subtitle + Key Numbers + Expandable Ficha */}
          <SlideReveal
            direction="right"
            className="p-7 sm:p-10 lg:p-12 flex flex-col justify-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAC100]">
              Nosotros · Identidad e Historia
            </p>
            <h2
              id="nosotros-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight leading-[0.94] mt-2 text-balance"
            >
              TRADICIÓN FAMILIAR
              <br />
              EN <span className="text-[#EAC100]">HUAYOPATA.</span>
            </h2>

            <p className="mt-3 text-sm md:text-base text-white/80 max-w-md leading-relaxed">
              Plantaciones propias tipo jardín y planta procesadora en La Convención, Cusco.
            </p>

            <div className="mt-5 pt-5 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
              <div>
                <span className="font-display text-4xl md:text-5xl font-extrabold text-[#EAC100] tabular-nums leading-none">
                  80+
                </span>
                <p className="text-xs font-semibold text-white mt-1.5">
                  Años de trayectoria familiar
                </p>
              </div>

              <div className="border-t sm:border-t-0 sm:border-l border-white/15 pt-4 sm:pt-0 sm:pl-6">
                <p className="text-[11px] uppercase tracking-wider text-[#EAC100] font-semibold">
                  RUC histórico
                </p>
                <p className="font-display text-3xl font-bold text-white tabular-nums mt-1">
                  {COMPANY_CONFIG.historicalRuc.value}
                </p>
              </div>
            </div>

            <AnimatePresence>
              {showNosotrosFicha && (
                <motion.div
                  initial={{opacity: 0, height: 0}}
                  animate={{opacity: 1, height: 'auto'}}
                  exit={{opacity: 0, height: 0}}
                  transition={{duration: 0.3, ease: SLIDE_EASE}}
                  className="overflow-hidden"
                >
                  <div className="mt-5 pt-4 border-t border-white/15 space-y-3 text-xs md:text-sm text-white/80 leading-relaxed max-w-lg">
                    <p>
                      PRODENPEX es una fábrica de té en Perú dedicada al procesamiento, fabricación y
                      envasado de productos derivados del té desde el sector Yanayaco Chico s/n,
                      distrito de Huayopata, Cusco.
                    </p>
                    <ul className="space-y-1.5 list-disc list-inside text-white/75">
                      {COMPANY_CONFIG.history.pillars.map((pillar, idx) => (
                        <li key={idx}>{pillar}</li>
                      ))}
                    </ul>
                    <p className="text-[11px] text-white/60">
                      Referencia histórica de trayectoria familiar e identificación RUC sujetas a
                      confirmación documental.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center gap-6">
              <motion.button
                whileTap={{scale: 0.98}}
                type="button"
                onClick={() => setShowNosotrosFicha((prev) => !prev)}
                aria-expanded={showNosotrosFicha}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#EAC100] text-[#092808] text-xs font-bold uppercase tracking-wider hover:bg-[#f6cf1a] transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{showNosotrosFicha ? 'Ocultar ficha' : 'Ver ficha histórica'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    showNosotrosFicha ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </motion.button>

              <motion.a
                whileHover={{x: 3}}
                href={withBasePath('/origen-huayopata')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSeoRoute('/origen-huayopata', 'origen-huayopata');
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b border-white/60 pb-1.5 hover:text-[#EAC100] hover:border-[#EAC100] transition-colors"
              >
                <span>Explorar origen</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </motion.a>
            </div>
          </SlideReveal>
        </div>
      </section>

      {/* 2. ORIGEN: HUAYOPATA, CUSCO */}
      <section
        id="origen-huayopata"
        aria-labelledby="origen-heading"
        className="bg-[#EAC100] text-[#092808] py-8 md:py-10 px-6 md:px-10 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto">
          <SlideReveal
            direction="wipe"
            className="flex items-center justify-between gap-4 pb-4 border-b border-[#092808]/20"
          >
            <p className="text-xs font-bold uppercase tracking-[0.16em]">
              Origen geográfico e identidad territorial
            </p>
            <Mountain className="w-6 h-6 text-[#092808]" aria-hidden="true" />
          </SlideReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6">
            <SlideReveal direction="left" className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#1E5D0C]">
                Provincia de La Convención · Región Cusco
              </p>
              <h2
                id="origen-heading"
                className="font-display font-extrabold uppercase leading-[0.88] tracking-tight text-[#092808] text-5xl sm:text-6xl md:text-7xl mt-2 text-balance"
              >
                HUAYOPATA,
                <br />
                <span className="text-[#1E5D0C]">CUSCO.</span>
              </h2>
              <p className="mt-3 text-sm md:text-base font-medium text-[#092808]/85 max-w-md">
                Sector Yanayaco Chico s/n · Ceja de selva cusqueña.
              </p>

              <AnimatePresence>
                {showOrigenFicha && (
                  <motion.p
                    initial={{opacity: 0, height: 0}}
                    animate={{opacity: 1, height: 'auto'}}
                    exit={{opacity: 0, height: 0}}
                    transition={{duration: 0.28, ease: SLIDE_EASE}}
                    className="overflow-hidden mt-3 text-sm text-[#092808]/90 max-w-lg leading-relaxed"
                  >
                    En el distrito de Huayopata —Sector Yanayaco Chico s/n— se desarrolla la actividad
                    productiva de PRODENPEX, conectando el entorno agrícola de ceja de selva cusqueña
                    con el procesamiento industrial del té peruano.
                  </motion.p>
                )}
              </AnimatePresence>

              <motion.button
                whileTap={{scale: 0.98}}
                type="button"
                onClick={() => setShowOrigenFicha((prev) => !prev)}
                aria-expanded={showOrigenFicha}
                className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 bg-[#092808] text-[#EAC100] text-xs font-bold uppercase tracking-wider hover:bg-[#1E5D0C] hover:text-white transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{showOrigenFicha ? 'Ocultar ficha de origen' : 'Ver ficha de origen'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    showOrigenFicha ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </motion.button>
            </SlideReveal>

            <SlideStaggerGrid className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SlideStaggerItem>
                <motion.div whileHover={{y: -3}} className="bg-[#092808] text-white p-5 h-full">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#EAC100]">
                    Ubicación de planta
                  </p>
                  <p className="font-display text-2xl font-bold uppercase mt-1.5 leading-tight">
                    Yanayaco Chico s/n
                  </p>
                  <AnimatePresence>
                    {showOrigenFicha && (
                      <motion.p
                        initial={{opacity: 0, y: 6}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, y: -4}}
                        className="text-xs text-white/80 mt-2 leading-relaxed"
                      >
                        {COMPANY_CONFIG.location.address}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              </SlideStaggerItem>

              <SlideStaggerItem>
                <motion.div
                  whileHover={{y: -3}}
                  className="bg-white/70 border border-[#092808]/15 p-5 h-full"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#1E5D0C]">
                    Plantaciones de té
                  </p>
                  <p className="font-display text-2xl font-bold uppercase text-[#092808] mt-1.5 leading-tight">
                    Cultivo tipo jardín
                  </p>
                  <AnimatePresence>
                    {showOrigenFicha && (
                      <motion.p
                        initial={{opacity: 0, y: 6}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, y: -4}}
                        className="text-xs text-[#092808]/85 mt-2 leading-relaxed"
                      >
                        Plantaciones propias descritas históricamente como tipo jardín, integradas al
                        entorno agrícola de La Convención.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              </SlideStaggerItem>

              <SlideStaggerItem>
                <motion.div
                  whileHover={{y: -3}}
                  className="bg-white/70 border border-[#092808]/15 p-5 h-full"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#1E5D0C]">
                    Identidad territorial
                  </p>
                  <p className="font-display text-2xl font-bold uppercase text-[#092808] mt-1.5 leading-tight">
                    Valle La Convención
                  </p>
                  <AnimatePresence>
                    {showOrigenFicha && (
                      <motion.p
                        initial={{opacity: 0, y: 6}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, y: -4}}
                        className="text-xs text-[#092808]/85 mt-2 leading-relaxed"
                      >
                        La producción de té de Huayopata responde a la vocación agrícola histórica de
                        los valles cusqueños.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              </SlideStaggerItem>

              <SlideStaggerItem>
                <motion.div
                  whileHover={{y: -3}}
                  className="bg-white/70 border border-[#092808]/15 p-5 h-full"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#1E5D0C]">
                    Altitud referencial
                  </p>
                  <p className="font-display text-3xl font-extrabold text-[#092808] tabular-nums mt-1">
                    {COMPANY_CONFIG.location.historicalAltitudeMsnm.value}
                  </p>
                  <AnimatePresence>
                    {showOrigenFicha && (
                      <motion.p
                        initial={{opacity: 0, y: 6}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, y: -4}}
                        className="text-[11px] text-[#092808]/75 mt-2 leading-snug"
                      >
                        Mencionada en registros históricos; dato pendiente de verificación técnica.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              </SlideStaggerItem>
            </SlideStaggerGrid>
          </div>

          <div className="pt-5 border-t border-[#092808]/20 flex flex-wrap items-center justify-between gap-4 text-xs font-bold uppercase tracking-wider">
            <span>Productores de té en Cusco · Té de Huayopata</span>
            <motion.a
              whileHover={{x: 2}}
              href={withBasePath('/ubicacion-huayopata')}
              onClick={(e) => {
                e.preventDefault();
                navigateToSeoRoute('/ubicacion-huayopata', 'mapa-huayopata');
              }}
              className="inline-flex items-center gap-1.5 underline hover:text-[#1E5D0C]"
            >
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ver Huayopata en el mapa</span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* 3. PRODUCCIÓN E INDUSTRIA (Interactive 7-Slide Process Showcase) */}
      <section
        id="produccion"
        aria-labelledby="produccion-heading"
        className="bg-white py-8 md:py-10 px-6 md:px-10 border-t border-[#0B2909]/10 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto">
          <SlideReveal
            direction="wipe"
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1E5D0C]">
                Actividad Industrial · Procesamiento de Té en Perú
              </p>
              <h2
                id="produccion-heading"
                className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-[#0B2909] leading-[0.95] mt-2 text-balance"
              >
                PRODUCCIÓN E
                <br />
                <span className="text-[#1E5D0C]">INDUSTRIA.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm text-[#0B2909]/70 font-medium">
              Siete áreas de proceso industrial en Huayopata.
            </p>
          </SlideReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left 6 cols: Clean 7-stage Titles Only */}
            <SlideReveal direction="left" className="lg:col-span-6 space-y-2">
              {PRODUCTION_AREAS.map((area) => {
                const isSelected = area.id === activeArea.id;
                return (
                  <motion.button
                    key={area.id}
                    type="button"
                    whileHover={{x: 4}}
                    whileTap={{scale: 0.99}}
                    onClick={() => setSelectedAreaId(area.id)}
                    className={`relative w-full text-left px-4 py-3 border transition-colors flex items-center justify-between gap-4 overflow-hidden cursor-pointer ${
                      isSelected
                        ? 'bg-[#092808] text-white border-[#092808] shadow-md'
                        : 'bg-[#FAF7EB]/60 text-[#0B2909] border-[#0B2909]/12 hover:border-[#1E5D0C]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="production-active-rail"
                        transition={{type: 'spring', stiffness: 420, damping: 32}}
                        className="absolute left-0 top-0 bottom-0 w-1 bg-[#EAC100]"
                        aria-hidden="true"
                      />
                    )}
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-display text-2xl font-extrabold tabular-nums leading-none ${
                          isSelected ? 'text-[#EAC100]' : 'text-[#1E5D0C]'
                        }`}
                      >
                        {area.number}
                      </span>
                      <div>
                        <h3 className="font-bold text-sm md:text-base">{area.title}</h3>
                        <p
                          className={`text-[11px] uppercase tracking-wider mt-0.5 ${
                            isSelected ? 'text-[#EAC100]/90' : 'text-[#0B2909]/55'
                          }`}
                        >
                          {area.photoSlotLabel}
                        </p>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-[#EAC100]' : 'text-[#0B2909]/35'
                      }`}
                      aria-hidden="true"
                    />
                  </motion.button>
                );
              })}
            </SlideReveal>

            {/* Right 6 cols: Interactive Presentation Stage + Ver ficha de etapa */}
            <SlideReveal
              direction="right"
              className="lg:col-span-6 flex flex-col justify-between bg-[#FAF7EB] border border-[#0B2909]/12 overflow-hidden shadow-sm"
            >
              <div className="relative flex-1 min-h-[300px] overflow-hidden bg-[#092808]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeArea.id}
                    initial={{opacity: 0, x: 28, scale: 1.03}}
                    animate={{opacity: 1, x: 0, scale: 1}}
                    exit={{opacity: 0, x: -28, scale: 0.99}}
                    transition={{duration: 0.36, ease: SLIDE_EASE}}
                    className="absolute inset-0"
                  >
                    <img
                      src={assetUrl(activeArea.image)}
                      alt={activeArea.photoSlotLabel}
                      width={1200}
                      height={896}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#061C05]/90 via-[#061C05]/25 to-transparent"
                      aria-hidden="true"
                    />
                    <motion.div
                      initial={{opacity: 0, y: 14}}
                      animate={{opacity: 1, y: 0}}
                      transition={{duration: 0.3, delay: 0.08, ease: SLIDE_EASE}}
                      className="absolute bottom-6 left-6 right-6 text-white"
                    >
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#EAC100]">
                        <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{activeArea.photoSlotLabel}</span>
                      </div>
                      <h4 className="font-display text-3xl font-extrabold uppercase mt-1">
                        {activeArea.number}. {activeArea.title}
                      </h4>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="bg-white border-t border-[#0B2909]/10">
                <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setShowStageFicha((prev) => !prev)}
                    aria-expanded={showStageFicha}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#092808] text-[#EAC100] text-xs font-bold uppercase tracking-wider hover:bg-[#1E5D0C] hover:text-white transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{showStageFicha ? 'Ocultar ficha de etapa' : 'Ver ficha de etapa'}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        showStageFicha ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-bold tabular-nums text-[#092808]/70 mr-1">
                      {activeArea.number} / 0{PRODUCTION_AREAS.length}
                    </span>
                    <motion.button
                      whileTap={{scale: 0.94}}
                      type="button"
                      onClick={() => handleStepStage(-1)}
                      aria-label="Etapa anterior de producción"
                      className="w-9 h-9 border border-[#0B2909]/20 flex items-center justify-center text-[#092808] hover:bg-[#092808] hover:text-[#EAC100] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </motion.button>
                    <motion.button
                      whileTap={{scale: 0.94}}
                      type="button"
                      onClick={() => handleStepStage(1)}
                      aria-label="Siguiente etapa de producción"
                      className="w-9 h-9 bg-[#092808] text-[#EAC100] flex items-center justify-center hover:bg-[#1E5D0C] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </motion.button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {showStageFicha && (
                    <motion.div
                      key={activeArea.id}
                      initial={{opacity: 0, height: 0}}
                      animate={{opacity: 1, height: 'auto'}}
                      exit={{opacity: 0, height: 0}}
                      transition={{duration: 0.25, ease: SLIDE_EASE}}
                      className="overflow-hidden border-t border-[#0B2909]/10 bg-[#FAF7EB]/70"
                    >
                      <div className="p-5 sm:px-6 space-y-2">
                        <p className="text-sm text-[#0B2909]/85 leading-relaxed">
                          {activeArea.description}
                        </p>
                        <div className="flex items-center gap-2 text-[11px] text-[#0B2909]/65 pt-1">
                          <Factory className="w-3.5 h-3.5 text-[#1E5D0C] shrink-0" aria-hidden="true" />
                          <span>Planta industrial Huayopata, La Convención, Cusco.</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </SlideReveal>
          </div>
        </div>
      </section>

      {/* 4. MERCADO NACIONAL E INTERNACIONAL */}
      <section
        id="mercados"
        aria-labelledby="mercados-heading"
        className="bg-[#1E5D0C] text-white py-8 md:py-10 px-6 md:px-10 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <SlideReveal direction="left" className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAC100]">
                Proyección Comercial · Nacional e Internacional
              </p>
              <h2
                id="mercados-heading"
                className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase leading-[0.94] tracking-tight mt-3 text-balance"
              >
                CANALES Y
                <br />
                MERCADOS EN <span className="text-[#EAC100]">EXPANSIÓN.</span>
              </h2>
              <p className="mt-4 text-sm md:text-base text-white/85 leading-relaxed max-w-md">
                Canales nacionales e internacionales registrados en la historia de PRODENPEX.
              </p>

              {/* 4 explicit Commercial CTAs */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <motion.button
                  whileHover={{y: -2}}
                  whileTap={{scale: 0.98}}
                  type="button"
                  onClick={() => onCommercialAction('Solicitar cotización')}
                  className="px-4 py-3 bg-[#EAC100] text-[#092808] font-bold text-xs uppercase tracking-wider hover:bg-[#f6cf1a] transition-colors inline-flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span>Solicitar cotización</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </motion.button>
                <motion.button
                  whileHover={{y: -2}}
                  whileTap={{scale: 0.98}}
                  type="button"
                  onClick={() =>
                    onCommercialAction('Consultar por ventas mayoristas', 'Té a granel / Mayorista')
                  }
                  className="px-4 py-3 bg-[#092808] text-white font-semibold text-xs uppercase tracking-wider border border-white/25 hover:border-[#EAC100] hover:text-[#EAC100] transition-colors inline-flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span>Ventas mayoristas</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </motion.button>
                <motion.button
                  whileHover={{y: -2}}
                  whileTap={{scale: 0.98}}
                  type="button"
                  onClick={() => onCommercialAction('Consultar por distribución')}
                  className="px-4 py-3 bg-[#092808] text-white font-semibold text-xs uppercase tracking-wider border border-white/25 hover:border-[#EAC100] hover:text-[#EAC100] transition-colors inline-flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span>Distribución</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </motion.button>
                <motion.button
                  whileHover={{y: -2}}
                  whileTap={{scale: 0.98}}
                  type="button"
                  onClick={() => onCommercialAction('Contacto comercial')}
                  className="px-4 py-3 bg-white/10 text-white font-semibold text-xs uppercase tracking-wider border border-white/25 hover:bg-white hover:text-[#092808] transition-colors inline-flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span>Contacto comercial</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </motion.button>
              </div>
            </SlideReveal>

            <SlideStaggerGrid className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* National Channels: Titles Only at Rest + Ver Ficha Toggle */}
              <SlideStaggerItem>
                <div className="bg-[#092808]/60 border border-white/15 p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/15">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EAC100]">
                        <Store className="w-4 h-4" aria-hidden="true" />
                        <span>Canales nacionales</span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-3">
                      {COMPANY_CONFIG.markets.nationalChannelsHistorical.map((ch) => (
                        <li key={ch.name} className="border-b border-white/10 pb-2.5 last:border-b-0 last:pb-0">
                          <p className="font-bold text-sm text-white">{ch.name}</p>
                          <AnimatePresence>
                            {showNationalFicha && (
                              <motion.p
                                initial={{opacity: 0, height: 0}}
                                animate={{opacity: 1, height: 'auto'}}
                                exit={{opacity: 0, height: 0}}
                                transition={{duration: 0.22, ease: SLIDE_EASE}}
                                className="overflow-hidden text-xs text-white/75 mt-1 leading-relaxed"
                              >
                                {ch.detail}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowNationalFicha((prev) => !prev)}
                    aria-expanded={showNationalFicha}
                    className="mt-5 pt-3 border-t border-white/15 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EAC100] hover:text-white transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{showNationalFicha ? 'Ocultar ficha' : 'Ver ficha nacional'}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        showNationalFicha ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </SlideStaggerItem>

              {/* International Markets: Titles Only at Rest + Ver Ficha Toggle */}
              <SlideStaggerItem>
                <div className="bg-[#092808]/60 border border-white/15 p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/15">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EAC100]">
                        <Globe2 className="w-4 h-4" aria-hidden="true" />
                        <span>Mercados internacionales</span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-3">
                      {COMPANY_CONFIG.markets.internationalMarketsHistorical.map((mkt) => (
                        <li key={mkt.name} className="border-b border-white/10 pb-2.5 last:border-b-0 last:pb-0">
                          <p className="font-bold text-sm text-white">{mkt.name}</p>
                          <AnimatePresence>
                            {showIntlFicha && (
                              <motion.p
                                initial={{opacity: 0, height: 0}}
                                animate={{opacity: 1, height: 'auto'}}
                                exit={{opacity: 0, height: 0}}
                                transition={{duration: 0.22, ease: SLIDE_EASE}}
                                className="overflow-hidden text-xs text-white/75 mt-1 leading-relaxed"
                              >
                                {mkt.statusNote}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </li>
                      ))}
                    </ul>

                    <AnimatePresence>
                      {showIntlFicha && (
                        <motion.p
                          initial={{opacity: 0, height: 0}}
                          animate={{opacity: 1, height: 'auto'}}
                          exit={{opacity: 0, height: 0}}
                          transition={{duration: 0.22, ease: SLIDE_EASE}}
                          className="overflow-hidden mt-4 pt-3 border-t border-white/15 text-[11px] text-[#EAC100]/90 leading-relaxed"
                        >
                          Referencias históricas sujetas a confirmación comercial directa para
                          despachos internacionales vigentes.
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowIntlFicha((prev) => !prev)}
                    aria-expanded={showIntlFicha}
                    className="mt-5 pt-3 border-t border-white/15 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EAC100] hover:text-white transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{showIntlFicha ? 'Ocultar ficha' : 'Ver ficha internacional'}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        showIntlFicha ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </SlideStaggerItem>
            </SlideStaggerGrid>
          </div>
        </div>
      </section>
    </>
  );
};
