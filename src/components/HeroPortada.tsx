import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {assetUrl, navigateToSeoRoute, withBasePath} from '../seo';
import {SLIDE_EASE} from './MotionPrimitives';

export const HeroPortada: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const [hasEnded, setHasEnded] = useState(false);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (prefersReducedMotion) {
      videoEl.pause();
      setIsPlaying(false);
      return;
    }

    videoEl
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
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
      aria-labelledby="hero-heading"
      className="relative bg-[#071A06] text-white overflow-hidden"
    >
      {/* Full-Frame Bright & Sharp Video Portada (16:9 unobstructed, no opaque green wash) */}
      <div className="relative w-full max-w-[1440px] mx-auto aspect-video max-h-[calc(100vh-4.25rem)] bg-[#071A06] overflow-hidden">
        {/* Instant LCP poster before video buffers */}
        <img
          src={assetUrl('/assets/optimized/hero_peru_tea_plantation.webp')}
          alt="Portada de PRODENPEX Té Mar en Huayopata, Cusco"
          width={1376}
          height={768}
          fetchPriority="high"
          decoding="sync"
          className={`w-full h-full object-contain brightness-[1.04] contrast-[1.06] transition-opacity duration-500 ${
            isVideoReady ? 'opacity-0' : 'opacity-100'
          }`}
          referrerPolicy="no-referrer"
        />

        <video
          ref={videoRef}
          src={assetUrl('/assets/aistudio/prodenpexvideoentrada_4e9af02e.mp4')}
          autoPlay={!prefersReducedMotion}
          muted={isMuted}
          playsInline
          preload="auto"
          onCanPlay={() => setIsVideoReady(true)}
          onLoadedData={() => setIsVideoReady(true)}
          onEnded={() => {
            setIsPlaying(false);
            setHasEnded(true);
          }}
          className={`absolute inset-0 w-full h-full object-contain brightness-[1.08] contrast-[1.1] saturate-[1.08] transition-opacity duration-500 ease-out ${
            isVideoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Light bottom-only edge gradient for crisp control readability; upper 80% remains completely clear */}
        <div
          className="hidden md:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/25 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Desktop Compact Bottom Overlay Strip (keeps video & centered logo 100% unobstructed) */}
        <motion.div
          initial={{opacity: 0, y: 12}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.45, ease: SLIDE_EASE}}
          className="hidden md:flex absolute inset-x-0 bottom-0 z-20 px-8 pb-5 pt-3 items-end justify-between gap-6"
        >
          <div className="flex flex-wrap items-center gap-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EAC100]">
                Huayopata, La Convención · Cusco, Perú
              </p>
              <h1
                id="hero-heading"
                className="font-display text-2xl lg:text-3xl font-extrabold uppercase tracking-tight text-white leading-none mt-1"
              >
                DESDE PERÚ, <span className="text-[#EAC100]">AL MUNDO.</span>
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <motion.a
                whileHover={{y: -1}}
                href={withBasePath('/nosotros')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSeoRoute('/nosotros', 'nosotros');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-black/45 backdrop-blur-sm border border-white/30 text-xs font-semibold text-white hover:border-[#EAC100] hover:text-[#EAC100] transition-colors"
              >
                <span>Ver cosecha y origen</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </motion.a>

              <motion.a
                whileHover={{y: -1}}
                whileTap={{scale: 0.98}}
                href={withBasePath('/productos')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSeoRoute('/productos', 'productos');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#EAC100] text-[#092808] text-xs font-bold uppercase tracking-wider hover:bg-[#f6cf1a] transition-colors"
              >
                <span>Catálogo histórico</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </motion.a>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Activar audio del video' : 'Silenciar audio del video'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/55 backdrop-blur-sm border border-white/25 text-[11px] font-semibold uppercase tracking-wider text-white hover:text-[#EAC100] hover:border-[#EAC100]/60 transition-colors cursor-pointer"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-[#EAC100]" aria-hidden="true" />
                  <span>Audio</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#EAC100]" aria-hidden="true" />
                  <span>Silenciar</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={hasEnded ? handleReplay : togglePlayPause}
              aria-label={
                hasEnded
                  ? 'Repetir video de portada'
                  : isPlaying
                    ? 'Pausar video de portada'
                    : 'Reproducir video de portada'
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/55 backdrop-blur-sm border border-white/25 text-[11px] font-semibold uppercase tracking-wider text-white hover:text-[#EAC100] hover:border-[#EAC100]/60 transition-colors cursor-pointer"
            >
              {hasEnded ? (
                <>
                  <RotateCcw className="w-3.5 h-3.5 text-[#EAC100]" aria-hidden="true" />
                  <span>Repetir</span>
                </>
              ) : isPlaying ? (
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
        </motion.div>
      </div>

      {/* Mobile Compact Bar Below Video (prevents overlapping small screens) */}
      <div className="md:hidden bg-[#092808] px-5 py-4 border-t border-white/10 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#EAC100]">
              Huayopata · Cusco, Perú
            </p>
            <p className="font-display text-2xl font-extrabold uppercase tracking-tight text-white mt-0.5">
              DESDE PERÚ, <span className="text-[#EAC100]">AL MUNDO.</span>
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Activar audio' : 'Silenciar audio'}
              className="p-2 bg-white/10 border border-white/20 text-[#EAC100]"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={hasEnded ? handleReplay : togglePlayPause}
              aria-label={hasEnded ? 'Repetir video' : isPlaying ? 'Pausar video' : 'Reproducir video'}
              className="p-2 bg-white/10 border border-white/20 text-[#EAC100]"
            >
              {hasEnded ? (
                <RotateCcw className="w-4 h-4" />
              ) : isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={withBasePath('/nosotros')}
            onClick={(e) => {
              e.preventDefault();
              navigateToSeoRoute('/nosotros', 'nosotros');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 border border-white/25 text-xs font-semibold text-white"
          >
            <span>Ver cosecha y origen</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={withBasePath('/productos')}
            onClick={(e) => {
              e.preventDefault();
              navigateToSeoRoute('/productos', 'productos');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#EAC100] text-[#092808] text-xs font-bold uppercase tracking-wider"
          >
            <span>Catálogo histórico</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
