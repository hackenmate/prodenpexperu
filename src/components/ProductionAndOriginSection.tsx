import React, {useEffect, useRef, useState} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  Globe2,
  MapPin,
  Pause,
  Play,
} from 'lucide-react';
import {AnimatePresence, motion, useInView, useReducedMotion} from 'motion/react';
import {COMPANY_CONFIG, PRODUCTION_AREAS} from '../data/companyConfig';
import {assetUrl, navigateToSeoRoute, withBasePath} from '../seo';
import {TeaLineId} from '../types';
import {
  AnimatedCounter,
  SLIDE_EASE,
  SlideReveal,
  SlideStaggerGrid,
  SlideStaggerItem,
} from './MotionPrimitives';
import {TeaButton, TeaInfusionLayer, type TeaInfusionTone, useTeaInfusion} from './TeaButton';
import {
  AndeanTeaTerraceIcon,
  TeaFactoryIcon,
  TeaSackIcon,
  TeaSteamOverlay,
  UnfoldingLeafGlyph,
} from './TeaIcons';
import {ImageLightbox} from './ImageLightbox';

const HUAYOPATA_GALLERY = [
  {
    src: '/assets/aistudio/image_70f1ac3f.png',
    alt: 'Terrazas y plantaciones de té rodeadas de muros de piedra y árboles en Huayopata, Cusco',
    ariaLabel: 'Ampliar fotografía de plantaciones de té en Huayopata',
    positionClass: 'object-center',
    width: 1541,
    height: 1020,
    captionTitle: 'Cultivo en ceja de selva',
    captionSub: 'Lotes en ladera a 1,853 m s. n. m.',
  },
  {
    src: '/assets/aistudio/image_ef6a4bcc.png',
    alt: 'Cultivo de té bajo sombra natural frente a las montañas de Huayopata, La Convención, Cusco',
    ariaLabel: 'Ampliar fotografía de cultivo de té bajo sombra en Huayopata',
    positionClass: 'object-[center_58%]',
    width: 768,
    height: 1024,
  },
  {
    src: '/assets/aistudio/image_47cf9e9b.png',
    alt: 'Vista panorámica del valle de Huayopata en ceja de selva, La Convención, Cusco',
    ariaLabel: 'Ampliar vista panorámica del valle de Huayopata',
    positionClass: 'object-center',
    width: 1448,
    height: 1086,
  },
];

const STAGE_MODE_STYLES: Record<
  TeaLineId,
  {
    tone: TeaInfusionTone;
    tabBg: string;
    tabText: string;
    captionClass: string;
    borderClass: string;
    topStripClass: string;
    steamColorClass: string;
  }
> = {
  'te-verde': {
    tone: 'green',
    tabBg: '#174B14',
    tabText: '#EAC100',
    captionClass: 'text-[#246E12]',
    borderClass: 'border-[#246E12]/35',
    topStripClass: 'border-t-2 border-t-[#246E12]',
    steamColorClass: 'text-[#246E12]',
  },
  'te-negro': {
    tone: 'amber',
    tabBg: '#4A290D',
    tabText: '#EAC100',
    captionClass: 'text-[#4A290D]',
    borderClass: 'border-[#593514]/35',
    topStripClass: 'border-t-2 border-t-[#593514]',
    steamColorClass: 'text-[#593514]',
  },
  'te-rojo': {
    tone: 'crimson',
    tabBg: '#7A1C1C',
    tabText: '#FAF7EB',
    captionClass: 'text-[#7A1C1C]',
    borderClass: 'border-[#8C2318]/35',
    topStripClass: 'border-t-2 border-t-[#8C2318]',
    steamColorClass: 'text-[#8C2318]',
  },
};

const ContinentSilhouetteIcon: React.FC<{name: string; className?: string}> = ({
  name,
  className = 'w-6 h-6',
}) => {
  if (name === 'Europa') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d="M9.6 4.2c1.1-.7 2.8-.9 3.9-.3.9.5 1.3 1.4.8 2.2-.3.5-.9.7-1.2 1.2-.2.5.4 1.1 1.1 1.1.9 0 1.7-.7 2.7-.6 1.2.1 2.2.8 2.9 1.7.4.5.3 1.3-.3 1.7-.9.6-2.1.4-2.9 1.1-.6.5-.5 1.4-1.2 1.8-.9.5-2.1.1-2.8.8-.5.5-.3 1.4-.9 1.8-.8.6-2 .2-2.8.7-.6.4-.8 1.2-1.5 1.5-.8.3-1.8 0-2.4-.7-.5-.6-.4-1.5.1-2.1.5-.6 1.4-.9 1.7-1.6.3-.8-.4-1.7-.2-2.5.2-.7 1-1.1 1.3-1.8.4-.9-.1-2 .4-2.9.3-.6.8-1.1 1.3-1.6zM6.1 8.5c-.7.1-1.2.7-1.1 1.4.1.6.7 1.1 1.3 1 .6-.1 1-.7.9-1.3-.1-.6-.5-1.1-1.1-1.1z" />
      </svg>
    );
  }
  if (name === 'Estados Unidos') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d="M3.2 8.2c.4-.9 1.6-1.2 2.6-1.1 3.1.2 6.2.1 9.3-.1 1.6-.1 3.3-.6 4.7-.1.7.2 1.3.9 1.1 1.6-.2.7-.9 1.1-1.3 1.8-.4.8-.1 1.8-.6 2.5-.5.8-1.5 1.1-2 1.9-.4.7-.2 1.6-.6 2.2-.5.6-1.4.4-1.9-.2-.6-.7-.8-1.8-1.7-2.1-.9-.3-1.8.5-2.8.6-1.1.1-2-.7-2.7-1.5-.6-.7-1.3-1.3-2.2-1.4-1-.1-2 .2-2.7-.5-.6-.6-.6-1.6-.4-2.4.3-.9.9-1.5 1.8-1.2z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M9.7 3.2c1.2-.2 2.5.4 3.4 1.3.8.8 1.5 1.8 2.6 2.2 1.1.4 2.5.7 2.9 1.8.5 1.2-.4 2.5-1.1 3.5-.8 1.1-1.7 2-2.3 3.2-.6 1.2-.8 2.6-1.5 3.8-.5.8-1.3 1.7-2.2 1.6-.9-.1-1.4-1.2-1.6-2.1-.3-1.3-.3-2.7-.8-4-.5-1.2-1.4-2.1-1.9-3.3-.5-1.2-.6-2.6-.1-3.8.4-1.1.9-2.1 1.7-3 .3-.4.5-1 .9-1.2z" />
    </svg>
  );
};

export const ProductionAndOriginSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const harvestVideoRef = useRef<HTMLVideoElement | null>(null);
  const harvestContainerRef = useRef<HTMLDivElement | null>(null);
  const isHarvestInView = useInView(harvestContainerRef, {amount: 0.2});
  const [isHarvestReady, setIsHarvestReady] = useState(false);
  const [isHarvestPlaying, setIsHarvestPlaying] = useState(false);
  const [harvestUserPaused, setHarvestUserPaused] = useState(false);

  const [stageCupSteaming, setStageCupSteaming] = useState(false);
  const stageSteamTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (stageSteamTimerRef.current !== null) {
        window.clearTimeout(stageSteamTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const videoEl = harvestVideoRef.current;
    if (!videoEl || prefersReducedMotion) return;

    if (isHarvestInView && !harvestUserPaused) {
      videoEl
        .play()
        .then(() => setIsHarvestPlaying(true))
        .catch(() => {});
    } else if (!isHarvestInView && !videoEl.paused) {
      videoEl.pause();
      setIsHarvestPlaying(false);
    }
  }, [isHarvestInView, harvestUserPaused, prefersReducedMotion]);

  const toggleHarvestVideo = () => {
    const videoEl = harvestVideoRef.current;
    if (!videoEl) return;
    if (videoEl.paused) {
      setHarvestUserPaused(false);
      videoEl
        .play()
        .then(() => setIsHarvestPlaying(true))
        .catch(() => {});
    } else {
      setHarvestUserPaused(true);
      videoEl.pause();
      setIsHarvestPlaying(false);
    }
  };

  const stageVideoRef = useRef<HTMLVideoElement | null>(null);
  const [isStageVideoPlaying, setIsStageVideoPlaying] = useState(!prefersReducedMotion);
  const secondaryVideoRef = useRef<HTMLVideoElement | null>(null);
  const [isSecondaryVideoPlaying, setIsSecondaryVideoPlaying] = useState(!prefersReducedMotion);
  const marketsVideoRef = useRef<HTMLVideoElement | null>(null);
  const marketsVideoContainerRef = useRef<HTMLDivElement | null>(null);
  const isMarketsVideoInView = useInView(marketsVideoContainerRef, {amount: 0.2});
  const [isMarketsVideoPlaying, setIsMarketsVideoPlaying] = useState(false);
  const [marketsVideoUserPaused, setMarketsVideoUserPaused] = useState(false);

  useEffect(() => {
    const videoEl = marketsVideoRef.current;
    if (!videoEl || prefersReducedMotion) return;

    if (isMarketsVideoInView && !marketsVideoUserPaused) {
      videoEl
        .play()
        .then(() => setIsMarketsVideoPlaying(true))
        .catch(() => {});
    } else if (!isMarketsVideoInView && !videoEl.paused) {
      videoEl.pause();
      setIsMarketsVideoPlaying(false);
    }
  }, [isMarketsVideoInView, marketsVideoUserPaused, prefersReducedMotion]);

  const toggleMarketsVideo = () => {
    const videoEl = marketsVideoRef.current;
    if (!videoEl) return;
    if (videoEl.paused) {
      setMarketsVideoUserPaused(false);
      videoEl
        .play()
        .then(() => setIsMarketsVideoPlaying(true))
        .catch(() => setIsMarketsVideoPlaying(false));
    } else {
      setMarketsVideoUserPaused(true);
      videoEl.pause();
      setIsMarketsVideoPlaying(false);
    }
  };

  const toggleStageVideo = () => {
    const videoEl = stageVideoRef.current;
    if (!videoEl) return;
    if (videoEl.paused) {
      videoEl
        .play()
        .then(() => setIsStageVideoPlaying(true))
        .catch(() => setIsStageVideoPlaying(false));
    } else {
      videoEl.pause();
      setIsStageVideoPlaying(false);
    }
  };

  const toggleSecondaryVideo = () => {
    const videoEl = secondaryVideoRef.current;
    if (!videoEl) return;
    if (videoEl.paused) {
      videoEl
        .play()
        .then(() => setIsSecondaryVideoPlaying(true))
        .catch(() => setIsSecondaryVideoPlaying(false));
    } else {
      videoEl.pause();
      setIsSecondaryVideoPlaying(false);
    }
  };

  const [selectedAreaId, setSelectedAreaId] = useState<string>(PRODUCTION_AREAS[0].id);
  const [selectedTeaMode, setSelectedTeaMode] = useState<TeaLineId>('te-verde');
  const [showNosotrosFicha, setShowNosotrosFicha] = useState(false);
  const [zoomedOriginImage, setZoomedOriginImage] = useState<{
    src: string;
    alt: string;
    ariaLabel: string;
  } | null>(null);

  const stageModeInfusion = useTeaInfusion();

  useEffect(() => {
    setIsStageVideoPlaying(!prefersReducedMotion);
    setIsSecondaryVideoPlaying(!prefersReducedMotion);
  }, [selectedAreaId, prefersReducedMotion]);

  const activeIndex = Math.max(
    0,
    PRODUCTION_AREAS.findIndex((area) => area.id === selectedAreaId)
  );
  const activeArea = PRODUCTION_AREAS[activeIndex] || PRODUCTION_AREAS[0];

  const handleStepStage = (delta: number) => {
    const nextIdx = (activeIndex + delta + PRODUCTION_AREAS.length) % PRODUCTION_AREAS.length;
    setSelectedAreaId(PRODUCTION_AREAS[nextIdx].id);
  };

  const handleStageKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      handleStepStage(1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      handleStepStage(-1);
    }
  };

  const triggerStageCupSteam = (durationMs?: number) => {
    if (stageSteamTimerRef.current !== null) {
      window.clearTimeout(stageSteamTimerRef.current);
      stageSteamTimerRef.current = null;
    }
    setStageCupSteaming(true);
    if (durationMs) {
      stageSteamTimerRef.current = window.setTimeout(() => setStageCupSteaming(false), durationMs);
    }
  };

  return (
    <>
      {/* 1. NOSOTROS — FULL-WIDTH BOTANICAL GREEN (#174B14) */}
      <section
        id="nosotros"
        data-scroll-section="nosotros"
        aria-labelledby="nosotros-heading"
        className="bg-[#174B14] text-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 lg:gap-12">
          {/* Left 6 Cols: Video stage with overlaid text and scrim */}
          <div
            ref={harvestContainerRef}
            className="lg:col-span-6 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[520px] rounded-xl overflow-hidden bg-[#10360E] border border-white/20"
          >
            <img
              src={assetUrl('/assets/aistudio/image_8c7424f7.png')}
              alt="Cosecha manual de hojas de té en las plantaciones de la Fábrica de Té MAR – PRODENPEX s.a.c. en Huayopata, Cusco"
              width={1254}
              height={1254}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-[center_25%] brightness-[0.98] contrast-[1.06] saturate-[1.08]"
              referrerPolicy="no-referrer"
            />
            <video
              ref={harvestVideoRef}
              src={assetUrl('/assets/aistudio/gemini_generated_video_4ce4c131_54f4af13.mp4')}
              poster={assetUrl('/assets/aistudio/image_8c7424f7.png')}
              loop
              muted
              playsInline
              preload="none"
              onCanPlay={() => setIsHarvestReady(true)}
              onLoadedData={() => setIsHarvestReady(true)}
              onPlay={() => setIsHarvestPlaying(true)}
              onPause={() => setIsHarvestPlaying(false)}
              className={`absolute inset-0 w-full h-full object-cover brightness-[1.03] contrast-[1.08] saturate-[1.1] transition-opacity duration-500 ${
                isHarvestReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#10360E]/95 via-[#10360E]/55 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-end justify-between gap-3 sm:gap-4">
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                  EL TÉ ES NUESTRO OFICIO.
                </p>
                <p className="text-xs sm:text-sm text-white/90 mt-1">
                  {COMPANY_CONFIG.location.shortAddress}
                </p>
              </div>
              <button
                type="button"
                onClick={toggleHarvestVideo}
                aria-label={isHarvestPlaying ? 'Pausar video de cosecha' : 'Reproducir video de cosecha'}
                className="relative shrink-0 inline-flex items-center justify-center gap-1.5 h-8 px-2.5 rounded-full bg-[#10360E]/20 hover:bg-[#10360E]/65 border border-white/25 text-[11px] font-semibold uppercase tracking-wider text-white/85 hover:text-[#EAC100] hover:border-[#EAC100]/80 active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] transition-[transform,background-color,color,border-color] whitespace-nowrap cursor-pointer after:content-[''] after:absolute after:-inset-y-1.5 after:-inset-x-1"
              >
                {isHarvestPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#EAC100] shrink-0" aria-hidden="true" />
                    <span>Pausar video</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#EAC100] shrink-0" aria-hidden="true" />
                    <span>Reproducir video</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right 6 Cols: Open Typographic Narrative & Figures (zero boxed KPI cards) */}
          <SlideReveal
            direction="right"
            className="lg:col-span-6 flex flex-col justify-between gap-6 py-1 lg:py-2"
          >
            <div>
              <h2
                id="nosotros-heading"
                className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight leading-[0.94] text-balance"
              >
                TRADICIÓN FAMILIAR EN{' '}
                <span className="text-[#EAC100]">HUAYOPATA.</span>
              </h2>

              <p className="mt-4 text-base text-white/95 max-w-xl leading-relaxed">
                <strong>{COMPANY_CONFIG.legalName}</strong> produce la línea mayorista <strong>Té MAR</strong> en nuestra{' '}
                <strong>Fábrica de Té MAR</strong>, combinando plantaciones propias tipo jardín y procesamiento directo en La Convención, Cusco.
              </p>

              <div className="mt-7 pt-6 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-6 items-stretch">
                <div className="flex flex-col justify-start">
                  <AnimatedCounter
                    value={COMPANY_CONFIG.history.experienceYears}
                    className="font-display text-4xl md:text-[2.75rem] font-extrabold text-[#EAC100] leading-none block tabular-nums"
                  />
                  <p className="text-sm font-medium text-white/90 mt-2">
                    Años de trayectoria familiar
                  </p>
                </div>

                <div className="border-t sm:border-t-0 sm:border-l border-white/20 pt-4 sm:pt-0 sm:pl-6 flex flex-col justify-start">
                  <AnimatedCounter
                    value={3}
                    className="font-display text-4xl md:text-[2.75rem] font-extrabold text-[#EAC100] leading-none block tabular-nums"
                  />
                  <p className="text-sm font-medium text-white/90 mt-2">
                    Líneas: verde, negro y rojo
                  </p>
                </div>

                <div className="border-t sm:border-t-0 sm:border-l border-white/20 pt-4 sm:pt-0 sm:pl-6 flex flex-col justify-start">
                  <AnimatedCounter
                    value={100}
                    suffix="%"
                    className="font-display text-4xl md:text-[2.75rem] font-extrabold text-[#EAC100] leading-none block tabular-nums"
                  />
                  <p className="text-sm font-medium text-white/90 mt-2">
                    Puro y natural
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <TeaButton
                  variant={showNosotrosFicha ? 'primary' : 'secondary'}
                  surface="dark"
                  aria-expanded={showNosotrosFicha}
                  aria-label={
                    showNosotrosFicha
                      ? 'Ocultar reseña histórica de Té MAR'
                      : 'Leer reseña histórica de Té MAR'
                  }
                  onClick={() => setShowNosotrosFicha((prev) => !prev)}
                >
                  <span>Reseña</span>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      showNosotrosFicha ? 'rotate-90' : ''
                    }`}
                    aria-hidden="true"
                  />
                </TeaButton>

                <TeaButton
                  href={withBasePath('/origen-huayopata')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSeoRoute('/origen-huayopata', 'origen-huayopata');
                  }}
                  variant="text"
                  surface="dark"
                >
                  Explorar origen en Huayopata
                </TeaButton>
              </div>

              <AnimatePresence>
                {showNosotrosFicha && (
                  <motion.div
                    initial={prefersReducedMotion ? false : {opacity: 0, scaleY: 0.94}}
                    animate={{opacity: 1, scaleY: 1}}
                    exit={prefersReducedMotion ? undefined : {opacity: 0, scaleY: 0.94}}
                    style={{transformOrigin: 'top'}}
                    transition={{duration: 0.24, ease: SLIDE_EASE}}
                  >
                    <div className="p-5 sm:p-6 rounded-xl bg-[#10360E] border border-[#EAC100]/40 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EAC100]">
                        <UnfoldingLeafGlyph open={showNosotrosFicha} className="w-5 h-5 shrink-0" />
                        <span>Reseña Histórica desde 1910</span>
                      </div>
                      <p className="text-sm sm:text-[15px] text-white/95 leading-relaxed">
                        {COMPANY_CONFIG.history.resena}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </SlideReveal>
        </div>
      </section>

      {/* 2. ORIGEN HUAYOPATA — CREAM (#FAF7EB), ASYMMETRIC BENTO + OVERLAID PHOTO */}
      <section
        id="origen-huayopata"
        data-scroll-section="origen-huayopata"
        aria-labelledby="origen-heading"
        className="bg-[#FAF7EB] text-[#174B14] py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto">
          <SlideReveal
            direction="left"
            className="flex items-center justify-between gap-4 pb-4 border-b border-[#174B14]/20"
          >
            <p className="text-sm font-bold text-[#246E12]">
              Origen geográfico e identidad territorial en La Convención, Cusco
            </p>
            <AndeanTeaTerraceIcon className="w-7 h-7 text-[#174B14] shrink-0" />
          </SlideReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start py-8 sm:py-10">
            <SlideReveal direction="left" className="lg:col-span-5 flex flex-col justify-center space-y-4">
              <h2
                id="origen-heading"
                className="font-display font-extrabold uppercase leading-[0.88] tracking-tight text-[#174B14] text-5xl sm:text-6xl md:text-7xl text-balance"
              >
                HUAYOPATA, <span className="text-[#246E12]">CUSCO.</span>
              </h2>
              <p className="text-base text-[#174B14]/90 max-w-lg leading-relaxed">
                En nuestra <strong>Fábrica de Té MAR – PRODENPEX s.a.c.</strong> conectamos plantaciones tipo jardín en ceja de selva con el procesamiento industrial del té peruano.
              </p>
            </SlideReveal>

            {/* Asymmetric Bento: 1 Wide Dark Anchor + 3 Hairline Editorial Cells */}
            <SlideStaggerGrid className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
              <SlideStaggerItem className="flex sm:col-span-3">
                <div className="w-full bg-[#174B14] text-white rounded-2xl border border-[#EAC100]/45 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#EAC100]">
                      Ubicación de planta
                    </p>
                    <p className="font-display text-2xl sm:text-3xl font-extrabold uppercase mt-1 leading-tight">
                      Yanayaco Chico s/n
                    </p>
                  </div>
                  <p className="text-sm sm:text-base text-white/90 sm:max-w-xs leading-relaxed">
                    Distrito de Huayopata, provincia de La Convención, Cusco.
                  </p>
                </div>
              </SlideStaggerItem>

              <SlideStaggerItem className="flex">
                <div className="w-full bg-white rounded-xl border border-[#174B14]/18 p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                      Plantaciones propias
                    </p>
                    <p className="font-display text-2xl font-extrabold uppercase text-[#174B14] mt-1.5 leading-tight">
                      Cultivo tipo jardín
                    </p>
                  </div>
                  <p className="text-sm text-[#174B14]/85 mt-3 leading-relaxed">
                    Lotes agrícolas bajo sombra natural adaptados al clima de ceja de selva.
                  </p>
                </div>
              </SlideStaggerItem>

              <SlideStaggerItem className="flex">
                <div className="w-full bg-white rounded-lg border border-[#174B14]/18 p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                      Identidad territorial
                    </p>
                    <p className="font-display text-2xl font-extrabold uppercase text-[#174B14] mt-1.5 leading-tight">
                      Valle La Convención
                    </p>
                  </div>
                  <p className="text-sm text-[#174B14]/85 mt-3 leading-relaxed">
                    Zona tealera emblemática del sur del Perú para té verde, té negro y té rojo.
                  </p>
                </div>
              </SlideStaggerItem>

              <SlideStaggerItem className="flex">
                <div className="w-full bg-white rounded-xl border border-[#174B14]/18 p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                      Altitud agrícola
                    </p>
                    <p className="font-display text-2xl font-extrabold uppercase text-[#174B14] mt-1.5 leading-tight tabular-nums">
                      <AnimatedCounter value={COMPANY_CONFIG.location.altitudeMsnm} /> m s. n. m.
                    </p>
                  </div>
                  <p className="text-sm text-[#174B14]/85 mt-3 leading-relaxed">
                    Piso ecológico de Huayopata favorable para brotes tiernos de Camellia sinensis Kuntze.
                  </p>
                </div>
              </SlideStaggerItem>
            </SlideStaggerGrid>
          </div>

          {/* Asymmetric Gallery: 1 Featured Panorama with Text Scrim + 2 Companion Frames */}
          <SlideStaggerGrid className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 pb-8 items-stretch">
            {HUAYOPATA_GALLERY.map((photo, idx) => {
              const isFeatured = idx === 0;
              return (
                <SlideStaggerItem
                  key={photo.src}
                  className={isFeatured ? 'md:col-span-6 flex' : 'md:col-span-3 flex'}
                >
                  <button
                    type="button"
                    onClick={() => setZoomedOriginImage(photo)}
                    aria-label={photo.ariaLabel}
                    className={`group relative block w-full overflow-hidden bg-[#10360E] border border-[#174B14]/20 transition-[transform,border-color] duration-200 hover:border-[#246E12] active:scale-[0.985] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B14] ${
                      isFeatured
                        ? 'aspect-[4/3] md:aspect-auto md:min-h-[300px] rounded-2xl'
                        : idx === 1
                          ? 'aspect-[4/3] md:aspect-auto rounded-xl'
                          : 'aspect-[4/3] md:aspect-auto rounded-lg'
                    }`}
                  >
                    <img
                      src={assetUrl(photo.src)}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${photo.positionClass} transition-transform duration-300 group-hover:scale-[1.03]`}
                    />
                    {isFeatured && photo.captionTitle && (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                        />
                        <div className="absolute bottom-4 left-4 right-4 text-left">
                          <p className="font-display text-2xl font-extrabold uppercase text-white leading-none">
                            {photo.captionTitle}
                          </p>
                          <p className="text-xs sm:text-sm text-white/95 mt-1">{photo.captionSub}</p>
                        </div>
                      </>
                    )}
                  </button>
                </SlideStaggerItem>
              );
            })}
          </SlideStaggerGrid>

          <div className="pt-6 border-t border-[#174B14]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-sm font-bold text-[#174B14]">
              Productores de té en Cusco — Té MAR de Huayopata
            </span>
            <TeaButton
              href={withBasePath('/ubicacion-huayopata')}
              onClick={(e) => {
                e.preventDefault();
                navigateToSeoRoute('/ubicacion-huayopata', 'mapa-huayopata');
              }}
              variant="secondary"
              surface="light"
            >
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ver planta en el mapa</span>
            </TeaButton>
          </div>
        </div>
      </section>

      {/* 3. PRODUCCIÓN E INDUSTRIA — SEQUENTIAL STEPS 01–06 KEPT HERE ONLY */}
      <section
        id="produccion"
        data-scroll-section="produccion"
        aria-labelledby="produccion-heading"
        className="bg-[#174B14] text-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto">
          <SlideReveal
            direction="left"
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 sm:mb-10"
          >
            <h2
              id="produccion-heading"
              className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-[0.95] text-balance"
            >
              PRODUCCIÓN E <span className="text-[#EAC100]">INDUSTRIA.</span>
            </h2>

            <p className="max-w-md text-base text-white/95 font-normal leading-relaxed">
              <strong className="text-[#EAC100] font-bold">
                <AnimatedCounter value={PRODUCTION_AREAS.length} /> etapas productivas
              </strong>{' '}
              en secuencia continua desde la selección manual en jardín hasta el despacho mayorista en sacos a granel.
            </p>
          </SlideReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            <div
              className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col lg:justify-between gap-2.5 lg:gap-3 lg:h-full"
              role="listbox"
              aria-label="Etapas de producción industrial"
              onKeyDown={handleStageKeyDown}
            >
              {PRODUCTION_AREAS.map((area) => {
                const isSelected = area.id === activeArea.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedAreaId(area.id)}
                    className={`relative w-full lg:flex-1 text-left min-h-[56px] px-3.5 py-3 lg:px-5 lg:py-3.5 rounded-xl border transition-[transform,background-color,color,border-color] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-[#FAF7EB] text-[#174B14] border-[#EAC100]'
                        : 'bg-[#10360E] text-white border-white/20 hover:border-[#EAC100]/75'
                    }`}
                  >
                    <div className="flex items-center gap-3 lg:gap-4 min-w-0">
                      <span
                        className={`font-display text-xl lg:text-2xl font-extrabold tabular-nums leading-none shrink-0 ${
                          isSelected ? 'text-[#246E12]' : 'text-[#EAC100]'
                        }`}
                      >
                        {area.number}
                      </span>
                      <span className="min-w-0 block">
                        <span className="block font-bold text-xs sm:text-sm lg:text-base leading-tight lg:leading-snug line-clamp-2">
                          {area.title}
                        </span>
                        <span
                          className={`hidden lg:block text-xs mt-0.5 truncate ${
                            isSelected ? 'text-[#174B14]/85' : 'text-white/85'
                          }`}
                        >
                          {area.photoSlotLabel}
                        </span>
                      </span>
                    </div>
                    <ChevronRight
                      className={`hidden sm:block w-4 h-4 lg:w-5 lg:h-5 shrink-0 transition-transform duration-150 ${
                        isSelected ? 'text-[#174B14] translate-x-0.5' : 'text-white/80'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <SlideReveal
              direction="right"
              className="lg:col-span-8 bg-[#FAF7EB] text-[#174B14] rounded-2xl border border-white/25 overflow-hidden flex flex-col lg:min-h-[640px]"
            >
              <AnimatePresence mode="wait">
                {(() => {
                  const isSplitVertical = Boolean(
                    activeArea.isPortraitVideo ||
                      activeArea.isPortraitImage ||
                      activeArea.id === 'origen-cultivo'
                  );

                  return (
                    <motion.div
                      key={activeArea.id}
                      initial={prefersReducedMotion ? false : {opacity: 0}}
                      animate={{opacity: 1}}
                      exit={prefersReducedMotion ? undefined : {opacity: 0}}
                      transition={{duration: 0.2, ease: SLIDE_EASE}}
                      className={
                        isSplitVertical
                          ? 'grid grid-cols-1 md:grid-cols-12 items-stretch flex-1'
                          : 'flex flex-col justify-between flex-1'
                      }
                    >
                      {/* Media Stage */}
                      <div
                        className={
                          isSplitVertical
                            ? 'relative md:col-span-6 aspect-[4/5] sm:aspect-[3/4] md:aspect-auto md:min-h-[640px] md:h-full w-full overflow-hidden bg-[#10360E]'
                            : 'relative aspect-video w-full overflow-hidden bg-[#10360E] shrink-0'
                        }
                      >
                        {activeArea.video ? (
                          <div className="absolute inset-0 w-full h-full bg-[#10360E]">
                            <video
                              ref={stageVideoRef}
                              src={assetUrl(activeArea.video)}
                              poster={
                                activeArea.videoPoster
                                  ? assetUrl(activeArea.videoPoster)
                                  : undefined
                              }
                              autoPlay={!prefersReducedMotion}
                              loop
                              muted
                              playsInline
                              preload="auto"
                              onClick={toggleStageVideo}
                              onPlay={() => setIsStageVideoPlaying(true)}
                              onPause={() => setIsStageVideoPlaying(false)}
                              className="w-full h-full object-cover object-center cursor-pointer [transform:translateZ(0)]"
                            />
                            {activeArea.videoTitle && (
                              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-[#10360E]/90 via-[#10360E]/45 to-transparent px-4 pt-4 pb-10 text-center">
                                <p className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.75)]">
                                  {activeArea.videoTitle}
                                </p>
                              </div>
                            )}
                            <button
                              type="button"
                              onClick={toggleStageVideo}
                              aria-label={
                                isStageVideoPlaying
                                  ? `Pausar video de ${activeArea.title}`
                                  : `Reproducir video de ${activeArea.title}`
                              }
                              title={isStageVideoPlaying ? 'Pausar' : 'Reproducir'}
                              className="absolute bottom-3 right-3 z-20 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#10360E]/20 hover:bg-[#10360E]/65 border border-white/25 text-white/85 hover:text-[#EAC100] hover:border-[#EAC100]/80 active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] transition-[transform,background-color,color,border-color] cursor-pointer after:content-[''] after:absolute after:-inset-1.5"
                            >
                              {isStageVideoPlaying ? (
                                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                              ) : (
                                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        ) : (
                          <div className="absolute inset-0 w-full h-full bg-[#10360E]">
                            <img
                              src={assetUrl(activeArea.image || '')}
                              alt={activeArea.photoSlotLabel}
                              width={
                                activeArea.isPortraitImage
                                  ? 941
                                  : activeArea.id === 'origen-cultivo'
                                    ? 1254
                                    : 1671
                              }
                              height={
                                activeArea.isPortraitImage
                                  ? 1672
                                  : activeArea.id === 'origen-cultivo'
                                    ? 1254
                                    : 941
                              }
                              loading="lazy"
                              decoding="async"
                              className={`w-full h-full object-cover ${
                                activeArea.objectPositionClass || 'object-center'
                              }`}
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        )}
                      </div>

                      {/* Text & Controls Column */}
                      <div
                        className={
                          isSplitVertical
                            ? 'md:col-span-6 bg-[#FAF7EB] border-t md:border-t-0 md:border-l border-[#174B14]/15 flex flex-col justify-between h-full'
                            : 'bg-[#FAF7EB] border-t border-[#174B14]/15 flex-1 flex flex-col justify-between'
                        }
                      >
                        <div className="px-5 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-4 border-b border-[#174B14]/15 bg-[#FAF7EB] shrink-0">
                          <span className="text-xs sm:text-sm font-bold tabular-nums text-[#174B14]">
                            Etapa {activeArea.number} / 0{PRODUCTION_AREAS.length}
                          </span>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleStepStage(-1)}
                              aria-label="Etapa anterior de producción"
                              className="min-w-[44px] min-h-[44px] rounded-xl border border-[#174B14]/25 bg-white flex items-center justify-center text-[#174B14] hover:bg-[#174B14] hover:text-[#EAC100] active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B14] transition-[transform,background-color,color] cursor-pointer"
                            >
                              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleStepStage(1)}
                              aria-label="Siguiente etapa de producción"
                              className="min-w-[44px] min-h-[44px] rounded-xl bg-[#174B14] text-[#EAC100] flex items-center justify-center hover:bg-[#246E12] hover:text-white active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B14] transition-[transform,background-color,color] cursor-pointer"
                            >
                              <ChevronRight className="w-5 h-5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <div className="p-5 sm:p-6 bg-[#FAF7EB] space-y-4 flex-1 flex flex-col justify-between">
                          {activeArea.secondaryVideo ? (
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                              <div className="md:col-span-7 space-y-3 text-left">
                                <div>
                                  <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                                    {activeArea.photoSlotLabel}
                                  </p>
                                  <h4 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#174B14] mt-1 leading-tight">
                                    {activeArea.number}. {activeArea.title}
                                  </h4>
                                </div>
                                <p className="text-base sm:text-[17px] text-[#174B14]/90 leading-relaxed max-w-2xl">
                                  {activeArea.description}
                                </p>
                              </div>

                              <div className="md:col-span-5">
                                <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-[#174B14]/20 bg-[#10360E]">
                                  <video
                                    ref={secondaryVideoRef}
                                    src={assetUrl(activeArea.secondaryVideo)}
                                    poster={
                                      activeArea.secondaryVideoPoster
                                        ? assetUrl(activeArea.secondaryVideoPoster)
                                        : undefined
                                    }
                                    autoPlay={!prefersReducedMotion}
                                    loop
                                    muted
                                    playsInline
                                    preload="auto"
                                    aria-label={activeArea.secondaryVideoLabel || activeArea.title}
                                    onClick={toggleSecondaryVideo}
                                    onPlay={() => setIsSecondaryVideoPlaying(true)}
                                    onPause={() => setIsSecondaryVideoPlaying(false)}
                                    className="w-full h-full object-cover object-center cursor-pointer [transform:translateZ(0)]"
                                  />
                                  <button
                                    type="button"
                                    onClick={toggleSecondaryVideo}
                                    aria-label={
                                      isSecondaryVideoPlaying
                                        ? 'Pausar video de exportación'
                                        : 'Reproducir video de exportación'
                                    }
                                    title={isSecondaryVideoPlaying ? 'Pausar' : 'Reproducir'}
                                    className="absolute bottom-2.5 right-2.5 z-10 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#10360E]/20 hover:bg-[#10360E]/65 border border-white/25 text-white/85 hover:text-[#EAC100] hover:border-[#EAC100]/80 active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] transition-[transform,background-color,color,border-color] cursor-pointer after:content-[''] after:absolute after:-inset-1.5"
                                  >
                                    {isSecondaryVideoPlaying ? (
                                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                                    ) : (
                                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                                    )}
                                  </button>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-3 text-left">
                              <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                                  {activeArea.photoSlotLabel}
                                </p>
                                <h4 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#174B14] mt-1 leading-tight">
                                  {activeArea.number}. {activeArea.title}
                                </h4>
                              </div>

                              {activeArea.teaModes && activeArea.teaModes.length > 0 ? (
                                (() => {
                                  const teaModes = activeArea.teaModes ?? [];
                                  const currentMode =
                                    teaModes.find((m) => m.id === selectedTeaMode) || teaModes[0];
                                  const modeStyle = STAGE_MODE_STYLES[currentMode.id];

                                  return (
                                    <div className="space-y-4 pt-1">
                                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                                        <span
                                          className={`text-sm font-bold transition-colors ${modeStyle.captionClass}`}
                                        >
                                          Modos de elaboración
                                        </span>
                                        <div
                                          className="grid grid-cols-3 sm:inline-flex gap-1 p-1 rounded-xl bg-white border border-[#174B14]/18 shrink-0 w-full sm:w-auto"
                                          role="tablist"
                                          aria-label="Modos de elaboración de té"
                                          onKeyDown={(e) => {
                                            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                                              e.preventDefault();
                                              const idx = teaModes.findIndex(
                                                (m) => m.id === currentMode.id
                                              );
                                              const nextIdx =
                                                (idx +
                                                  (e.key === 'ArrowRight' ? 1 : -1) +
                                                  teaModes.length) %
                                                teaModes.length;
                                              const nextMode = teaModes[nextIdx];
                                              setSelectedTeaMode(nextMode.id);
                                              document
                                                .getElementById(`stage-tab-${nextMode.id}`)
                                                ?.focus();
                                            }
                                          }}
                                        >
                                          {teaModes.map((mode) => {
                                            const active = mode.id === currentMode.id;
                                            const mStyle = STAGE_MODE_STYLES[mode.id];
                                            return (
                                              <motion.button
                                                key={mode.id}
                                                type="button"
                                                role="tab"
                                                id={`stage-tab-${mode.id}`}
                                                aria-controls={
                                                  active ? `stage-panel-${mode.id}` : undefined
                                                }
                                                aria-selected={active}
                                                whileTap={
                                                  prefersReducedMotion ? undefined : {scale: 0.96}
                                                }
                                                onClick={() => setSelectedTeaMode(mode.id)}
                                                className={`relative min-h-[44px] px-3 sm:px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B14] ${
                                                  active
                                                    ? ''
                                                    : 'text-[#174B14] hover:bg-[#174B14]/8'
                                                }`}
                                                style={
                                                  active ? {color: mStyle.tabText} : undefined
                                                }
                                              >
                                                {active && (
                                                  <motion.span
                                                    layoutId={
                                                      prefersReducedMotion
                                                        ? undefined
                                                        : 'stage-mode-tab-bg'
                                                    }
                                                    transition={{
                                                      type: 'spring',
                                                      stiffness: 430,
                                                      damping: 32,
                                                    }}
                                                    className="absolute inset-0 rounded-lg"
                                                    style={{backgroundColor: mStyle.tabBg}}
                                                    aria-hidden="true"
                                                  />
                                                )}
                                                <span className="relative z-10">{mode.label}</span>
                                              </motion.button>
                                            );
                                          })}
                                        </div>
                                      </div>

                                      <div
                                        {...stageModeInfusion.handlers}
                                        role="tabpanel"
                                        id={`stage-panel-${currentMode.id}`}
                                        aria-labelledby={`stage-tab-${currentMode.id}`}
                                        className={`relative overflow-hidden rounded-xl border ${modeStyle.borderClass} ${modeStyle.topStripClass} bg-white/80 p-4 space-y-4`}
                                      >
                                        <TeaInfusionLayer
                                          origin={stageModeInfusion.origin}
                                          active={stageModeInfusion.active}
                                          tone={modeStyle.tone}
                                          reducedMotion={stageModeInfusion.prefersReducedMotion}
                                        />

                                        <p className="relative z-10 text-sm sm:text-base text-[#174B14] leading-relaxed">
                                          {currentMode.summary}
                                        </p>

                                        <div className="relative z-10 grid grid-cols-2 gap-3 sm:gap-4 items-stretch">
                                          <figure
                                            className={`h-full rounded-lg border ${modeStyle.borderClass} bg-white p-3.5 flex flex-col items-center justify-between text-center`}
                                          >
                                            <div className="w-full aspect-square max-w-[100px] sm:max-w-[120px] overflow-hidden rounded-lg bg-white flex items-center justify-center">
                                              <img
                                                src={assetUrl(currentMode.powderImage)}
                                                alt={currentMode.powderAlt}
                                                width={
                                                  currentMode.id === 'te-rojo'
                                                    ? 1436
                                                    : currentMode.id === 'te-negro'
                                                      ? 1024
                                                      : 540
                                                }
                                                height={
                                                  currentMode.id === 'te-rojo'
                                                    ? 1096
                                                    : currentMode.id === 'te-negro'
                                                      ? 1024
                                                      : 580
                                                }
                                                loading="lazy"
                                                decoding="async"
                                                className="w-full h-full object-contain mix-blend-multiply"
                                              />
                                            </div>
                                            <figcaption
                                              className={`mt-2.5 text-xs font-bold transition-colors ${modeStyle.captionClass}`}
                                            >
                                              Grado 20/40 de {currentMode.label}
                                            </figcaption>
                                          </figure>

                                          <figure
                                            tabIndex={0}
                                            onPointerEnter={(e) => {
                                              if (e.pointerType !== 'touch') triggerStageCupSteam();
                                            }}
                                            onPointerLeave={() => setStageCupSteaming(false)}
                                            onPointerDown={() => triggerStageCupSteam(1800)}
                                            onFocus={() => triggerStageCupSteam()}
                                            onBlur={() => setStageCupSteaming(false)}
                                            className={`h-full rounded-lg border ${modeStyle.borderClass} bg-white p-3.5 flex flex-col items-center justify-between text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B14]`}
                                          >
                                            <div className="relative w-full aspect-square max-w-[100px] sm:max-w-[120px] overflow-visible rounded-lg bg-white flex items-center justify-center">
                                              <TeaSteamOverlay
                                                active={stageCupSteaming}
                                                colorClass={modeStyle.steamColorClass}
                                              />
                                              <img
                                                src={assetUrl(currentMode.cupImage)}
                                                alt={currentMode.cupAlt}
                                                width={
                                                  currentMode.id === 'te-rojo' ||
                                                  currentMode.id === 'te-negro'
                                                    ? 1306
                                                    : 720
                                                }
                                                height={
                                                  currentMode.id === 'te-rojo' ||
                                                  currentMode.id === 'te-negro'
                                                    ? 1204
                                                    : 664
                                                }
                                                loading="lazy"
                                                decoding="async"
                                                className="w-full h-full object-contain mix-blend-multiply"
                                              />
                                            </div>
                                            <figcaption
                                              className={`mt-2.5 text-xs font-bold transition-colors ${modeStyle.captionClass}`}
                                            >
                                              Taza de {currentMode.label}
                                            </figcaption>
                                          </figure>
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })()
                              ) : (
                                <p className="text-base sm:text-[17px] text-[#174B14]/90 leading-relaxed max-w-2xl">
                                  {activeArea.description}
                                </p>
                              )}
                            </div>
                          )}

                          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#174B14] pt-3.5 border-t border-[#174B14]/15">
                            {activeArea.isBrandPlaceholder ? (
                              <TeaSackIcon className="w-4 h-4 text-[#246E12] shrink-0" />
                            ) : (
                              <TeaFactoryIcon className="w-4 h-4 text-[#246E12] shrink-0" />
                            )}
                            <span>
                              Fábrica de Té MAR – PRODENPEX s.a.c., Sector Yanayaco Chico s/n, Huayopata
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })()}
              </AnimatePresence>
            </SlideReveal>
          </div>
        </div>
      </section>

      {/* 4. MERCADO NACIONAL E INTERNACIONAL — ASYMMETRIC OPEN ARCHITECTURE */}
      <section
        id="mercados"
        data-scroll-section="mercados"
        aria-labelledby="mercados-heading"
        className="bg-[#FAF7EB] text-[#174B14] py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <SlideReveal direction="left" className="lg:col-span-5 space-y-6">
              <div className="space-y-4">
                <h2
                  id="mercados-heading"
                  className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase leading-[0.93] tracking-tight text-[#174B14] text-balance"
                >
                  CANALES Y MERCADOS EN <span className="text-[#246E12]">EXPANSIÓN.</span>
                </h2>

                <p className="text-base text-[#174B14]/90 leading-relaxed max-w-md">
                  Abastecimiento mayorista en sacos a granel de té verde, té negro y té rojo para distribuidores nacionales, industria alimentaria y farmacéutica e importadores internacionales.
                </p>
              </div>

              <div
                ref={marketsVideoContainerRef}
                className="relative aspect-video w-full rounded-xl overflow-hidden border border-[#174B14]/20 bg-[#10360E]"
              >
                <video
                  ref={marketsVideoRef}
                  src={assetUrl('/assets/aistudio/gruamaritima_ce3115ce.mp4')}
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label="Despacho marítimo de exportación desde Perú"
                  onClick={toggleMarketsVideo}
                  onPlay={() => setIsMarketsVideoPlaying(true)}
                  onPause={() => setIsMarketsVideoPlaying(false)}
                  className="w-full h-full object-cover object-center cursor-pointer [transform:translateZ(0)]"
                />
                <button
                  type="button"
                  onClick={toggleMarketsVideo}
                  aria-label={
                    isMarketsVideoPlaying
                      ? 'Pausar video de despacho marítimo'
                      : 'Reproducir video de despacho marítimo'
                  }
                  title={isMarketsVideoPlaying ? 'Pausar' : 'Reproducir'}
                  className="absolute bottom-2.5 right-2.5 z-10 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#10360E]/20 hover:bg-[#10360E]/65 border border-white/25 text-white/85 hover:text-[#EAC100] hover:border-[#EAC100]/80 active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] transition-[transform,background-color,color,border-color] cursor-pointer after:content-[''] after:absolute after:-inset-1.5"
                >
                  {isMarketsVideoPlaying ? (
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </SlideReveal>

            {/* Stacked Editorial Architecture: Wide National Block + Open Hairline International Ledger */}
            <SlideStaggerGrid className="lg:col-span-7 space-y-6">
              <SlideStaggerItem>
                <div className="bg-white rounded-2xl border border-[#174B14]/18 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-7 space-y-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl bg-[#174B14] text-[#EAC100] flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <Globe className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl sm:text-[26px] font-extrabold uppercase tracking-tight text-[#174B14] leading-none">
                          Canales Nacionales
                        </h3>
                        <p className="text-sm text-[#174B14]/85 font-medium mt-1">
                          {COMPANY_CONFIG.markets.nationalDistribution.headline}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-[#174B14]/90 leading-relaxed pt-1">
                      {COMPANY_CONFIG.markets.nationalDistribution.summary}
                    </p>
                  </div>

                  <div className="sm:col-span-5 flex items-center justify-center">
                    <div className="w-full max-w-[180px] sm:max-w-[200px] overflow-hidden rounded-xl p-1">
                      <img
                        src={assetUrl('/assets/aistudio/image_8b476883.png')}
                        alt="Mapa del Perú — Distribución nacional desde Huayopata, Cusco"
                        width={1024}
                        height={1024}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-contain mix-blend-multiply"
                      />
                    </div>
                  </div>
                </div>
              </SlideStaggerItem>

              <SlideStaggerItem>
                <div className="bg-white rounded-xl border border-[#174B14]/18 p-6 sm:p-8">
                  <div className="flex items-center gap-3 pb-4 border-b border-[#174B14]/15">
                    <div
                      className="w-10 h-10 rounded-lg bg-[#174B14] text-[#EAC100] flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Globe2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl sm:text-[26px] font-extrabold uppercase tracking-tight text-[#174B14] leading-none">
                        Mercados Internacionales
                      </h3>
                      <p className="text-sm text-[#174B14]/85 font-medium mt-1">
                        Calidad que cruza fronteras
                      </p>
                    </div>
                  </div>

                  <ul className="divide-y divide-[#174B14]/15">
                    {COMPANY_CONFIG.markets.internationalMarkets.map((mkt) => (
                      <li key={mkt.name} className="py-4 first:pt-5 last:pb-1 flex items-start gap-4">
                        <div
                          className="w-10 h-10 rounded-full bg-[#174B14]/10 text-[#174B14] flex items-center justify-center shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          <ContinentSilhouetteIcon name={mkt.name} className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold text-base text-[#174B14] leading-snug">
                            {mkt.name}
                          </p>
                          <p className="text-sm text-[#174B14]/85 mt-1 leading-relaxed">
                            {mkt.statusNote}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </SlideStaggerItem>
            </SlideStaggerGrid>
          </div>
        </div>
      </section>

      <ImageLightbox
        isOpen={Boolean(zoomedOriginImage)}
        src={zoomedOriginImage?.src || ''}
        alt={zoomedOriginImage?.alt || ''}
        ariaLabel={zoomedOriginImage?.ariaLabel || 'Fotografía de Huayopata ampliada'}
        maxWidthClass="max-w-5xl"
        onClose={() => setZoomedOriginImage(null)}
      />
    </>
  );
};
