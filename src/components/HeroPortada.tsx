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

interface SproutInstance {
  x: number;
  y: number;
  rotate: number;
  scaleX: number;
  scaleY: number;
  budFill: string;
  upperLeafFill: string;
  lowerLeafFill: string;
}

const SPROUT_TILE_INSTANCES: SproutInstance[] = [
  {
    x: 56,
    y: 62,
    rotate: -15,
    scaleX: 1,
    scaleY: 1,
    budFill: '#8fc441',
    upperLeafFill: '#3f7a2a',
    lowerLeafFill: '#2f6320',
  },
  {
    x: 162,
    y: 138,
    rotate: 21,
    scaleX: -0.78,
    scaleY: 0.78,
    budFill: '#8fc441',
    upperLeafFill: '#2f6320',
    lowerLeafFill: '#3f7a2a',
  },
  {
    x: 82,
    y: 236,
    rotate: 12,
    scaleX: 1.12,
    scaleY: 1.12,
    budFill: '#8fc441',
    upperLeafFill: '#3f7a2a',
    lowerLeafFill: '#2f6320',
  },
  {
    x: 168,
    y: 336,
    rotate: -24,
    scaleX: 0.86,
    scaleY: 0.86,
    budFill: '#8fc441',
    upperLeafFill: '#2f6320',
    lowerLeafFill: '#3f7a2a',
  },
  {
    x: 48,
    y: 418,
    rotate: 17,
    scaleX: -0.72,
    scaleY: 0.72,
    budFill: '#8fc441',
    upperLeafFill: '#3f7a2a',
    lowerLeafFill: '#2f6320',
  },
];

const TeaSproutPattern: React.FC<{patternId: string; mirrored?: boolean}> = ({
  patternId,
  mirrored = false,
}) => (
  <svg
    aria-hidden="true"
    className={`absolute inset-0 w-full h-full opacity-35 pointer-events-none select-none ${
      mirrored ? 'scale-x-[-1]' : ''
    }`}
  >
    <defs>
      <pattern
        id={patternId}
        width="220"
        height="480"
        patternUnits="userSpaceOnUse"
      >
        {SPROUT_TILE_INSTANCES.map((item, idx) => (
          <g
            key={idx}
            transform={`translate(${item.x} ${item.y}) rotate(${item.rotate}) scale(${item.scaleX} ${item.scaleY})`}
          >
            {/* Tallo del brote */}
            <path
              d="M0,34 Q-1,14 0,-8"
              fill="none"
              stroke={item.upperLeafFill}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Cogollo apical */}
            <path
              d="M0,-8 C-4,-17 -3.5,-28 0,-37 C3.5,-28 4,-17 0,-8 Z"
              fill={item.budFill}
            />
            {/* Primera hoja superior */}
            <path
              d="M0,-3 C9,-14 23,-17 34,-11 C25,0 11,4 0,-3 Z"
              fill={item.upperLeafFill}
            />
            <path
              d="M2,-3 Q16,-11 29,-10"
              fill="none"
              stroke="#8fc441"
              strokeWidth="1"
              strokeLinecap="round"
            />
            {/* Segunda hoja inferior */}
            <path
              d="M0,11 C-12,-2 -28,-4 -40,5 C-30,17 -14,20 0,11 Z"
              fill={item.lowerLeafFill}
            />
            <path
              d="M-2,11 Q-19,4 -35,6"
              fill="none"
              stroke="#8fc441"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </g>
        ))}
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${patternId})`} />
  </svg>
);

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
      className="relative bg-[#0b2a0f] text-white overflow-hidden"
    >
      {/* Widescreen 3-Column Stage: Left Tea Sprout Side | Exact 16:9 Video | Mirrored Right Side */}
      <div className="w-full min-[900px]:flex min-[900px]:items-stretch bg-[#0b2a0f]">
        {/* Left Botanical Side Column (auto-fills leftover space on ultrawide screens, collapses on <=16:9 and <900px) */}
        <div
          aria-hidden="true"
          className="hidden min-[900px]:block flex-1 min-w-0 bg-[#0b2a0f] relative overflow-hidden"
        >
          <TeaSproutPattern patternId="prodenpex-tea-sprouts-left" />
          <div className="absolute inset-y-0 right-0 w-[2px] bg-[#F5C400]" />
        </div>

        {/* Center Exact 16:9 Primary Video Portada */}
        <div className="relative w-full min-[900px]:w-[min(100%,calc((100vh-4.25rem)*16/9))] min-[900px]:shrink-0 aspect-video bg-[#0b2a0f] overflow-hidden">
          {/* Instant frame-0 poster matching the video 1:1 so zero old photo appears */}
          <img
            src={assetUrl('/assets/optimized/hero_portada_poster.webp')}
            alt="Fábrica de Té PRODENPEX en Huayopata, Cusco"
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
            src={assetUrl('/assets/optimized/prodenpex-portada.mp4')}
            poster={assetUrl('/assets/optimized/hero_portada_poster.webp')}
            autoPlay={!prefersReducedMotion}
            muted={isMuted}
            playsInline
            preload="auto"
            onPlaying={() => setIsVideoReady(true)}
            onCanPlay={() => setIsVideoReady(true)}
            onEnded={() => {
              setIsPlaying(false);
              setHasEnded(true);
            }}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300 ease-out ${
              isVideoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Desktop Flat Compact Bar (no shadows, no blur, no gradients) */}
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: SLIDE_EASE}}
            className="hidden min-[900px]:flex absolute inset-x-4 bottom-4 z-20 px-5 py-3 bg-[#0b2a0f]/85 border border-[#F5C400]/40 items-center justify-between gap-4"
          >
            <div className="flex flex-wrap items-center gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5C400]">
                  Huayopata, La Convención · Cusco, Perú
                </p>
                <h1
                  id="hero-heading"
                  className="font-display text-2xl lg:text-3xl font-extrabold uppercase tracking-tight text-white leading-none mt-1"
                >
                  DESDE PERÚ, <span className="text-[#F5C400]">AL MUNDO.</span>
                </h1>
              </div>

              <div className="flex items-center gap-2.5">
                <motion.a
                  whileHover={{y: -1}}
                  href={withBasePath('/nosotros')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSeoRoute('/nosotros', 'nosotros');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0b2a0f] border border-white/30 text-xs font-semibold text-white hover:border-[#F5C400] hover:text-[#F5C400] transition-colors"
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
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F5C400] text-[#0b2a0f] text-xs font-bold uppercase tracking-wider hover:bg-[#ffd633] transition-colors"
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
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0b2a0f] border border-white/25 text-[11px] font-semibold uppercase tracking-wider text-white hover:text-[#F5C400] hover:border-[#F5C400]/60 transition-colors cursor-pointer"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-[#F5C400]" aria-hidden="true" />
                    <span>Audio</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-[#F5C400]" aria-hidden="true" />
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
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0b2a0f] border border-white/25 text-[11px] font-semibold uppercase tracking-wider text-white hover:text-[#F5C400] hover:border-[#F5C400]/60 transition-colors cursor-pointer"
              >
                {hasEnded ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5 text-[#F5C400]" aria-hidden="true" />
                    <span>Repetir</span>
                  </>
                ) : isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#F5C400]" aria-hidden="true" />
                    <span>Pausar</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#F5C400]" aria-hidden="true" />
                    <span>Reproducir</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right Botanical Side Column (mirrored horizontally for visual variety) */}
        <div
          aria-hidden="true"
          className="hidden min-[900px]:block flex-1 min-w-0 bg-[#0b2a0f] relative overflow-hidden"
        >
          <div className="absolute inset-y-0 left-0 w-[2px] bg-[#F5C400]" />
          <TeaSproutPattern patternId="prodenpex-tea-sprouts-right" mirrored />
        </div>
      </div>

      {/* Mobile Compact Bar Below Video (<900px) */}
      <div className="min-[900px]:hidden bg-[#0b2a0f] px-5 py-4 border-t border-white/10 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#F5C400]">
              Huayopata · Cusco, Perú
            </p>
            <p className="font-display text-2xl font-extrabold uppercase tracking-tight text-white mt-0.5">
              DESDE PERÚ, <span className="text-[#F5C400]">AL MUNDO.</span>
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Activar audio' : 'Silenciar audio'}
              className="p-2 bg-white/10 border border-white/20 text-[#F5C400]"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={hasEnded ? handleReplay : togglePlayPause}
              aria-label={hasEnded ? 'Repetir video' : isPlaying ? 'Pausar video' : 'Reproducir video'}
              className="p-2 bg-white/10 border border-white/20 text-[#F5C400]"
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
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F5C400] text-[#0b2a0f] text-xs font-bold uppercase tracking-wider"
          >
            <span>Catálogo histórico</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
