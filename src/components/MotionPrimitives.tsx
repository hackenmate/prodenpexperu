import React, {useEffect, useState} from 'react';
import {ChevronDown, ChevronUp} from 'lucide-react';
import {motion, useScroll, useSpring} from 'motion/react';
import {navigateToSeoRoute} from '../seo';

export const SLIDE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export type SlideDirection = 'up' | 'down' | 'left' | 'right' | 'zoom' | 'wipe';

interface SlideRevealProps {
  children: React.ReactNode;
  direction?: SlideDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
}

/**
 * Presentation-style viewport transition wrapper using compositor-safe properties.
 */
export const SlideReveal: React.FC<SlideRevealProps> = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.52,
  distance = 28,
  className = '',
}) => {
  const initial = (() => {
    switch (direction) {
      case 'left':
        return {opacity: 0, x: -distance, y: 0, scale: 1};
      case 'right':
        return {opacity: 0, x: distance, y: 0, scale: 1};
      case 'down':
        return {opacity: 0, x: 0, y: -distance, scale: 1};
      case 'zoom':
        return {opacity: 0, x: 0, y: 12, scale: 0.96};
      case 'wipe':
        return {opacity: 0, x: -22, y: 0, scale: 1};
      case 'up':
      default:
        return {opacity: 0, x: 0, y: distance, scale: 1};
    }
  })();

  const animate = {opacity: 1, x: 0, y: 0, scale: 1};

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{once: true, amount: 0.01, margin: '100px 0px 100px 0px'}}
      transition={{
        duration,
        delay,
        ease: SLIDE_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface SlideStaggerProps {
  children: React.ReactNode;
  staggerDelay?: number;
  className?: string;
}

export const SlideStaggerGrid: React.FC<SlideStaggerProps> = ({
  children,
  staggerDelay = 0.07,
  className = '',
}) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{once: true, amount: 0.01, margin: '100px 0px 100px 0px'}}
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: staggerDelay,
        },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const SlideStaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({children, className = ''}) => (
  <motion.div
    variants={{
      hidden: {opacity: 0, y: 22},
      visible: {
        opacity: 1,
        y: 0,
        transition: {duration: 0.45, ease: SLIDE_EASE},
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

/**
 * Top presentation progress bar pinned along the bottom border of the navbar.
 */
export const SlideProgressBar: React.FC = () => {
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="h-[3px] w-full bg-[#EAC100] origin-left pointer-events-none"
      style={{scaleX}}
    />
  );
};

export interface SlideChapter {
  number: string;
  label: string;
  sectionId: string;
  path: string;
}

export const SLIDE_CHAPTERS: SlideChapter[] = [
  {number: '01', label: 'Inicio', sectionId: 'inicio', path: '/'},
  {number: '02', label: 'Catálogo', sectionId: 'productos', path: '/productos'},
  {number: '03', label: 'Nosotros', sectionId: 'nosotros', path: '/nosotros'},
  {number: '04', label: 'Origen', sectionId: 'origen-huayopata', path: '/origen-huayopata'},
  {number: '05', label: 'Producción', sectionId: 'produccion', path: '/produccion-industrial'},
  {number: '06', label: 'Mercados', sectionId: 'mercados', path: '/mercados'},
  {number: '07', label: 'Ubicación', sectionId: 'mapa-huayopata', path: '/ubicacion-huayopata'},
  {number: '08', label: 'Blog', sectionId: 'blog', path: '/blog-beneficios-te-peruano'},
  {number: '09', label: 'Contacto', sectionId: 'contacto', path: '/contacto'},
];

/**
 * Floating desktop slide-deck rail for smooth presentation-like chapter navigation.
 */
export const SlideDeckNavigator: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = SLIDE_CHAPTERS.findIndex((c) => c.sectionId === entry.target.id);
            if (idx !== -1) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0.01,
      }
    );

    SLIDE_CHAPTERS.forEach((chapter) => {
      const el = document.getElementById(chapter.sectionId);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const goToChapter = (index: number) => {
    const clamped = Math.max(0, Math.min(SLIDE_CHAPTERS.length - 1, index));
    const chapter = SLIDE_CHAPTERS[clamped];
    setActiveIndex(clamped);
    navigateToSeoRoute(chapter.path, chapter.sectionId);
  };

  return (
    <aside
      aria-label="Navegación por diapositivas de la presentación"
      className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-1.5 select-none"
    >
      <button
        type="button"
        onClick={() => goToChapter(activeIndex - 1)}
        disabled={activeIndex === 0}
        aria-label="Diapositiva anterior"
        className="w-7 h-7 flex items-center justify-center bg-[#092808]/85 text-[#EAC100] border border-[#EAC100]/35 hover:bg-[#092808] disabled:opacity-35 transition-opacity backdrop-blur-xs"
      >
        <ChevronUp className="w-4 h-4" aria-hidden="true" />
      </button>

      <div className="flex flex-col items-end gap-1 py-2 px-2 bg-[#092808]/80 backdrop-blur-xs border border-white/15 shadow-lg">
        {SLIDE_CHAPTERS.map((chapter, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={chapter.sectionId}
              type="button"
              onClick={() => goToChapter(idx)}
              aria-current={isActive ? 'step' : undefined}
              aria-label={`Diapositiva ${chapter.number}: ${chapter.label}`}
              className="group flex items-center gap-2 py-0.5 text-right focus-visible:outline-none"
            >
              <span
                className={`text-[10px] font-semibold uppercase tracking-wider transition-all duration-150 ${
                  isActive
                    ? 'text-[#EAC100] opacity-100 translate-x-0'
                    : 'text-white/75 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0'
                }`}
              >
                {chapter.label}
              </span>
              <span
                className={`font-display text-xs font-bold tabular-nums transition-colors ${
                  isActive ? 'text-[#EAC100]' : 'text-white/55 group-hover:text-white'
                }`}
              >
                {chapter.number}
              </span>
              <span className="relative w-5 h-[2px] bg-white/25 overflow-hidden">
                {isActive && (
                  <motion.span
                    layoutId="slide-rail-indicator"
                    transition={{type: 'spring', stiffness: 420, damping: 32}}
                    className="absolute inset-0 bg-[#EAC100]"
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => goToChapter(activeIndex + 1)}
        disabled={activeIndex === SLIDE_CHAPTERS.length - 1}
        aria-label="Siguiente diapositiva"
        className="w-7 h-7 flex items-center justify-center bg-[#092808]/85 text-[#EAC100] border border-[#EAC100]/35 hover:bg-[#092808] disabled:opacity-35 transition-opacity backdrop-blur-xs"
      >
        <ChevronDown className="w-4 h-4" aria-hidden="true" />
      </button>
    </aside>
  );
};
