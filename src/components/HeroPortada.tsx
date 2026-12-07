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

  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const [hasEnded, setHasEnded] = useState(false);

  const videoSrc = assetUrl('/assets/aistudio/videointrofinal_95d75fe9.mp4');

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
      className="relative bg-[#174B14] text-white overflow-hidden"
    >
      <div className="relative w-full md:h-[calc(100svh-5rem)] md:min-h-[520px] md:max-h-[920px] bg-[#174B14] overflow-hidden flex flex-col md:block">
        {/* Full 16:9 uncropped video on mobile; full-bleed viewport stage on md+ */}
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

          {/* Compact video controls aligned with the global right container edge */}
          <div className="pointer-events-none absolute inset-x-0 bottom-3 md:bottom-[4.5rem] z-20">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 flex justify-end">
              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Activar audio del video' : 'Silenciar audio del video'}
                  title={isMuted ? 'Activar audio' : 'Silenciar audio'}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/45 md:bg-black/30 border border-white/20 text-white/90 opacity-85 md:opacity-65 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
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
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/45 md:bg-black/30 border border-white/20 text-white/90 opacity-85 md:opacity-65 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Play className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Repetir video de portada"
                  title="Repetir"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/45 md:bg-black/30 border border-white/20 text-white/90 opacity-85 md:opacity-65 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Clean stacked strip on mobile (<md); translucent overlay strip on md+ */}
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 8}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.35, ease: SLIDE_EASE}}
          className="relative md:absolute md:inset-x-0 md:bottom-0 z-20 bg-[#10360E] md:bg-black/30 border-t border-white/15 px-4 sm:px-6 md:px-10 py-4 sm:py-5 md:py-3.5"
        >
          <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-2.5 md:gap-8 md:[text-shadow:0_1px_4px_rgba(0,0,0,0.65)]">
            <h1 id="hero-heading" className="space-y-1 md:space-y-0.5">
              <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#EAC100]">
                Fábrica de Té en Perú · Huayopata, Cusco
              </span>
              <span className="block font-display text-2xl sm:text-3xl lg:text-[2.2rem] font-extrabold uppercase tracking-tight text-white leading-none">
                DESDE PERÚ, <span className="text-[#EAC100]">AL MUNDO.</span>
              </span>
            </h1>

            <p className="text-sm lg:text-base text-white/95 font-normal leading-snug max-w-2xl md:text-right">
              Té verde, té negro y té rojo del Perú en sacos a granel directo de la Fábrica de{' '}
              <br className="hidden sm:inline" />
              <span className="whitespace-nowrap">Té MAR – PRODENPEX s.a.c.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
