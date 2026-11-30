import React, {useRef, useState} from 'react';
import {
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Factory,
  Globe2,
  MapPin,
  Mountain,
  Pause,
  Play,
  Store,
} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {COMPANY_CONFIG, PRODUCTION_AREAS} from '../data/companyConfig';
import {assetUrl, navigateToSeoRoute, withBasePath} from '../seo';
import {
  handleKeyActivate,
  SLIDE_EASE,
  SlideReveal,
  SlideStaggerGrid,
  SlideStaggerItem,
} from './MotionPrimitives';

export const ProductionAndOriginSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const harvestVideoRef = useRef<HTMLVideoElement | null>(null);
  const [isHarvestReady, setIsHarvestReady] = useState(false);
  const [isHarvestPlaying, setIsHarvestPlaying] = useState(!prefersReducedMotion);

  const toggleHarvestVideo = () => {
    const videoEl = harvestVideoRef.current;
    if (!videoEl) return;
    if (videoEl.paused) {
      videoEl
        .play()
        .then(() => setIsHarvestPlaying(true))
        .catch(() => {});
    } else {
      videoEl.pause();
      setIsHarvestPlaying(false);
    }
  };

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
          {/* Left 50%: Secondary Huayopata Tea Harvesting Video Cluster */}
          <SlideReveal
            direction="left"
            className="relative min-h-[300px] lg:min-h-[420px] overflow-hidden bg-[#061C05]"
          >
            <img
              src={assetUrl('/assets/aistudio/image_66493ee5.png')}
              alt="Cosecha manual de hojas de té en las plantaciones de Fábrica de Té MAR – PRODENPEX en Huayopata, Cusco"
              width={1181}
              height={1181}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-[center_28%] brightness-[0.98] contrast-[1.06] saturate-[1.08]"
              referrerPolicy="no-referrer"
            />
            <video
              ref={harvestVideoRef}
              src={assetUrl('/assets/aistudio/gemini_generated_video_4ce4c131_54f4af13.mp4')}
              poster={assetUrl('/assets/aistudio/image_66493ee5.png')}
              autoPlay={!prefersReducedMotion}
              loop
              muted
              playsInline
              preload="metadata"
              onCanPlay={() => setIsHarvestReady(true)}
              onLoadedData={() => setIsHarvestReady(true)}
              className={`absolute inset-0 w-full h-full object-cover brightness-[1.03] contrast-[1.08] saturate-[1.1] transition-opacity duration-700 ${
                isHarvestReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#061C05]/85 via-[#061C05]/30 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute bottom-6 left-7 right-7 flex items-end justify-between gap-4">
              <div>
                <p className="font-display text-xl md:text-2xl font-bold uppercase tracking-wide text-white">
                  EL TÉ ES NUESTRO OFICIO.
                </p>
                <p className="text-xs text-white/80 mt-1">
                  {COMPANY_CONFIG.location.shortAddress}
                </p>
              </div>
              <button
                type="button"
                onClick={toggleHarvestVideo}
                aria-label={isHarvestPlaying ? 'Pausar video de cosecha' : 'Reproducir video de cosecha'}
                className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-black/55 backdrop-blur-sm border border-white/25 text-[11px] font-semibold uppercase tracking-wider text-white hover:text-[#EAC100] hover:border-[#EAC100]/60 transition-colors cursor-pointer"
              >
                {isHarvestPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#EAC100]" aria-hidden="true" />
                    <span>Pausar</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#EAC100]" aria-hidden="true" />
                    <span>Reproducir</span>
                  </>
                )}
              </button>
            </div>
          </SlideReveal>

          {/* Right 50%: Click anywhere on panel to unfold history details */}
          <SlideReveal
            direction="right"
            className="p-7 sm:p-10 lg:p-12 flex flex-col justify-center"
          >
            <div
              role="button"
              tabIndex={0}
              aria-expanded={showNosotrosFicha}
              onClick={() => setShowNosotrosFicha((prev) => !prev)}
              onKeyDown={(e) => handleKeyActivate(e, () => setShowNosotrosFicha((prev) => !prev))}
              className="cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100]"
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
                        Fábrica de Té MAR – PRODENPEX está dedicada al procesamiento, fabricación y
                        envasado de té verde y té negro desde el sector Yanayaco Chico s/n, distrito
                        de Huayopata, La Convención, Cusco.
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
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-6">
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
            direction="left"
            className="flex items-center justify-between gap-4 pb-4 border-b border-[#092808]/20"
          >
            <p className="text-xs font-bold uppercase tracking-[0.16em]">
              Origen geográfico e identidad territorial
            </p>
            <Mountain className="w-6 h-6 text-[#092808]" aria-hidden="true" />
          </SlideReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6">
            <SlideReveal direction="left" className="lg:col-span-6">
              <div
                role="button"
                tabIndex={0}
                aria-expanded={showOrigenFicha}
                onClick={() => setShowOrigenFicha((prev) => !prev)}
                onKeyDown={(e) => handleKeyActivate(e, () => setShowOrigenFicha((prev) => !prev))}
                className="cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#092808]"
              >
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
                      En el distrito de Huayopata —Sector Yanayaco Chico s/n— opera Fábrica de Té
                      MAR – PRODENPEX, conectando el entorno agrícola de ceja de selva cusqueña con
                      el procesamiento industrial del té peruano.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </SlideReveal>

            <SlideStaggerGrid className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SlideStaggerItem>
                <motion.div
                  whileHover={{y: -3}}
                  role="button"
                  tabIndex={0}
                  aria-expanded={showOrigenFicha}
                  onClick={() => setShowOrigenFicha((prev) => !prev)}
                  onKeyDown={(e) => handleKeyActivate(e, () => setShowOrigenFicha((prev) => !prev))}
                  className="bg-[#092808] text-white p-5 h-full cursor-pointer"
                >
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
                  role="button"
                  tabIndex={0}
                  aria-expanded={showOrigenFicha}
                  onClick={() => setShowOrigenFicha((prev) => !prev)}
                  onKeyDown={(e) => handleKeyActivate(e, () => setShowOrigenFicha((prev) => !prev))}
                  className="bg-white/70 border border-[#092808]/15 p-5 h-full cursor-pointer"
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
                  role="button"
                  tabIndex={0}
                  aria-expanded={showOrigenFicha}
                  onClick={() => setShowOrigenFicha((prev) => !prev)}
                  onKeyDown={(e) => handleKeyActivate(e, () => setShowOrigenFicha((prev) => !prev))}
                  className="bg-white/70 border border-[#092808]/15 p-5 h-full cursor-pointer"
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
                  role="button"
                  tabIndex={0}
                  aria-expanded={showOrigenFicha}
                  onClick={() => setShowOrigenFicha((prev) => !prev)}
                  onKeyDown={(e) => handleKeyActivate(e, () => setShowOrigenFicha((prev) => !prev))}
                  className="bg-white/70 border border-[#092808]/15 p-5 h-full cursor-pointer"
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

          {/* Registro fotográfico real en Huayopata — encuadre vertical 4:5 a escala nativa sin recortes */}
          <SlideStaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-3 pb-6">
            <SlideStaggerItem>
              <figure className="bg-[#092808] border border-[#092808]/25 overflow-hidden flex flex-col h-full">
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#061C05]">
                  <img
                    src={assetUrl('/assets/aistudio/image_9e4ccd04.png')}
                    alt="Plantación real de té Camellia sinensis bajo sombra arbórea en la ceja de selva de Huayopata, Cusco"
                    width={379}
                    height={809}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <figcaption className="px-3.5 py-2.5 text-white">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#EAC100]">
                    Cultivo en ceja de selva
                  </p>
                  <p className="text-xs font-medium text-white/85 mt-0.5 leading-snug">
                    Plantación bajo sombra natural
                  </p>
                </figcaption>
              </figure>
            </SlideStaggerItem>

            <SlideStaggerItem>
              <figure className="bg-[#092808] border border-[#092808]/25 overflow-hidden flex flex-col h-full">
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#061C05]">
                  <img
                    src={assetUrl('/assets/aistudio/image_ea75e9c7.png')}
                    alt="Recolectora de Huayopata seleccionando brotes tiernos de té bajo copa de árboles"
                    width={387}
                    height={516}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <figcaption className="px-3.5 py-2.5 text-white">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#EAC100]">
                    Recolección selectiva
                  </p>
                  <p className="text-xs font-medium text-white/85 mt-0.5 leading-snug">
                    Selección manual de brotes
                  </p>
                </figcaption>
              </figure>
            </SlideStaggerItem>

            <SlideStaggerItem>
              <figure className="bg-[#092808] border border-[#092808]/25 overflow-hidden flex flex-col h-full">
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#061C05]">
                  <img
                    src={assetUrl('/assets/aistudio/image_66493ee5.png')}
                    alt="Productores cosechando hojas frescas de té verde con lliclla tradicional en Huayopata"
                    width={1181}
                    height={1181}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-[center_28%]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <figcaption className="px-3.5 py-2.5 text-white">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#EAC100]">
                    Cosecha en campo
                  </p>
                  <p className="text-xs font-medium text-white/85 mt-0.5 leading-snug">
                    Trabajo agrícola en Huayopata
                  </p>
                </figcaption>
              </figure>
            </SlideStaggerItem>

            <SlideStaggerItem>
              <figure className="bg-[#092808] border border-[#092808]/25 overflow-hidden flex flex-col h-full">
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#061C05]">
                  <img
                    src={assetUrl('/assets/aistudio/image_f5665fb2.png')}
                    alt="Productor peruano sosteniendo hojas frescas de té: Perú también produce té, historia de más de un siglo"
                    width={399}
                    height={501}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain bg-[#11240E]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <figcaption className="px-3.5 py-2.5 text-white">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#EAC100]">
                    Identidad peruana
                  </p>
                  <p className="text-xs font-medium text-white/85 mt-0.5 leading-snug">
                    Historia tealera centenaria
                  </p>
                </figcaption>
              </figure>
            </SlideStaggerItem>
          </SlideStaggerGrid>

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
            direction="left"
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
                    onClick={() => {
                      if (isSelected) {
                        setShowStageFicha((prev) => !prev);
                      } else {
                        setSelectedAreaId(area.id);
                        setShowStageFicha(true);
                      }
                    }}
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

            {/* Right 6 cols: Click stage photo/card to toggle details */}
            <SlideReveal
              direction="right"
              className="lg:col-span-6 flex flex-col justify-between bg-[#FAF7EB] border border-[#0B2909]/12 overflow-hidden shadow-sm"
            >
              <div
                role="button"
                tabIndex={0}
                aria-expanded={showStageFicha}
                onClick={() => setShowStageFicha((prev) => !prev)}
                onKeyDown={(e) => handleKeyActivate(e, () => setShowStageFicha((prev) => !prev))}
                className="relative flex-1 min-h-[300px] overflow-hidden bg-[#092808] cursor-pointer"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeArea.id}
                    initial={{opacity: 0, x: 28, scale: 1.03}}
                    animate={{opacity: 1, x: 0, scale: 1}}
                    exit={{opacity: 0, x: -28, scale: 0.99}}
                    transition={{duration: 0.36, ease: SLIDE_EASE}}
                    className="absolute inset-0 bg-[#061C05]"
                  >
                    {activeArea.isPortrait ? (
                      <>
                        <img
                          src={assetUrl(activeArea.image)}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-35 saturate-125 pointer-events-none"
                          referrerPolicy="no-referrer"
                        />
                        <img
                          src={assetUrl(activeArea.image)}
                          alt={activeArea.photoSlotLabel}
                          width={387}
                          height={516}
                          loading="lazy"
                          decoding="async"
                          className={`relative z-10 h-full w-auto max-w-full mx-auto object-contain py-3 ${
                            activeArea.objectPositionClass || 'object-top'
                          }`}
                          referrerPolicy="no-referrer"
                        />
                      </>
                    ) : (
                      <img
                        src={assetUrl(activeArea.image)}
                        alt={activeArea.photoSlotLabel}
                        width={1200}
                        height={896}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full object-cover ${
                          activeArea.objectPositionClass || 'object-center'
                        }`}
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div
                      className="absolute inset-0 z-10 bg-gradient-to-t from-[#061C05]/90 via-[#061C05]/25 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <motion.div
                      initial={{opacity: 0, y: 14}}
                      animate={{opacity: 1, y: 0}}
                      transition={{duration: 0.3, delay: 0.08, ease: SLIDE_EASE}}
                      className="absolute bottom-6 left-6 right-6 z-20 text-white"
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
                <div className="px-5 py-3 flex items-center justify-between gap-4">
                  <span className="text-xs font-bold tabular-nums text-[#092808]/75">
                    {activeArea.number} / 0{PRODUCTION_AREAS.length} · {activeArea.title}
                  </span>

                  <div className="flex items-center gap-2 shrink-0">
                    <motion.button
                      whileTap={{scale: 0.94}}
                      type="button"
                      onClick={() => handleStepStage(-1)}
                      aria-label="Etapa anterior de producción"
                      className="w-8 h-8 border border-[#0B2909]/20 flex items-center justify-center text-[#092808] hover:bg-[#092808] hover:text-[#EAC100] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </motion.button>
                    <motion.button
                      whileTap={{scale: 0.94}}
                      type="button"
                      onClick={() => handleStepStage(1)}
                      aria-label="Siguiente etapa de producción"
                      className="w-8 h-8 bg-[#092808] text-[#EAC100] flex items-center justify-center hover:bg-[#1E5D0C] hover:text-white transition-colors cursor-pointer"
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

              <div className="mt-6 flex flex-wrap items-center gap-6">
                <motion.a
                  whileHover={{x: 2}}
                  href={withBasePath('/contacto')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSeoRoute('/contacto', 'contacto');
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#EAC100] border-b border-[#EAC100]/60 pb-1.5 hover:text-white hover:border-white transition-colors cursor-pointer"
                >
                  <span>Ir a contacto comercial</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </motion.a>
              </div>
            </SlideReveal>

            <SlideStaggerGrid className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* National Channels: Click box directly to reveal channel details */}
              <SlideStaggerItem>
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={showNationalFicha}
                  onClick={() => setShowNationalFicha((prev) => !prev)}
                  onKeyDown={(e) => handleKeyActivate(e, () => setShowNationalFicha((prev) => !prev))}
                  className="bg-[#092808]/60 border border-white/15 hover:border-[#EAC100]/50 p-6 h-full flex flex-col justify-between cursor-pointer transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/15">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EAC100]">
                        <Store className="w-4 h-4" aria-hidden="true" />
                        <span>Canales nacionales</span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-3">
                      {COMPANY_CONFIG.markets.nationalChannelsHistorical.map((ch) => (
                        <li
                          key={ch.name}
                          className="border-b border-white/10 pb-2.5 last:border-b-0 last:pb-0"
                        >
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
                </div>
              </SlideStaggerItem>

              {/* International Markets: Click box directly to reveal market notes */}
              <SlideStaggerItem>
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={showIntlFicha}
                  onClick={() => setShowIntlFicha((prev) => !prev)}
                  onKeyDown={(e) => handleKeyActivate(e, () => setShowIntlFicha((prev) => !prev))}
                  className="bg-[#092808]/60 border border-white/15 hover:border-[#EAC100]/50 p-6 h-full flex flex-col justify-between cursor-pointer transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/15">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EAC100]">
                        <Globe2 className="w-4 h-4" aria-hidden="true" />
                        <span>Mercados internacionales</span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-3">
                      {COMPANY_CONFIG.markets.internationalMarketsHistorical.map((mkt) => (
                        <li
                          key={mkt.name}
                          className="border-b border-white/10 pb-2.5 last:border-b-0 last:pb-0"
                        >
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
                </div>
              </SlideStaggerItem>
            </SlideStaggerGrid>
          </div>
        </div>
      </section>
    </>
  );
};
