import React from 'react';
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {COMPANY_CONFIG} from '../data/companyConfig';
import {assetUrl} from '../seo';
import {SlideReveal} from './MotionPrimitives';

export const ContactSection: React.FC = () => {
  const primaryWhatsapp =
    COMPANY_CONFIG.contact.phones.find((p) => 'whatsappHref' in p && p.whatsappHref)
      ?.whatsappHref || 'https://wa.me/51989911414';

  return (
    <section
      id="contacto"
      data-scroll-section="contacto"
      aria-labelledby="contacto-heading"
      className="bg-[#174B14] text-white py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto space-y-6 sm:space-y-8">
        <SlideReveal direction="left" className="max-w-2xl space-y-2.5">
          <p className="text-xs sm:text-[13px] font-bold uppercase tracking-widest text-[#EAC100]">
            Contacto Comercial · PRODENPEX
          </p>
          <h2
            id="contacto-heading"
            className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-[0.95] text-balance"
          >
            CONTACTO
            <br />
            <span className="text-[#EAC100]">COMERCIAL.</span>
          </h2>
          <p className="text-base text-white/90 leading-relaxed">
            {COMPANY_CONFIG.contact.directNotice}
          </p>
        </SlideReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left 8 Cols: Direct Plant, Phone/WhatsApp & Single Corporate Email */}
          <SlideReveal
            direction="left"
            className="lg:col-span-8 bg-[#FAF7EB] text-[#174B14] p-6 sm:p-8 rounded-3xl border border-[#174B14]/10 shadow-xl flex flex-col justify-between gap-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-[#174B14]/10">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#246E12] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                    Planta industrial
                  </p>
                  <p className="text-base font-medium text-[#174B14] mt-1.5 leading-relaxed">
                    {COMPANY_CONFIG.location.placeName} — {COMPANY_CONFIG.location.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#246E12] shrink-0 mt-1" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                    Correo corporativo
                  </p>
                  <div className="mt-1.5 space-y-1 text-base text-[#174B14]">
                    {COMPANY_CONFIG.contact.emails.map((em) => (
                      <div key={em.address} className="flex flex-col gap-0.5">
                        <a
                          href={`mailto:${em.address}`}
                          className="font-semibold text-[#174B14] hover:text-[#246E12] underline break-all"
                        >
                          {em.address}
                        </a>
                        <span className="text-xs text-[#174B14]/75">{em.area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone className="w-5 h-5 text-[#246E12] shrink-0 mt-1" aria-hidden="true" />
              <div className="flex-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                  Teléfonos comerciales
                </p>
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-base tabular-nums text-[#174B14]">
                  {COMPANY_CONFIG.contact.phones.map((ph) => (
                    <div
                      key={ph.number}
                      className="flex flex-wrap items-center justify-between gap-2.5 bg-white/80 rounded-2xl px-4 py-2.5 border border-[#174B14]/10"
                    >
                      <a
                        href={`tel:${ph.number.replace(/\s+/g, '')}`}
                        className="font-semibold hover:text-[#246E12] min-h-[36px] inline-flex items-center"
                      >
                        {ph.number}
                      </a>
                      {'whatsappHref' in ph && ph.whatsappHref && (
                        <a
                          href={primaryWhatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Atención por WhatsApp al ${ph.number}`}
                          className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1 rounded-full text-xs font-bold bg-[#174B14] text-[#EAC100] hover:bg-[#246E12] hover:text-white transition-all"
                        >
                          <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SlideReveal>

          {/* Right 4 Cols: ISO 9001:2015 Quality Certification Card */}
          <SlideReveal
            direction="right"
            className="lg:col-span-4 bg-[#10360E]/65 border border-white/15 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between items-start gap-6"
          >
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#EAC100]">
                {COMPANY_CONFIG.iso9001.standard}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white leading-tight">
                {COMPANY_CONFIG.iso9001.title}
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                {COMPANY_CONFIG.legalName} — {COMPANY_CONFIG.location.placeName}
              </p>
            </div>

            <div
              aria-label={`${COMPANY_CONFIG.iso9001.standard} — ${COMPANY_CONFIG.iso9001.title}`}
              className="relative inline-flex items-center justify-center overflow-hidden rounded-2xl px-6 py-4 bg-[linear-gradient(135deg,#f8fafc_0%,#d1d5db_24%,#e5e7eb_46%,#ffffff_60%,#9ca3af_84%,#e2e8f0_100%)] border border-white/85 ring-1 ring-white/30 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.45),inset_0_1px_2px_rgba(255,255,255,0.95)] hover:scale-[1.02] transition-transform duration-300"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(112deg,transparent_22%,rgba(255,255,255,0.72)_42%,rgba(255,255,255,0.18)_50%,transparent_68%)]"
              />
              <img
                src={assetUrl('/assets/optimized/iso-sticker.webp')}
                alt="Certificación ISO 9001:2015"
                width={200}
                height={78}
                loading="lazy"
                decoding="async"
                className="relative z-10 h-16 sm:h-[72px] w-auto object-contain mix-blend-multiply drop-shadow-[0_1px_1px_rgba(255,255,255,0.65)]"
                referrerPolicy="no-referrer"
              />
            </div>
          </SlideReveal>
        </div>
      </div>
    </section>
  );
};
