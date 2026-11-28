import React, {useEffect, useState} from 'react';
import {
  Building2,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {COMPANY_CONFIG} from '../data/companyConfig';
import {isStaticHosting} from '../seo';
import {InquiryPurpose} from '../types';
import {FichaToggleButton, SLIDE_EASE, SlideReveal} from './MotionPrimitives';

interface ContactSectionProps {
  prefilledPurpose?: InquiryPurpose;
  prefilledProduct?: string;
  prefilledMarket?: string;
}

const INQUIRY_PURPOSES: InquiryPurpose[] = [
  'Solicitar cotización',
  'Consultar por ventas mayoristas',
  'Consultar por distribución',
  'Contacto comercial',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  prefilledPurpose,
  prefilledProduct,
  prefilledMarket,
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [market, setMarket] = useState(prefilledMarket || 'Perú');
  const [purpose, setPurpose] = useState<InquiryPurpose>(
    prefilledPurpose || 'Solicitar cotización'
  );
  const [productInterest, setProductInterest] = useState(
    prefilledProduct || 'Línea de té verde'
  );
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const [staticMailtoFallback, setStaticMailtoFallback] = useState<string | null>(null);
  const [showLegalFicha, setShowLegalFicha] = useState(false);

  useEffect(() => {
    if (prefilledPurpose) setPurpose(prefilledPurpose);
  }, [prefilledPurpose]);

  useEffect(() => {
    if (prefilledProduct) setProductInterest(prefilledProduct);
  }, [prefilledProduct]);

  useEffect(() => {
    if (prefilledMarket) setMarket(prefilledMarket);
  }, [prefilledMarket]);

  const buildMailtoHref = () => {
    const primaryEmail = COMPANY_CONFIG.contact.emails[0]?.address || 'ventas@prodenpexperu.com';
    const subject = `[${purpose}] ${productInterest} - ${company.trim() || name.trim()}`;
    const body = [
      `Nombre: ${name.trim()}`,
      `Empresa: ${company.trim() || 'Particular'}`,
      `Correo: ${email.trim()}`,
      `Teléfono: ${phone.trim() || 'No indicado'}`,
      `Mercado / País: ${market.trim() || 'Perú'}`,
      `Motivo: ${purpose}`,
      `Línea / Producto: ${productInterest}`,
      '',
      `Mensaje:`,
      message.trim() || 'Solicitud de información comercial.',
    ].join('\n');
    return `mailto:${primaryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmittedSuccess(false);
    setStaticMailtoFallback(null);

    if (!name.trim() || !email.includes('@')) {
      setErrorMsg('Por favor ingresa tu nombre y un correo electrónico válido.');
      return;
    }

    if (isStaticHosting()) {
      setStaticMailtoFallback(buildMailtoHref());
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          market: market.trim(),
          purpose,
          productInterest,
          message: message.trim(),
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json') || res.status === 404 || res.status === 405) {
        setStaticMailtoFallback(buildMailtoHref());
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'No se pudo enviar tu consulta.');
      }
      setSubmittedSuccess(true);
      setName('');
      setCompany('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setStaticMailtoFallback(buildMailtoHref());
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="bg-[#FAF7EB] py-8 md:py-10 px-6 md:px-10 border-t border-[#0B2909]/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 5 columns: Centralized Enterprise Contact Information */}
        <SlideReveal direction="left" className="lg:col-span-5 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1E5D0C]">
              Contacto Empresarial · PRODENPEX
            </p>
            <h2
              id="contacto-heading"
              className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-[#0B2909] leading-[0.95] mt-2 text-balance"
            >
              CONTACTO
              <br />
              <span className="text-[#1E5D0C]">COMERCIAL.</span>
            </h2>
            <p className="text-sm text-[#0B2909]/75 mt-3 max-w-sm">
              Cotizaciones, distribución y ventas mayoristas desde Huayopata, Cusco.
            </p>
          </div>

          <div className="bg-white border border-[#0B2909]/12 p-6 space-y-5 shadow-xs">
            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[#1E5D0C] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#092808]">
                  Planta industrial
                </p>
                <p className="text-sm text-[#0B2909]/85 mt-0.5 leading-relaxed">
                  {COMPANY_CONFIG.location.placeName} — {COMPANY_CONFIG.location.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-4 border-t border-[#0B2909]/10">
              <Phone className="w-5 h-5 text-[#1E5D0C] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#092808]">
                  Teléfonos publicados (referencia histórica)
                </p>
                <div className="mt-1 space-y-1.5 text-sm tabular-nums text-[#0B2909]/85">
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

            <div className="flex items-start gap-3.5 pt-4 border-t border-[#0B2909]/10">
              <Building2 className="w-5 h-5 text-[#1E5D0C] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#092808]">
                  Registro histórico
                </p>
                <p className="text-sm font-semibold text-[#0B2909] mt-0.5 tabular-nums">
                  RUC {COMPANY_CONFIG.historicalRuc.value}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#0B2909]/10">
              <FichaToggleButton
                isOpen={showLegalFicha}
                onToggle={() => setShowLegalFicha((prev) => !prev)}
                openLabel="Ver más"
                closeLabel="Ver menos"
                variant="link-green"
                showIcon={false}
                className="border-b-0 pb-0"
              />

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

        {/* Right 7 columns: Commercial Inquiry & Quotation Form */}
        <SlideReveal
          direction="right"
          className="lg:col-span-7 bg-white border border-[#0B2909]/15 p-6 md:p-8 shadow-sm"
        >
          <div className="pb-4 border-b border-[#0B2909]/10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1E5D0C]">
              Formulario de Atención Comercial
            </p>
            <h3 className="font-display text-3xl font-bold uppercase text-[#092808] mt-1">
              Envía tu consulta a PRODENPEX
            </h3>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#0B2909]/80 mb-1.5">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre y apellido"
                  className="w-full border border-[#0B2909]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1E5D0C] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#0B2909]/80 mb-1.5">
                  Empresa o comercio
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Autoservicio, hotel, distribuidora..."
                  className="w-full border border-[#0B2909]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1E5D0C] transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#0B2909]/80 mb-1.5">
                  Correo electrónico *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="correo@empresa.com"
                  className="w-full border border-[#0B2909]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1E5D0C] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#0B2909]/80 mb-1.5">
                  Teléfono de contacto
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+51 ..."
                  className="w-full border border-[#0B2909]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1E5D0C] transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#0B2909]/80 mb-1.5">
                  Tipo de consulta
                </label>
                <select
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value as InquiryPurpose)}
                  className="w-full border border-[#0B2909]/20 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#1E5D0C] transition-colors"
                >
                  {INQUIRY_PURPOSES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#0B2909]/80 mb-1.5">
                  Línea o producto
                </label>
                <input
                  type="text"
                  value={productInterest}
                  onChange={(e) => setProductInterest(e.target.value)}
                  placeholder="Té verde puro, té a granel..."
                  className="w-full border border-[#0B2909]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1E5D0C] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#0B2909]/80 mb-1.5">
                  Ciudad o mercado
                </label>
                <input
                  type="text"
                  value={market}
                  onChange={(e) => setMarket(e.target.value)}
                  placeholder="Cusco, Lima, EE. UU...."
                  className="w-full border border-[#0B2909]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1E5D0C] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#0B2909]/80 mb-1.5">
                Detalle de tu consulta
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Indícanos qué línea o presentación te interesa consultar, volumen estimado o canal comercial..."
                className="w-full border border-[#0B2909]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1E5D0C] transition-colors"
              />
            </div>

            <AnimatePresence>
              {errorMsg && (
                <motion.p
                  initial={{opacity: 0, y: -6}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -6}}
                  transition={{duration: 0.2, ease: SLIDE_EASE}}
                  className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5"
                >
                  {errorMsg}
                </motion.p>
              )}

              {submittedSuccess && (
                <motion.div
                  initial={{opacity: 0, y: -6}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -6}}
                  transition={{duration: 0.25, ease: SLIDE_EASE}}
                  className="flex items-start gap-2.5 text-sm text-[#092808] bg-[#EAC100]/25 border border-[#EAC100] px-4 py-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#1E5D0C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Consulta comercial enviada</p>
                    <p className="text-xs text-[#0B2909]/80 mt-0.5">
                      Registramos tu solicitud para confirmación de disponibilidad y respuesta del
                      equipo comercial.
                    </p>
                  </div>
                </motion.div>
              )}

              {staticMailtoFallback && (
                <motion.div
                  initial={{opacity: 0, y: -6}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -6}}
                  transition={{duration: 0.25, ease: SLIDE_EASE}}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#092808] bg-[#EAC100]/20 border border-[#EAC100] px-4 py-3"
                >
                  <div className="text-xs text-[#0B2909]/85">
                    <p className="font-semibold text-[#092808]">Envío directo por correo electrónico</p>
                    <p className="mt-0.5">
                      Este sitio opera actualmente en modo estático. Haz clic para enviar tu
                      consulta prellenada a nuestro correo comercial.
                    </p>
                  </div>
                  <a
                    href={staticMailtoFallback}
                    className="px-4 py-2 bg-[#092808] text-[#EAC100] text-xs font-bold uppercase tracking-wider hover:bg-[#1E5D0C] hover:text-white transition-colors whitespace-nowrap shrink-0 text-center"
                  >
                    Abrir correo
                  </a>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{y: -1}}
              whileTap={{scale: 0.98}}
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-7 py-3.5 bg-[#092808] text-[#EAC100] font-semibold text-sm hover:bg-[#1E5D0C] hover:text-white transition-colors inline-flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{submitting ? 'Enviando consulta...' : 'Enviar consulta comercial'}</span>
            </motion.button>
          </form>
        </SlideReveal>
      </div>
    </section>
  );
};
