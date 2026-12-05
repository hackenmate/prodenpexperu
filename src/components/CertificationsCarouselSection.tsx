import React, {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {assetUrl} from '../seo';
import {SLIDE_EASE, SlideReveal} from './MotionPrimitives';

const CERTIFICATE_IMAGE = '/assets/aistudio/image_b542c3cc.png';
const CERTIFICATE_ALT = 'Certificado oficial ISO 9001:2015 emitido por SMC para PRODENPEX';

export const CertificationsCarouselSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (!isZoomed) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsZoomed(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isZoomed]);

  return (
    <section
      id="certificaciones"
      data-scroll-section="certificaciones"
      aria-labelledby="certificaciones-heading"
      className="bg-[#FAF7EB] text-[#174B14] py-12 sm:py-16 px-4 sm:px-6 md:px-10 border-t border-[#174B14]/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col items-center gap-6 sm:gap-8">
        <SlideReveal direction="up" className="text-center">
          <h2
            id="certificaciones-heading"
            className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[#174B14] leading-[0.95] text-balance"
          >
            CERTIFICADO <span className="text-[#246E12]">ISO 9001</span>
          </h2>
        </SlideReveal>

        <SlideReveal direction="up" className="w-full max-w-[280px] sm:max-w-[340px] mx-auto">
          <button
            type="button"
            onClick={() => setIsZoomed(true)}
            aria-label="Ampliar Certificado ISO 9001"
            className="block w-full rounded-2xl bg-white border border-[#174B14]/12 p-2.5 sm:p-3 shadow-md hover:shadow-xl hover:border-[#246E12]/40 transition-all duration-200 cursor-zoom-in"
          >
            <img
              src={assetUrl(CERTIFICATE_IMAGE)}
              alt={CERTIFICATE_ALT}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain rounded-xl"
            />
          </button>
        </SlideReveal>
      </div>

      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            onClick={() => setIsZoomed(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Certificado ISO 9001 ampliado"
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          >
            <motion.img
              initial={prefersReducedMotion ? false : {opacity: 0, scale: 0.94}}
              animate={{opacity: 1, scale: 1}}
              exit={prefersReducedMotion ? undefined : {opacity: 0, scale: 0.96}}
              transition={{duration: 0.2, ease: SLIDE_EASE}}
              src={assetUrl(CERTIFICATE_IMAGE)}
              alt={CERTIFICATE_ALT}
              onClick={() => setIsZoomed(false)}
              referrerPolicy="no-referrer"
              className="max-w-5xl w-full max-h-[90svh] object-contain rounded-2xl shadow-2xl cursor-zoom-out"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
