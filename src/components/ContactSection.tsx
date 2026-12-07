import React from 'react';
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {COMPANY_CONFIG} from '../data/companyConfig';
import {SlideReveal, SlideStaggerGrid, SlideStaggerItem} from './MotionPrimitives';

export const ContactSection: React.FC = () => {
  const primaryWhatsapp =
    COMPANY_CONFIG.contact.phones.find((p) => 'whatsappHref' in p && p.whatsappHref)
      ?.whatsappHref || 'https://wa.me/51989911414';

  return (
    <section
      id="contacto"
      data-scroll-section="contacto"
      aria-labelledby="contacto-heading"
      className="bg-[#174B14] text-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto space-y-8 sm:space-y-10">
        <SlideReveal
          direction="left"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#EAC100]">
              Contacto Comercial · PRODENPEX <span className="normal-case">s.a.c.</span>
            </p>
            <h2
              id="contacto-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-[0.93] text-balance"
            >
              CONTACTO{' '}
              <span className="text-[#EAC100]">COMERCIAL.</span>
            </h2>
            <p className="text-base text-white/90 leading-relaxed max-w-xl">
              {COMPANY_CONFIG.contact.directNotice}
            </p>
          </div>

          <a
            href={primaryWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 rounded-full bg-[#EAC100] text-[#174B14] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md hover:bg-[#f6cf1a] transition-all duration-200 whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Escribir por WhatsApp</span>
          </a>
        </SlideReveal>

        <SlideStaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {/* Card 1: Planta Industrial */}
          <SlideStaggerItem className="flex">
            <div className="w-full bg-[#FAF7EB] text-[#174B14] rounded-3xl border border-white/15 p-6 sm:p-7 shadow-xl flex flex-col justify-between gap-6">
              <div className="space-y-5 flex-1">
                <div className="flex items-center gap-3.5 pb-4 border-b border-[#174B14]/10 min-h-[72px]">
                  <div
                    className="w-11 h-11 rounded-2xl bg-[#174B14] text-[#EAC100] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                      Huayopata · La Convención
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#174B14] leading-none mt-1">
                      Planta Industrial
                    </h3>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="font-bold text-base text-[#174B14]">
                    {COMPANY_CONFIG.location.placeName}
                  </p>
                  <p className="text-sm sm:text-base text-[#174B14]/85 leading-relaxed">
                    {COMPANY_CONFIG.location.address}
                  </p>
                </div>
              </div>

              <a
                href={COMPANY_CONFIG.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full pt-4 border-t border-[#174B14]/10 inline-flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-[#246E12] hover:text-[#174B14] transition-colors"
              >
                <span>Ver ubicación en Google Maps</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </SlideStaggerItem>

          {/* Card 2: Correo Corporativo */}
          <SlideStaggerItem className="flex">
            <div className="w-full bg-[#FAF7EB] text-[#174B14] rounded-3xl border border-white/15 p-6 sm:p-7 shadow-xl flex flex-col justify-between gap-6">
              <div className="space-y-5 flex-1">
                <div className="flex items-center gap-3.5 pb-4 border-b border-[#174B14]/10 min-h-[72px]">
                  <div
                    className="w-11 h-11 rounded-2xl bg-[#174B14] text-[#EAC100] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                      Canal Digital
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#174B14] leading-none mt-1">
                      Correo Corporativo
                    </h3>
                  </div>
                </div>

                <div className="space-y-2">
                  {COMPANY_CONFIG.contact.emails.map((em) => (
                    <div key={em.address} className="space-y-1.5">
                      <p className="font-bold text-base sm:text-lg text-[#174B14] break-all">
                        {em.address}
                      </p>
                      <p className="text-sm text-[#174B14]/80">{em.area}</p>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={`mailto:${COMPANY_CONFIG.contact.emails[0]?.address || 'prodenpexperu@gmail.com'}`}
                className="w-full pt-4 border-t border-[#174B14]/10 inline-flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-[#246E12] hover:text-[#174B14] transition-colors"
              >
                <span>Enviar correo electrónico</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </SlideStaggerItem>

          {/* Card 3: Teléfonos Comerciales */}
          <SlideStaggerItem className="flex">
            <div className="w-full bg-[#FAF7EB] text-[#174B14] rounded-3xl border border-white/15 p-6 sm:p-7 shadow-xl flex flex-col justify-between gap-6">
              <div className="space-y-5 flex-1">
                <div className="flex items-center gap-3.5 pb-4 border-b border-[#174B14]/10 min-h-[72px]">
                  <div
                    className="w-11 h-11 rounded-2xl bg-[#174B14] text-[#EAC100] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                      Líneas Directas
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#174B14] leading-none mt-1">
                      Teléfonos Comerciales
                    </h3>
                  </div>
                </div>

                <div className="space-y-2 tabular-nums">
                  {COMPANY_CONFIG.contact.phones.map((ph) => (
                    <div
                      key={ph.number}
                      className="flex items-center justify-between gap-3 min-h-[44px] py-1.5 border-b border-[#174B14]/10 last:border-b-0"
                    >
                      <a
                        href={`tel:${ph.number.replace(/\s+/g, '')}`}
                        className="font-bold text-base sm:text-lg text-[#174B14] hover:text-[#246E12] whitespace-nowrap"
                      >
                        {ph.number}
                      </a>
                      {'whatsappHref' in ph && ph.whatsappHref ? (
                        <a
                          href={primaryWhatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Atención por WhatsApp al ${ph.number}`}
                          className="inline-flex items-center gap-1.5 min-h-[34px] px-3.5 py-1 rounded-full text-xs font-bold bg-[#174B14] text-[#EAC100] hover:bg-[#246E12] hover:text-white transition-all whitespace-nowrap shrink-0"
                        >
                          <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                      ) : (
                        <span className="text-xs font-semibold text-[#174B14]/70 whitespace-nowrap">
                          Llamada directa
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={primaryWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full pt-4 border-t border-[#174B14]/10 inline-flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-[#246E12] hover:text-[#174B14] transition-colors"
              >
                <span>Solicitar cotización mayorista</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </SlideStaggerItem>
        </SlideStaggerGrid>
      </div>
    </section>
  );
};
