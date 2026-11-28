import React, {useState} from 'react';
import {Building2, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {COMPANY_CONFIG} from '../data/companyConfig';
import {handleKeyActivate, SLIDE_EASE, SlideReveal} from './MotionPrimitives';

export const ContactSection: React.FC = () => {
  const [showLegalFicha, setShowLegalFicha] = useState(false);

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="bg-[#FAF7EB] py-8 md:py-10 px-6 md:px-10 border-t border-[#0B2909]/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <SlideReveal direction="left" className="lg:col-span-4 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#1E5D0C]">
            Contacto Empresarial · PRODENPEX
          </p>
          <h2
            id="contacto-heading"
            className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-[#0B2909] leading-[0.95] text-balance"
          >
            CONTACTO
            <br />
            <span className="text-[#1E5D0C]">COMERCIAL.</span>
          </h2>
          <p className="text-sm text-[#0B2909]/75 max-w-sm leading-relaxed">
            Canales directos de atención, distribución y ventas mayoristas desde Huayopata, Cusco.
          </p>
        </SlideReveal>

        <SlideReveal
          direction="right"
          className="lg:col-span-8 bg-white border border-[#0B2909]/12 p-6 md:p-8 shadow-xs"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[#1E5D0C] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#092808]">
                  Planta industrial
                </p>
                <p className="text-sm text-[#0B2909]/85 mt-1 leading-relaxed">
                  {COMPANY_CONFIG.location.placeName} — {COMPANY_CONFIG.location.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-4 md:pt-0 border-t md:border-t-0 border-[#0B2909]/10">
              <Phone className="w-5 h-5 text-[#1E5D0C] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#092808]">
                  Teléfonos publicados (referencia histórica)
                </p>
                <div className="mt-1.5 space-y-1.5 text-sm tabular-nums text-[#0B2909]/85">
                  {COMPANY_CONFIG.contact.phones.map((ph) => (
                    <div key={ph.number} className="flex flex-wrap items-center gap-2.5">
                      <span>{ph.number}</span>
                      {'whatsappHref' in ph && ph.whatsappHref && (
                        <a
                          href={ph.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Solicitar atención por WhatsApp al ${ph.number}`}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-[#1E5D0C]/10 text-[#1E5D0C] border border-[#1E5D0C]/25 hover:bg-[#1E5D0C] hover:text-white transition-colors"
                        >
                          <MessageCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-4 border-t border-[#0B2909]/10">
              <Mail className="w-5 h-5 text-[#1E5D0C] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#092808]">
                  Correos publicados (referencia histórica)
                </p>
                <div className="mt-1.5 space-y-1.5 text-sm text-[#0B2909]/85">
                  {COMPANY_CONFIG.contact.emails.map((em) => (
                    <div key={em.address}>
                      <a
                        href={`mailto:${em.address}`}
                        className="font-medium text-[#1E5D0C] hover:underline"
                      >
                        {em.address}
                      </a>
                      <span className="text-xs text-[#0B2909]/60 ml-2">({em.area})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div
              role="button"
              tabIndex={0}
              aria-expanded={showLegalFicha}
              onClick={() => setShowLegalFicha((prev) => !prev)}
              onKeyDown={(e) => handleKeyActivate(e, () => setShowLegalFicha((prev) => !prev))}
              className="pt-4 border-t border-[#0B2909]/10 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5D0C]"
            >
              <div className="flex items-start gap-3.5">
                <Building2 className="w-5 h-5 text-[#1E5D0C] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#092808]">
                    Registro histórico
                  </p>
                  <p className="text-sm font-semibold text-[#0B2909] mt-1 tabular-nums">
                    RUC {COMPANY_CONFIG.historicalRuc.value}
                  </p>
                </div>
              </div>

              <AnimatePresence>
                {showLegalFicha && (
                  <motion.div
                    initial={{opacity: 0, height: 0}}
                    animate={{opacity: 1, height: 'auto'}}
                    exit={{opacity: 0, height: 0}}
                    transition={{duration: 0.25, ease: SLIDE_EASE}}
                    className="overflow-hidden mt-3 space-y-1.5 text-xs text-[#0B2909]/75 leading-relaxed bg-[#FAF7EB] p-3 border border-[#0B2909]/10"
                  >
                    <p>{COMPANY_CONFIG.legalEntityNote}</p>
                    <p>{COMPANY_CONFIG.contact.publicVerificationNotice}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </SlideReveal>
      </div>
    </section>
  );
};
