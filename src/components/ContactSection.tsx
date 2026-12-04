import React, {useState} from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {COMPANY_CONFIG} from '../data/companyConfig';
import {assetUrl, isStaticHosting} from '../seo';
import type {ContactInquiry} from '../types';
import {SlideReveal} from './MotionPrimitives';

const PRODUCT_INTEREST_OPTIONS: ContactInquiry['productInterest'][] = [
  'Línea de té verde (a granel)',
  'Línea de té negro (a granel)',
  'Ambas líneas (a granel)',
];

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactInquiry>({
    name: '',
    company: '',
    email: '',
    phone: '',
    productInterest: 'Ambas líneas (a granel)',
    estimatedQuantity: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const primaryWhatsapp =
    COMPANY_CONFIG.contact.phones.find((p) => 'whatsappHref' in p && p.whatsappHref)
      ?.whatsappHref || 'https://wa.me/51989911414';

  const buildWhatsappInquiryUrl = () => {
    const summary = [
      'Hola PRODENPEX, envío solicitud comercial:',
      `Nombre: ${formData.name || 'No indicado'}`,
      `Empresa: ${formData.company || 'Comprador mayorista'}`,
      `Producto: ${formData.productInterest}`,
      `Cantidad estimada: ${formData.estimatedQuantity || 'Por definir'}`,
      `Mensaje: ${formData.message || 'Solicito cotización en sacos a granel.'}`,
    ].join('\n');
    return `https://wa.me/51989911414?text=${encodeURIComponent(summary)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);

    if (formData.name.trim().length < 2) {
      setSubmitStatus({
        type: 'error',
        text: 'Por favor ingresa tu nombre completo.',
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setSubmitStatus({
        type: 'error',
        text: 'Por favor ingresa un correo electrónico válido.',
      });
      return;
    }
    if (formData.message.trim().length < 5) {
      setSubmitStatus({
        type: 'error',
        text: 'Indícanos brevemente el destino o volumen estimado de tu solicitud.',
      });
      return;
    }

    setSubmitting(true);
    try {
      if (isStaticHosting()) {
        setSubmitStatus({
          type: 'success',
          text: 'Solicitud preparada. Puedes enviarla directamente por WhatsApp o correo comercial.',
        });
        return;
      }

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(formData),
      });
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) {
        setSubmitStatus({
          type: 'success',
          text: 'Solicitud preparada. Puedes enviarla directamente por WhatsApp o correo comercial.',
        });
        return;
      }
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitStatus({
          type: 'error',
          text:
            typeof json?.error === 'string'
              ? json.error
              : 'No se pudo registrar la consulta. Inténtalo nuevamente o contáctanos por WhatsApp.',
        });
        return;
      }

      setSubmitStatus({
        type: 'success',
        text: 'Solicitud comercial registrada correctamente. Nuestro equipo de ventas se comunicará contigo.',
      });
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        productInterest: 'Ambas líneas (a granel)',
        estimatedQuantity: '',
        message: '',
      });
    } catch {
      setSubmitStatus({
        type: 'error',
        text: 'No fue posible conectar con el servidor. Utiliza el enlace directo de WhatsApp o correo.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contacto"
      data-scroll-section="contacto"
      aria-labelledby="contacto-heading"
      className="bg-[#174B14] text-white py-12 md:py-16 px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto space-y-8">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Soft Rounded B2B Inquiry Form */}
          <SlideReveal
            direction="left"
            className="lg:col-span-7 bg-[#FAF7EB] text-[#174B14] p-6 sm:p-8 rounded-3xl border border-[#174B14]/10 shadow-xl"
          >
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#174B14]">
              Solicitar cotización en sacos a granel
            </h3>
            <p className="text-sm text-[#174B14]/80 mt-1 mb-6">
              Completa el formulario para atender pedidos de té verde o té negro marca Té MAR.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#174B14] mb-1.5"
                  >
                    Nombre y apellido *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({...prev, name: e.target.value}))}
                    placeholder="Ej. Carlos Mendoza"
                    className="w-full min-h-[44px] rounded-xl bg-white border border-[#174B14]/20 px-4 py-2.5 text-base text-[#174B14] placeholder:text-[#174B14]/45 focus:outline-none focus:ring-2 focus:ring-[#246E12]/25 focus:border-[#246E12]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-company"
                    className="block text-xs font-bold uppercase tracking-wider text-[#174B14] mb-1.5"
                  >
                    Empresa o distribuidora
                  </label>
                  <input
                    id="inq-company"
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData((prev) => ({...prev, company: e.target.value}))}
                    placeholder="Ej. Alimentos del Sur S.A.C."
                    className="w-full min-h-[44px] rounded-xl bg-white border border-[#174B14]/20 px-4 py-2.5 text-base text-[#174B14] placeholder:text-[#174B14]/45 focus:outline-none focus:ring-2 focus:ring-[#246E12]/25 focus:border-[#246E12]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inq-email"
                    className="block text-xs font-bold uppercase tracking-wider text-[#174B14] mb-1.5"
                  >
                    Correo electrónico *
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({...prev, email: e.target.value}))}
                    placeholder="compras@empresa.com"
                    className="w-full min-h-[44px] rounded-xl bg-white border border-[#174B14]/20 px-4 py-2.5 text-base text-[#174B14] placeholder:text-[#174B14]/45 focus:outline-none focus:ring-2 focus:ring-[#246E12]/25 focus:border-[#246E12]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-[#174B14] mb-1.5"
                  >
                    Teléfono / WhatsApp
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({...prev, phone: e.target.value}))}
                    placeholder="+51 999 000 000"
                    className="w-full min-h-[44px] rounded-xl bg-white border border-[#174B14]/20 px-4 py-2.5 text-base text-[#174B14] placeholder:text-[#174B14]/45 focus:outline-none focus:ring-2 focus:ring-[#246E12]/25 focus:border-[#246E12]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inq-product"
                    className="block text-xs font-bold uppercase tracking-wider text-[#174B14] mb-1.5"
                  >
                    Línea de interés (en sacos)
                  </label>
                  <select
                    id="inq-product"
                    value={formData.productInterest}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        productInterest: e.target.value as ContactInquiry['productInterest'],
                      }))
                    }
                    className="w-full min-h-[44px] rounded-xl bg-white border border-[#174B14]/20 px-4 py-2.5 text-base text-[#174B14] focus:outline-none focus:ring-2 focus:ring-[#246E12]/25 focus:border-[#246E12]"
                  >
                    {PRODUCT_INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq-qty"
                    className="block text-xs font-bold uppercase tracking-wider text-[#174B14] mb-1.5"
                  >
                    Cantidad estimada (kg / sacos)
                  </label>
                  <input
                    id="inq-qty"
                    type="text"
                    value={formData.estimatedQuantity}
                    onChange={(e) =>
                      setFormData((prev) => ({...prev, estimatedQuantity: e.target.value}))
                    }
                    placeholder="Ej. 500 kg o 20 sacos"
                    className="w-full min-h-[44px] rounded-xl bg-white border border-[#174B14]/20 px-4 py-2.5 text-base text-[#174B14] placeholder:text-[#174B14]/45 focus:outline-none focus:ring-2 focus:ring-[#246E12]/25 focus:border-[#246E12]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq-msg"
                  className="block text-xs font-bold uppercase tracking-wider text-[#174B14] mb-1.5"
                >
                  Mensaje o detalle del pedido *
                </label>
                <textarea
                  id="inq-msg"
                  rows={3}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({...prev, message: e.target.value}))}
                  placeholder="Indícanos ciudad de destino, frecuencia de compra o consultas técnicas."
                  className="w-full rounded-xl bg-white border border-[#174B14]/20 px-4 py-2.5 text-base text-[#174B14] placeholder:text-[#174B14]/45 focus:outline-none focus:ring-2 focus:ring-[#246E12]/25 focus:border-[#246E12]"
                />
              </div>

              {submitStatus && (
                <div
                  role="status"
                  className={`p-4 rounded-2xl text-sm font-medium border flex items-start gap-2.5 ${
                    submitStatus.type === 'success'
                      ? 'bg-[#246E12]/10 border-[#246E12]/30 text-[#174B14]'
                      : 'bg-red-50 border-red-300 text-red-900'
                  }`}
                >
                  {submitStatus.type === 'success' && (
                    <CheckCircle2 className="w-5 h-5 text-[#246E12] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <span>{submitStatus.text}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-[#174B14] text-[#EAC100] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-sm hover:bg-[#246E12] hover:text-white disabled:opacity-60 transition-all duration-200 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{submitting ? 'Enviando...' : 'Enviar solicitud'}</span>
                </button>

                <a
                  href={buildWhatsappInquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-full bg-[#EAC100] text-[#174B14] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-sm hover:bg-[#f6cf1a] transition-all duration-200"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enviar por WhatsApp</span>
                </a>
              </div>
            </form>
          </SlideReveal>

          {/* Right 5 Cols: Soft Rounded Direct Channels + Aligned ISO 9001:2015 Card */}
          <SlideReveal direction="right" className="lg:col-span-5 space-y-6">
            <div className="bg-[#FAF7EB] text-[#174B14] p-6 sm:p-7 rounded-3xl border border-[#174B14]/10 space-y-5 shadow-xl">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#246E12] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                    Planta industrial
                  </p>
                  <p className="text-base font-medium text-[#174B14] mt-1 leading-relaxed">
                    {COMPANY_CONFIG.location.placeName} — {COMPANY_CONFIG.location.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#174B14]/10">
                <Phone className="w-5 h-5 text-[#246E12] shrink-0 mt-1" aria-hidden="true" />
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                    Teléfonos comerciales
                  </p>
                  <div className="mt-2 space-y-2 text-base tabular-nums text-[#174B14]">
                    {COMPANY_CONFIG.contact.phones.map((ph) => (
                      <div key={ph.number} className="flex flex-wrap items-center justify-between gap-2">
                        <a href={`tel:${ph.number.replace(/\s+/g, '')}`} className="font-semibold hover:text-[#246E12]">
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

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#174B14]/10">
                <Mail className="w-5 h-5 text-[#246E12] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                    Correos corporativos
                  </p>
                  <div className="mt-2 space-y-2 text-base text-[#174B14]">
                    {COMPANY_CONFIG.contact.emails.map((em) => (
                      <div key={em.address}>
                        <a
                          href={`mailto:${em.address}`}
                          className="font-semibold text-[#174B14] hover:text-[#246E12] underline"
                        >
                          {em.address}
                        </a>
                        <span className="text-xs text-[#174B14]/75 ml-2">({em.area})</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-1 flex justify-start">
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
            </div>
          </SlideReveal>
        </div>
      </div>
    </section>
  );
};
