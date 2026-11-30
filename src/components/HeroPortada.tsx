import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {assetUrl} from '../seo';
import {SLIDE_EASE} from './MotionPrimitives';

export const HeroPortada: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const [hasEnded, setHasEnded] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const updateViewport = () => setIsMobileViewport(mq.matches);
    updateViewport();
    mq.addEventListener('change', updateViewport);
    return () => mq.removeEventListener('change', updateViewport);
  }, []);

  const videoSrc = isMobileViewport
    ? assetUrl('/assets/optimized/prodenpex-portada-mobile.mp4')
    : assetUrl('/assets/aistudio/prodenpexvidoentrada2.0_60960358.mp4');

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    setHasEnded(false);
    if (prefersReducedMotion) {
      videoEl.pause();
      setIsPlaying(false);
      return;
    }

    videoEl
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [prefersReducedMotion, videoSrc]);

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
      className="relative bg-[#174B14] text-white overflow-hidden"
    >
      <div className="relative w-full h-[calc(100svh-4.5rem)] sm:h-[calc(100svh-5rem)] min-h-[500px] max-h-[920px] bg-[#174B14] overflow-hidden">
        {/* Full-bleed video stage */}
        <div className="relative w-full h-full overflow-hidden">
          <img
            src={assetUrl('/assets/optimized/hero_portada_poster.webp')}
            alt="Fábrica de Té MAR – PRODENPEX en Huayopata, Cusco"
            width={1280}
            height={720}
            fetchPriority="high"
            decoding="sync"
            className={`w-full h-full object-cover object-center transition-opacity duration-300 ${
              isVideoReady ? 'opacity-0' : 'opacity-100'
            }`}
            referrerPolicy="no-referrer"
          />

          <video
            ref={videoRef}
            src={videoSrc}
            poster={assetUrl('/assets/optimized/hero_portada_poster.webp')}
            autoPlay={!prefersReducedMotion}
            muted={isMuted}
            playsInline
            preload="metadata"
            onPlaying={() => {
              setIsVideoReady(true);
              setHasEnded(false);
              setIsPlaying(true);
            }}
            onCanPlay={() => setIsVideoReady(true)}
            onEnded={() => {
              setIsPlaying(false);
              setHasEnded(true);
            }}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300 ease-out ${
              isVideoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Nearly imperceptible controls in bottom-right corner above the transparent strip */}
          <div className="absolute bottom-24 md:bottom-20 right-3 sm:right-5 z-20 flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Activar audio del video' : 'Silenciar audio del video'}
              title={isMuted ? 'Activar audio' : 'Silenciar audio'}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/15 backdrop-blur-xs border border-white/10 text-white/75 opacity-30 hover:opacity-85 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer"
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
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/15 backdrop-blur-xs border border-white/10 text-white/75 opacity-30 hover:opacity-85 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer"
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
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/15 backdrop-blur-xs border border-white/10 text-white/75 opacity-30 hover:opacity-85 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 75% transparent bottom strip (25% dark tint) */}
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 8}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.35, ease: SLIDE_EASE}}
          className="absolute inset-x-0 bottom-0 z-20 bg-black/25 backdrop-blur-[3px] border-t border-white/15 px-5 sm:px-8 lg:px-12 py-2.5 sm:py-3"
        >
          <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-1.5 md:gap-8 [text-shadow:0_1px_4px_rgba(0,0,0,0.65)]">
            <h1 id="hero-heading" className="space-y-0.5">
              <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#EAC100]">
                Fábrica de Té en Perú · Huayopata, Cusco
              </span>
              <span className="block font-display text-2xl sm:text-3xl lg:text-[2.2rem] font-extrabold uppercase tracking-tight text-white leading-none">
                DESDE PERÚ, <span className="text-[#EAC100]">AL MUNDO.</span>
              </span>
            </h1>

            <p className="text-xs sm:text-sm lg:text-base text-white/95 font-normal leading-snug max-w-2xl md:text-right">
              Té verde y té negro del Perú en sacos a granel directo de Fábrica de{' '}
              <br className="hidden sm:inline" />
              <span className="whitespace-nowrap">Té MAR – PRODENPEX.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
