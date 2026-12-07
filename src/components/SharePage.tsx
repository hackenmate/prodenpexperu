import React, {useEffect, useMemo, useRef, useState} from 'react';
import QRCode from 'qrcode';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Link2,
  Mail,
  QrCode,
  Share2,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {COMPANY_CONFIG} from '../data/companyConfig';
import {SEO_ROUTES} from '../data/seoRoutes';
import {assetUrl, getBasePath, withBasePath} from '../seo';
import {SLIDE_EASE, SlideReveal} from './MotionPrimitives';

interface SharePageProps {
  onSelectRoute: (path: string, sectionId: string) => void;
  onOpenLogoZoom: () => void;
}

const SHARE_DESTINATIONS = SEO_ROUTES.filter((r) => r.indexable !== false).map((r) => ({
  path: r.path,
  sectionId: r.sectionId,
  label:
    r.path === '/'
      ? 'Portada principal · Fábrica de Té en Perú'
      : r.title.split('|')[0].trim(),
  description: r.description,
}));

export const SharePage: React.FC<SharePageProps> = ({onSelectRoute, onOpenLogoZoom}) => {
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
      <div className="bg-[#174B14] text-white py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-10 border-b border-white/10">
        <motion.div
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.42, ease: SLIDE_EASE}}
          className="max-w-[1440px] mx-auto"
        >
          <a
            href={withBasePath('/')}
            onClick={(e) => {
              e.preventDefault();
              onSelectRoute('/', 'inicio');
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#EAC100] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver al sitio principal de PRODENPEX s.a.c.</span>
          </a>

          <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAC100]">
                Centro de Difusión · Enlace Público y QR
              </p>
              <h1
                id="compartir-heading"
                className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight leading-[0.94] mt-2 text-balance"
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

            <p className="max-w-md text-sm text-white/80 leading-relaxed">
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
          <div className="bg-white rounded-3xl border border-[#174B14]/12 p-5 sm:p-6 md:p-8 space-y-6 shadow-sm">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                1. Origen del enlace a compartir
              </span>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setUrlMode('current')}
                  className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                    urlMode === 'current'
                      ? 'bg-[#174B14] text-white border-[#174B14] shadow-sm'
                      : 'bg-[#FAF7EB]/60 text-[#174B14] border-[#174B14]/15 hover:border-[#246E12]'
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
                      urlMode === 'current' ? 'text-white/75' : 'text-[#174B14]/65'
                    }`}
                  >
                    {`${currentOrigin}${getBasePath()}`}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setUrlMode('custom')}
                  className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                    urlMode === 'custom'
                      ? 'bg-[#174B14] text-white border-[#174B14] shadow-sm'
                      : 'bg-[#FAF7EB]/60 text-[#174B14] border-[#174B14]/15 hover:border-[#246E12]'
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
                      urlMode === 'custom' ? 'text-white/75' : 'text-[#174B14]/65'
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
                      className="block text-xs font-semibold uppercase text-[#174B14]/75 mb-1"
                    >
                      Ingresa tu dominio con HTTPS
                    </label>
                    <input
                      id="custom-domain-input"
                      type="url"
                      value={customBaseUrl}
                      onChange={(e) => setCustomBaseUrl(e.target.value)}
                      placeholder="https://prodenpexperu.com"
                      className="w-full rounded-xl bg-[#FAF7EB]/50 border border-[#174B14]/20 px-4 py-2.5 text-sm break-all focus:outline-none focus:border-[#246E12]"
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
                className="w-full rounded-xl bg-[#FAF7EB]/50 border border-[#174B14]/20 px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-[#246E12]"
              >
                {SHARE_DESTINATIONS.map((dest) => (
                  <option key={dest.path} value={dest.path}>
                    {dest.label} ({dest.path})
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-2 border-t border-[#174B14]/10">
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
                  className="flex-1 rounded-xl bg-[#FAF7EB] border border-[#174B14]/20 px-4 py-3 text-sm break-all text-[#174B14]"
                />
                <button
                  type="button"
                  onClick={() => copyText(shareUrl)}
                  className="px-6 py-3 rounded-full bg-[#174B14] text-[#EAC100] text-xs font-bold uppercase tracking-wider hover:bg-[#246E12] hover:text-white transition-all inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
                >
                  {copiedUrl === shareUrl ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Enlace copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copiar enlace</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-full bg-[#246E12] text-white text-xs font-semibold hover:bg-[#174B14] transition-all inline-flex items-center justify-center gap-1.5"
              >
                <span>WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={emailHref}
                className="py-2.5 px-4 rounded-full bg-[#FAF7EB] border border-[#174B14]/20 text-[#174B14] text-xs font-semibold hover:border-[#174B14] transition-all inline-flex items-center justify-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Correo</span>
              </a>
              <a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-full bg-[#FAF7EB] border border-[#174B14]/20 text-[#174B14] text-xs font-semibold hover:border-[#174B14] transition-all inline-flex items-center justify-center gap-1.5"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleNativeShare}
                className="py-2.5 px-4 rounded-full bg-[#EAC100] text-[#174B14] text-xs font-bold hover:bg-[#f6cf1a] transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Compartir</span>
              </button>
            </div>
            <div className="flex items-center justify-between text-xs text-[#174B14]/65">
              <span>También compatible con Facebook:</span>
              <a
                href={facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline hover:text-[#246E12]"
              >
                Compartir en Facebook
              </a>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#174B14]/12 p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#246E12] mb-3">
              Vista previa al compartir en WhatsApp / Redes Sociales
            </p>
            <div className="rounded-2xl border border-[#174B14]/15 bg-[#FAF7EB]/60 overflow-hidden grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-4 bg-[#174B14] flex items-center justify-center p-4">
                <button
                  type="button"
                  onClick={onOpenLogoZoom}
                  aria-label="Ampliar logo oficial Té MAR PRODENPEX s.a.c."
                  className="w-28 h-28 rounded-2xl overflow-hidden border border-[#EAC100]/40 hover:scale-105 transition-transform duration-200 cursor-zoom-in"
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
                <p className="text-xs break-all text-[#174B14]/60 truncate">{shareUrl}</p>
                <p className="font-display text-xl font-bold uppercase text-[#174B14] mt-1">
                  {activeDest.label} | PRODENPEX{' '}
                  <span className="normal-case font-sans text-sm font-semibold tracking-normal">
                    s.a.c.
                  </span>
                </p>
                <p className="text-xs text-[#174B14]/75 mt-1 line-clamp-2">
                  {activeDest.description}
                </p>
              </div>
            </div>
          </div>
        </SlideReveal>

        <SlideReveal direction="right" delay={0.1} className="lg:col-span-5 bg-white rounded-3xl border border-[#174B14]/12 p-6 md:p-8 flex flex-col justify-between gap-6 shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-[#174B14]/10 pb-4">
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

          <div className="rounded-2xl bg-[#FAF7EB] border border-[#174B14]/12 p-6 flex flex-col items-center justify-center text-center">
            {qrSvg ? (
              <div
                className="bg-white rounded-2xl p-3 border border-[#174B14]/15 shadow-xs"
                dangerouslySetInnerHTML={{__html: qrSvg}}
                aria-label={`Código QR para ${shareUrl}`}
              />
            ) : (
              <div className="w-[220px] h-[220px] rounded-2xl bg-white border border-[#174B14]/10 flex items-center justify-center text-xs text-[#174B14]/60">
                Generando QR...
              </div>
            )}
            <p className="mt-4 text-xs font-semibold text-[#174B14]">{COMPANY_CONFIG.tradeName}</p>
            <p className="text-xs break-all text-[#174B14]/65 mt-1 max-w-xs">
              {shareUrl}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {qrPngDataUrl && (
              <a
                href={qrPngDataUrl}
                download={`prodenpex-qr${activeDest.path === '/' ? '' : activeDest.path.replace(/\//g, '-')}.png`}
                className="py-2.5 px-5 rounded-full bg-[#174B14] text-[#EAC100] text-xs font-bold uppercase tracking-wider hover:bg-[#246E12] hover:text-white transition-all inline-flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Descargar PNG</span>
              </a>
            )}
            <button
              type="button"
              onClick={handleDownloadSvg}
              disabled={!qrSvg}
              className="py-2.5 px-5 rounded-full border border-[#174B14] text-[#174B14] text-xs font-bold uppercase tracking-wider hover:bg-[#174B14] hover:text-white transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Descargar SVG</span>
            </button>
          </div>
        </SlideReveal>
      </div>

      <SlideReveal direction="up" className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 pb-16">
        <div className="bg-white rounded-3xl border border-[#174B14]/12 p-6 md:p-8 shadow-sm">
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
                  className="p-4 rounded-2xl bg-[#FAF7EB]/60 border border-[#174B14]/10 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#174B14] truncate">{dest.label}</p>
                    <p className="text-xs break-all text-[#174B14]/65 truncate">{full}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => copyText(full)}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[#174B14]/25 text-[#174B14] hover:bg-[#174B14] hover:text-[#EAC100] transition-all inline-flex items-center gap-1 cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3 h-3" aria-hidden="true" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                    <a
                      href={withBasePath(dest.path)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectRoute(dest.path, dest.sectionId);
                      }}
                      className="p-1.5 text-[#246E12] hover:text-[#174B14]"
                      aria-label={`Ir a ${dest.label}`}
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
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
