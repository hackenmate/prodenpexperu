import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  ArrowUpRight,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {COMPANY_CONFIG} from '../data/companyConfig';
import {assetUrl, navigateToSeoRoute, withBasePath} from '../seo';
import {SLIDE_EASE} from './MotionPrimitives';
import {TeaButton} from './TeaButton';

export const HeroPortada: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const [hasEnded, setHasEnded] = useState(false);

  const videoSrc = assetUrl('/assets/aistudio/videointrofinal_95d75fe9.mp4');
  const primaryWhatsapp =
    COMPANY_CONFIG.contact.phones.find((p) => 'whatsappHref' in p && p.whatsappHref)
      ?.whatsappHref || 'https://wa.me/51989911414';

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (prefersReducedMotion) {
      videoEl.pause();
      setIsPlaying(false);
      return;
    }

    if (videoEl.paused && !videoEl.ended) {
      videoEl
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [prefersReducedMotion]);

  const togglePlayPause = useCallback(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (videoEl.ended || hasEnded) {
      videoEl.currentTime = 0;
      setHasEnded(false);
      videoEl
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
      return;
    }

    if (videoEl.paused) {
      videoEl
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      videoEl.pause();
      setIsPlaying(false);
    }
  }, [hasEnded]);

  const handleReplay = useCallback(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.currentTime = 0;
    setHasEnded(false);
    videoEl
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {});
  }, []);

  const toggleMute = useCallback(() => {
    const videoEl = videoRef.current;
    setIsMuted((prev) => {
      const next = !prev;
      if (videoEl) videoEl.muted = next;
      return next;
    });
  }, []);

  return (
    <section
      id="inicio"
      data-scroll-section="inicio"
      aria-labelledby="hero-heading"
      className="relative bg-[#10360E] text-white overflow-hidden"
    >
      <div className="relative w-full md:h-[calc(100svh-5rem)] md:min-h-[540px] md:max-h-[900px] bg-[#10360E] overflow-hidden flex flex-col md:block">
        {/* Full 16:9 video on mobile; full-bleed viewport stage on md+ */}
        <div className="relative aspect-video w-full md:aspect-auto md:h-full overflow-hidden bg-[#10360E]">
          {!isVideoReady && (
            <img
              src={assetUrl('/assets/optimized/hero_portada_poster.webp')}
              alt="Fábrica de Té MAR – PRODENPEX s.a.c. en Huayopata, Cusco"
              width={1280}
              height={720}
              fetchPriority="high"
              decoding="sync"
              className="absolute inset-0 z-10 w-full h-full object-cover object-center pointer-events-none"
              referrerPolicy="no-referrer"
            />
          )}

          <video
            ref={videoRef}
            src={videoSrc}
            poster={assetUrl('/assets/optimized/hero_portada_poster.webp')}
            autoPlay={!prefersReducedMotion}
            muted={isMuted}
            playsInline
            preload="auto"
            onPlaying={() => {
              setIsVideoReady(true);
              setHasEnded(false);
              setIsPlaying(true);
            }}
            onPlay={() => {
              setHasEnded(false);
              setIsPlaying(true);
            }}
            onPause={() => setIsPlaying(false)}
            onCanPlayThrough={() => setIsVideoReady(true)}
            onEnded={() => {
              setIsPlaying(false);
              setHasEnded(true);
            }}
            className="w-full h-full object-cover object-center [transform:translateZ(0)]"
          />

          {/* Contrast scrim strictly for legibility over photography/video on md+ */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute inset-x-0 bottom-0 h-56 z-10 bg-gradient-to-t from-[#10360E]/95 via-[#10360E]/55 to-transparent"
          />

          {/* Video playback controls anchored cleanly on the right edge (>=44px tap targets) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-3 md:top-5 md:bottom-auto z-20">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 flex justify-end">
              <div className="pointer-events-auto flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Activar audio del video' : 'Silenciar audio del video'}
                  title={isMuted ? 'Activar audio' : 'Silenciar audio'}
                  className="relative inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#10360E]/20 hover:bg-[#10360E]/65 border border-white/25 text-white/85 hover:text-[#EAC100] hover:border-[#EAC100]/80 active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] transition-[transform,background-color,color,border-color] duration-150 cursor-pointer after:content-[''] after:absolute after:-inset-1.5"
                >
                  {isMuted ? (
                    <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={togglePlayPause}
                  aria-label={
                    isPlaying
                      ? 'Pausar video de portada'
                      : 'Reproducir video de portada'
                  }
                  title={isPlaying ? 'Pausar' : 'Reproducir'}
                  className="relative inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#10360E]/20 hover:bg-[#10360E]/65 border border-white/25 text-white/85 hover:text-[#EAC100] hover:border-[#EAC100]/80 active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] transition-[transform,background-color,color,border-color] duration-150 cursor-pointer after:content-[''] after:absolute after:-inset-1.5"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Repetir video de portada"
                  title="Repetir"
                  className="relative inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#10360E]/20 hover:bg-[#10360E]/65 border border-white/25 text-white/85 hover:text-[#EAC100] hover:border-[#EAC100]/80 active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] transition-[transform,background-color,color,border-color] duration-150 cursor-pointer after:content-[''] after:absolute after:-inset-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Editorial statement directly over measured scrim on md+, clean stacked block on mobile */}
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 8}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.35, ease: SLIDE_EASE}}
          className="relative md:absolute md:inset-x-0 md:bottom-0 z-20 bg-[#10360E] md:bg-transparent px-4 sm:px-6 md:px-10 py-5 sm:py-6 md:pb-7"
        >
          <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-8">
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm text-[#EAC100] font-semibold">
                Fábrica de té en Perú, Huayopata, Cusco (1,853 m s. n. m.)
              </p>
              <h1
                id="hero-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold uppercase tracking-tight text-white leading-[0.96] text-balance"
              >
                DESDE PERÚ, <span className="text-[#EAC100]">AL MUNDO.</span>
              </h1>
              <p className="text-sm sm:text-base text-white/95 font-normal leading-snug">
                Té verde, té negro y té rojo del Perú en sacos a granel directo de la Fábrica de{' '}
                <span className="whitespace-nowrap font-semibold text-white">
                  Té MAR – PRODENPEX s.a.c.
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <TeaButton
                href={primaryWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                surface="dark"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Cotizar por WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </TeaButton>

              <TeaButton
                href={withBasePath('/productos')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSeoRoute('/productos', 'productos');
                }}
                variant="secondary"
                surface="dark"
              >
                Explorar líneas en sacos
              </TeaButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
