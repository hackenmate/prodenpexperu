import React, {useEffect, useMemo, useRef, useState} from 'react';
import QRCode from 'qrcode';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Globe,
  Link2,
  Mail,
  QrCode,
  Share2,
} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {COMPANY_CONFIG} from '../data/companyConfig';
import {SEO_ROUTES} from '../data/seoRoutes';
import {assetUrl, getBasePath, withBasePath} from '../seo';
import {SLIDE_EASE, SlideReveal} from './MotionPrimitives';
import {TeaButton} from './TeaButton';

interface SharePageProps {
  onSelectRoute: (path: string, sectionId: string) => void;
  onOpenLogoZoom: () => void;
}

const SHARE_DESTINATIONS = SEO_ROUTES.filter((r) => r.indexable !== false).map((r) => ({
  path: r.path,
  sectionId: r.sectionId,
  label:
    r.path === '/'
      ? 'Portada principal — Fábrica de Té en Perú'
      : r.title.split('|')[0].trim(),
  description: r.description,
}));

export const SharePage: React.FC<SharePageProps> = ({onSelectRoute, onOpenLogoZoom}) => {
  const prefersReducedMotion = useReducedMotion();
  const currentOrigin = typeof window !== 'undefined' ? window.location.origin : '';
  const defaultCustomDomain =
    (import.meta.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '') ||
    'https://prodenpexperu.com';

  const [urlMode, setUrlMode] = useState<'current' | 'custom'>('current');
  const [customBaseUrl, setCustomBaseUrl] = useState<string>(defaultCustomDomain);
  const [selectedPath, setSelectedPath] = useState<string>('/');
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [qrSvg, setQrSvg] = useState<string>('');
  const [qrPngDataUrl, setQrPngDataUrl] = useState<string>('');

  const normalizedBaseUrl = useMemo(() => {
    if (urlMode === 'current') {
      return `${currentOrigin.replace(/\/+$/, '')}${getBasePath()}`;
    }
    const trimmed = customBaseUrl.trim().replace(/\/+$/, '');
    if (!trimmed) return `${currentOrigin.replace(/\/+$/, '')}${getBasePath()}`;
    return trimmed.startsWith('http://') || trimmed.startsWith('https://')
      ? trimmed
      : `https://${trimmed}`;
  }, [urlMode, customBaseUrl, currentOrigin]);

  const activeDest = useMemo(
    () => SHARE_DESTINATIONS.find((d) => d.path === selectedPath) || SHARE_DESTINATIONS[0],
    [selectedPath]
  );

  const shareUrl = `${normalizedBaseUrl}${activeDest.path}`;
  const shareMessage = `Te comparto la web oficial de PRODENPEX s.a.c. (Fábrica de té en Huayopata, Cusco, Perú): ${activeDest.label}`;

  useEffect(() => {
    let active = true;
    QRCode.toString(shareUrl, {
      type: 'svg',
      margin: 2,
      width: 220,
      color: {
        dark: '#174B14',
        light: '#FFFFFF',
      },
    })
      .then((svg) => {
        if (active) setQrSvg(svg);
      })
      .catch(() => {});

    QRCode.toDataURL(shareUrl, {
      margin: 2,
      width: 600,
      color: {
        dark: '#174B14',
        light: '#FFFFFF',
      },
    })
      .then((png) => {
        if (active) setQrPngDataUrl(png);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [shareUrl]);

  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const copyText = async (text: string) => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }
    if (copied) {
      setCopiedUrl(text);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedUrl(null), 2200);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      try {
        await navigator.share({
          title: `${activeDest.label} | ${COMPANY_CONFIG.tradeName}`,
          text: activeDest.description,
          url: shareUrl,
        });
      } catch {
        // User cancelled share sheet
      }
    } else {
      copyText(shareUrl);
    }
  };

  const handleDownloadSvg = () => {
    if (!qrSvg) return;
    const blob = new Blob([qrSvg], {type: 'image/svg+xml;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prodenpex-qr${activeDest.path === '/' ? '' : activeDest.path.replace(/\//g, '-')}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${shareMessage} ${shareUrl}`)}`;
  const emailHref = `mailto:?subject=${encodeURIComponent(
    `${COMPANY_CONFIG.tradeName} – ${activeDest.label}`
  )}&body=${encodeURIComponent(`${shareMessage}\n\n${shareUrl}`)}`;
  const linkedinHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;

  return (
    <section
      id="compartir"
      aria-labelledby="compartir-heading"
      className="bg-[#FAF7EB] text-[#174B14] min-h-[calc(100vh-8rem)] overflow-hidden"
    >
      {/* Top Hero Header */}
      <div className="bg-[#174B14] text-white py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-10 border-b border-white/15">
        <motion.div
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.42, ease: SLIDE_EASE}}
          className="max-w-[1440px] mx-auto"
        >
          <TeaButton
            href={withBasePath('/')}
            onClick={(e) => {
              e.preventDefault();
              onSelectRoute('/', 'inicio');
            }}
            variant="text"
            surface="dark"
            className="px-0"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Volver al sitio principal de PRODENPEX s.a.c.</span>
          </TeaButton>

          <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#EAC100]">
                Centro de difusión para enlace público y código QR
              </p>
              <h1
                id="compartir-heading"
                className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight leading-[0.94] mt-1.5 text-balance"
              >
                COMPARTIR
                <br />
                <span className="text-[#EAC100]">
                  PRODENPEX{' '}
                  <span className="normal-case font-sans text-2xl sm:text-3xl md:text-4xl font-semibold tracking-normal">
                    s.a.c.
                  </span>
                </span>
              </h1>
            </div>

            <p className="max-w-md text-sm text-white/90 leading-relaxed">
              Copia el enlace directo de cualquier sección, compártelo por WhatsApp, correo o redes
              sociales, o descarga el código QR oficial para tarjetas, empaques y catálogos.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Main Share Workspace */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-10 sm:py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
        {/* Left 7 cols: Link Builder, Direct Channels & Preview */}
        <SlideReveal direction="left" className="lg:col-span-7 space-y-6">
          {/* 1. Domain / Base URL Selector + Destination Selector */}
          <div className="bg-white rounded-2xl border border-[#174B14]/20 p-5 sm:p-6 md:p-8 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                1. Origen del enlace a compartir
              </span>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setUrlMode('current')}
                  className={`min-h-[60px] p-4 rounded-xl text-left border transition-[transform,background-color,color,border-color] duration-150 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B14] cursor-pointer ${
                    urlMode === 'current'
                      ? 'bg-[#174B14] text-white border-[#174B14]'
                      : 'bg-[#FAF7EB] text-[#174B14] border-[#174B14]/20 hover:border-[#246E12]'
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <Globe
                      className={`w-3.5 h-3.5 ${
                        urlMode === 'current' ? 'text-[#EAC100]' : 'text-[#246E12]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>Enlace actual en vivo</span>
                  </p>
                  <p
                    className={`text-xs mt-1 truncate break-all ${
                      urlMode === 'current' ? 'text-white/85' : 'text-[#174B14]/85'
                    }`}
                  >
                    {`${currentOrigin}${getBasePath()}`}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setUrlMode('custom')}
                  className={`min-h-[60px] p-4 rounded-xl text-left border transition-[transform,background-color,color,border-color] duration-150 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B14] cursor-pointer ${
                    urlMode === 'custom'
                      ? 'bg-[#174B14] text-white border-[#174B14]'
                      : 'bg-[#FAF7EB] text-[#174B14] border-[#174B14]/20 hover:border-[#246E12]'
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <Link2
                      className={`w-3.5 h-3.5 ${
                        urlMode === 'custom' ? 'text-[#EAC100]' : 'text-[#246E12]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>Dominio propio personalizado</span>
                  </p>
                  <p
                    className={`text-xs mt-1 truncate break-all ${
                      urlMode === 'custom' ? 'text-white/85' : 'text-[#174B14]/85'
                    }`}
                  >
                    {defaultCustomDomain}
                  </p>
                </button>
              </div>

              <AnimatePresence>
                {urlMode === 'custom' && (
                  <motion.div
                    initial={{opacity: 0, y: -6}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -6}}
                    transition={{duration: 0.2, ease: SLIDE_EASE}}
                    className="mt-3"
                  >
                    <label
                      htmlFor="custom-domain-input"
                      className="block text-xs font-semibold uppercase text-[#174B14]/85 mb-1"
                    >
                      Ingresa tu dominio con HTTPS
                    </label>
                    <input
                      id="custom-domain-input"
                      type="url"
                      value={customBaseUrl}
                      onChange={(e) => setCustomBaseUrl(e.target.value)}
                      placeholder="https://prodenpexperu.com"
                      className="w-full min-h-[44px] rounded-xl bg-[#FAF7EB] border border-[#174B14]/25 px-4 py-2.5 text-sm break-all focus:outline-none focus:ring-2 focus:ring-[#246E12]/30 focus:border-[#246E12]"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Destination Page Picker */}
            <div>
              <label
                htmlFor="share-destination-select"
                className="block text-xs font-bold uppercase tracking-wider text-[#246E12] mb-2"
              >
                2. Página o sección de destino
              </label>
              <select
                id="share-destination-select"
                value={selectedPath}
                onChange={(e) => setSelectedPath(e.target.value)}
                className="w-full min-h-[44px] rounded-xl bg-[#FAF7EB] border border-[#174B14]/25 px-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#246E12]/30 focus:border-[#246E12]"
              >
                {SHARE_DESTINATIONS.map((dest) => (
                  <option key={dest.path} value={dest.path}>
                    {dest.label} ({dest.path})
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-2 border-t border-[#174B14]/15">
              <p className="text-xs font-bold uppercase tracking-wider text-[#174B14] mb-2">
                3. Enlace listo para compartir
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  aria-label="Enlace para compartir"
                  onFocus={(e) => e.currentTarget.select()}
                  className="flex-1 min-h-[44px] rounded-xl bg-[#FAF7EB] border border-[#174B14]/25 px-4 py-2.5 text-sm break-all text-[#174B14]"
                />
                <TeaButton
                  onClick={() => copyText(shareUrl)}
                  variant={copiedUrl === shareUrl ? 'primary' : 'whatsapp'}
                  surface="light"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copiedUrl === shareUrl ? (
                      <motion.span
                        key="copied"
                        initial={prefersReducedMotion ? false : {opacity: 0, scale: 0.9}}
                        animate={{opacity: 1, scale: 1}}
                        exit={prefersReducedMotion ? undefined : {opacity: 0, scale: 0.9}}
                        transition={{duration: 0.16, ease: SLIDE_EASE}}
                        className="inline-flex items-center gap-2"
                      >
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Enlace copiado</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={prefersReducedMotion ? false : {opacity: 0, scale: 0.95}}
                        animate={{opacity: 1, scale: 1}}
                        exit={prefersReducedMotion ? undefined : {opacity: 0, scale: 0.95}}
                        transition={{duration: 0.16, ease: SLIDE_EASE}}
                        className="inline-flex items-center gap-2"
                      >
                        <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Copiar enlace</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </TeaButton>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <TeaButton
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                surface="light"
                className="w-full"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </TeaButton>
              <TeaButton
                href={emailHref}
                variant="secondary"
                surface="light"
                className="w-full"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Correo</span>
              </TeaButton>
              <TeaButton
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                surface="light"
                className="w-full"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </TeaButton>
              <TeaButton
                onClick={handleNativeShare}
                variant="primary"
                surface="light"
                className="w-full"
              >
                <Share2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Compartir</span>
              </TeaButton>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#174B14]/85">
              <span>También compatible con Facebook:</span>
              <a
                href={facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold underline hover:text-[#246E12] min-h-[44px]"
              >
                <span>Compartir en Facebook</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#174B14]/20 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#246E12] mb-3">
              Vista previa al compartir en WhatsApp o redes sociales
            </p>
            <div className="rounded-xl border border-[#174B14]/20 bg-[#FAF7EB] overflow-hidden grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-4 bg-[#174B14] flex items-center justify-center p-4">
                <button
                  type="button"
                  onClick={onOpenLogoZoom}
                  aria-label="Ampliar logo oficial Té MAR PRODENPEX s.a.c."
                  className="w-28 h-28 rounded-xl overflow-hidden border border-[#EAC100]/45 hover:scale-105 active:scale-[0.97] transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] cursor-zoom-in"
                >
                  <img
                    src={assetUrl(COMPANY_CONFIG.logo.src)}
                    alt={COMPANY_CONFIG.logo.alt}
                    width={512}
                    height={512}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              </div>
              <div className="sm:col-span-8 p-4 flex flex-col justify-center">
                <p className="text-xs break-all text-[#174B14]/80 truncate">{shareUrl}</p>
                <p className="font-display text-xl font-bold uppercase text-[#174B14] mt-1">
                  {activeDest.label} | PRODENPEX{' '}
                  <span className="normal-case font-sans text-sm font-semibold tracking-normal">
                    s.a.c.
                  </span>
                </p>
                <p className="text-xs text-[#174B14]/85 mt-1 line-clamp-2">
                  {activeDest.description}
                </p>
              </div>
            </div>
          </div>
        </SlideReveal>

        <SlideReveal direction="right" delay={0.1} className="lg:col-span-5 bg-white rounded-2xl border border-[#174B14]/20 p-6 md:p-8 flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between gap-3 border-b border-[#174B14]/15 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                Código QR escaneable
              </p>
              <h2 className="font-display text-2xl font-extrabold uppercase text-[#174B14] mt-0.5">
                ACCESO DIRECTO EN MÓVIL
              </h2>
            </div>
            <QrCode className="w-6 h-6 text-[#174B14]" aria-hidden="true" />
          </div>

          <div className="rounded-xl bg-[#FAF7EB] border border-[#174B14]/15 p-6 flex flex-col items-center justify-center text-center">
            {qrSvg ? (
              <div
                className="bg-white rounded-xl p-3 border border-[#174B14]/20"
                dangerouslySetInnerHTML={{__html: qrSvg}}
                aria-label={`Código QR para ${shareUrl}`}
              />
            ) : (
              <div className="w-[220px] h-[220px] rounded-xl bg-white border border-[#174B14]/15 flex items-center justify-center text-xs text-[#174B14]/80">
                Generando QR...
              </div>
            )}
            <p className="mt-4 text-xs font-semibold text-[#174B14]">{COMPANY_CONFIG.tradeName}</p>
            <p className="text-xs break-all text-[#174B14]/85 mt-1 max-w-xs">
              {shareUrl}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {qrPngDataUrl && (
              <TeaButton
                href={qrPngDataUrl}
                download={`prodenpex-qr${activeDest.path === '/' ? '' : activeDest.path.replace(/\//g, '-')}.png`}
                variant="whatsapp"
                surface="light"
                className="w-full"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Descargar PNG</span>
              </TeaButton>
            )}
            <TeaButton
              onClick={handleDownloadSvg}
              disabled={!qrSvg}
              variant="secondary"
              surface="light"
              className="w-full"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Descargar SVG</span>
            </TeaButton>
          </div>
        </SlideReveal>
      </div>

      <SlideReveal direction="up" className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 pb-16">
        <div className="bg-white rounded-xl border border-[#174B14]/20 p-6 md:p-8">
          <h2 className="font-display text-2xl md:text-3xl font-extrabold uppercase text-[#174B14] mb-5">
            DIRECTORIO DE ENLACES DIRECTOS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SHARE_DESTINATIONS.map((dest) => {
              const full = `${normalizedBaseUrl}${dest.path}`;
              const isCopied = copiedUrl === full;
              return (
                <div
                  key={dest.path}
                  className="p-4 rounded-xl bg-[#FAF7EB] border border-[#174B14]/15 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#174B14] truncate">{dest.label}</p>
                    <p className="text-xs break-all text-[#174B14]/80 truncate">{full}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <TeaButton
                      onClick={() => copyText(full)}
                      variant={isCopied ? 'primary' : 'secondary'}
                      surface="light"
                      className="px-3.5"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {isCopied ? (
                          <motion.span
                            key="ok"
                            initial={prefersReducedMotion ? false : {opacity: 0, scale: 0.9}}
                            animate={{opacity: 1, scale: 1}}
                            exit={prefersReducedMotion ? undefined : {opacity: 0, scale: 0.9}}
                            transition={{duration: 0.14}}
                            className="inline-flex items-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Copiado</span>
                          </motion.span>
                        ) : (
                          <motion.span
                            key="cp"
                            initial={prefersReducedMotion ? false : {opacity: 0, scale: 0.95}}
                            animate={{opacity: 1, scale: 1}}
                            exit={prefersReducedMotion ? undefined : {opacity: 0, scale: 0.95}}
                            transition={{duration: 0.14}}
                            className="inline-flex items-center gap-1"
                          >
                            <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Copiar</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </TeaButton>
                    <a
                      href={withBasePath(dest.path)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectRoute(dest.path, dest.sectionId);
                      }}
                      className="min-w-[44px] min-h-[44px] rounded-xl inline-flex items-center justify-center text-[#174B14] hover:text-[#246E12] active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B14] transition-[transform,color] duration-150"
                      aria-label={`Ir a ${dest.label}`}
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SlideReveal>
    </section>
  );
};
