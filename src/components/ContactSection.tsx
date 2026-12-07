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
import {TeaButton} from './TeaButton';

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
          <h2
            id="contacto-heading"
            className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-[0.93] text-balance"
          >
            CONTACTO <span className="text-[#EAC100]">COMERCIAL.</span>
          </h2>

          <p className="text-base text-white/95 leading-relaxed max-w-xl">
            {COMPANY_CONFIG.contact.directNotice}
          </p>
        </SlideReveal>

        {/* Tier 1: Wide Highlighted Plant & Direct Quote Banner (breaks symmetric 3-card clone) */}
        <SlideReveal direction="up">
          <div className="bg-[#FAF7EB] text-[#174B14] rounded-2xl border border-[#EAC100]/40 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div
                className="w-12 h-12 rounded-xl bg-[#174B14] text-[#EAC100] flex items-center justify-center shrink-0 mt-0.5"
                aria-hidden="true"
              >
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                  Planta Industrial en Huayopata, La Convención
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#174B14] leading-tight">
                  {COMPANY_CONFIG.location.placeName}
                </h3>
                <p className="text-sm sm:text-base text-[#174B14]/90 leading-relaxed">
                  {COMPANY_CONFIG.location.address}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <TeaButton
                href={primaryWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                surface="light"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Cotizar por WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </TeaButton>

              <TeaButton
                href={COMPANY_CONFIG.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                surface="light"
              >
                <span>Ver ubicación en Google Maps</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </TeaButton>
            </div>
          </div>
        </SlideReveal>

        {/* Tier 2: Asymmetric 5:7 Dark-Surface Direct Channels */}
        <SlideStaggerGrid className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          <SlideStaggerItem className="md:col-span-5 flex">
            <div className="w-full bg-[#10360E] text-white rounded-xl border border-white/20 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-5 flex-1">
                <div className="flex items-center gap-3.5 pb-4 border-b border-white/15">
                  <div
                    className="w-11 h-11 rounded-xl bg-[#174B14] border border-[#EAC100]/40 text-[#EAC100] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#EAC100]">
                      Canal Digital
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-white leading-none mt-1">
                      Correo Corporativo
                    </h3>
                  </div>
                </div>

                <div className="space-y-2">
                  {COMPANY_CONFIG.contact.emails.map((em) => (
                    <div key={em.address} className="space-y-1.5">
                      <p className="font-bold text-base sm:text-lg text-white break-all">
                        {em.address}
                      </p>
                      <p className="text-sm text-white/85">{em.area}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/15">
                <TeaButton
                  href={`mailto:${COMPANY_CONFIG.contact.emails[0]?.address || 'prodenpexperu@gmail.com'}`}
                  variant="secondary"
                  surface="dark"
                  className="w-full justify-between"
                >
                  <span>Escribir al correo comercial</span>
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                </TeaButton>
              </div>
            </div>
          </SlideStaggerItem>

          <SlideStaggerItem className="md:col-span-7 flex">
            <div className="w-full bg-[#10360E] text-white rounded-xl border border-white/20 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-5 flex-1">
                <div className="flex items-center gap-3.5 pb-4 border-b border-white/15">
                  <div
                    className="w-11 h-11 rounded-xl bg-[#174B14] border border-[#EAC100]/40 text-[#EAC100] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#EAC100]">
                      Líneas Directas
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-white leading-none mt-1">
                      Teléfonos Comerciales
                    </h3>
                  </div>
                </div>

                <div className="space-y-2 tabular-nums">
                  {COMPANY_CONFIG.contact.phones.map((ph) => (
                    <div
                      key={ph.number}
                      className="flex flex-wrap items-center justify-between gap-3 min-h-[48px] py-2 border-b border-white/15 last:border-b-0"
                    >
                      <a
                        href={`tel:${ph.number.replace(/\s+/g, '')}`}
                        className="min-h-[44px] inline-flex items-center font-bold text-base sm:text-lg text-white hover:text-[#EAC100] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] rounded px-1 whitespace-nowrap"
                      >
                        {ph.number}
                      </a>
                      {'whatsappHref' in ph && ph.whatsappHref ? (
                        <TeaButton
                          href={primaryWhatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="whatsapp"
                          surface="dark"
                          aria-label={`Cotizar por WhatsApp al ${ph.number}`}
                        >
                          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Cotizar por WhatsApp</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </TeaButton>
                      ) : (
                        <span className="text-xs sm:text-sm font-semibold text-white/85 whitespace-nowrap">
                          Llamada directa
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <p className="pt-4 border-t border-white/15 text-sm text-white/85">
                Coordinación de lotes a granel en sacos directo desde Sector Yanayaco Chico s/n, Huayopata.
              </p>
            </div>
          </SlideStaggerItem>
        </SlideStaggerGrid>
      </div>
    </section>
  );
};
