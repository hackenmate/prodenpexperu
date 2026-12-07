import React, {useCallback, useState} from 'react';
import {assetUrl} from '../seo';
import {ImageLightbox} from './ImageLightbox';
import {SlideReveal} from './MotionPrimitives';

const CERTIFICATE_IMAGE = '/assets/aistudio/image_b542c3cc.png';
const CERTIFICATE_ALT = 'Certificado oficial ISO 9001:2015 emitido por SMC para PRODENPEX s.a.c.';

export const CertificationsCarouselSection: React.FC = () => {
  const [isZoomed, setIsZoomed] = useState(false);
  const handleCloseZoom = useCallback(() => setIsZoomed(false), []);

  return (
    <section
      id="certificaciones"
      data-scroll-section="certificaciones"
      aria-labelledby="certificaciones-heading"
      className="bg-[#FAF7EB] text-[#174B14] py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10 border-t border-[#174B14]/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col items-center gap-8 sm:gap-10">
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
            className="block w-full rounded-xl bg-white border border-[#174B14]/20 p-2.5 sm:p-3 hover:border-[#246E12] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B14] transition-[transform,border-color] duration-200 cursor-zoom-in"
          >
            <img
              src={assetUrl(CERTIFICATE_IMAGE)}
              alt={CERTIFICATE_ALT}
              width={1448}
              height={1086}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain rounded-lg"
            />
          </button>
        </SlideReveal>
      </div>

      <ImageLightbox
        isOpen={isZoomed}
        src={CERTIFICATE_IMAGE}
        alt={CERTIFICATE_ALT}
        ariaLabel="Certificado ISO 9001 ampliado"
        maxWidthClass="max-w-5xl"
        onClose={handleCloseZoom}
      />
    </section>
  );
};
