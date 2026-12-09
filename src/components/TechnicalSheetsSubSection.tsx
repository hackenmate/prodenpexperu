import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {assetUrl} from '../seo';
import {SLIDE_EASE, SlideReveal} from './MotionPrimitives';
import {TeaButton} from './TeaButton';
import {UnfoldingLeafGlyph} from './TeaIcons';

interface TechnicalSheetPage {
  label: string;
  image: string;
  alt: string;
}

interface TechnicalSheetSpecRow {
  label: string;
  value: string;
}

interface TechnicalSheetItem {
  id: string;
  title: string;
  pdfFilename: string;
  pages: [TechnicalSheetPage, TechnicalSheetPage];
  specs: TechnicalSheetSpecRow[];
}

const TECHNICAL_SHEETS: TechnicalSheetItem[] = [
  {
    id: 'ficha-te-verde-puro-a-granel',
    title: 'Té Verde Puro a Granel',
    pdfFilename: 'ficha-tecnica-te-verde-puro-a-granel-prodenpex.pdf',
    pages: [
      {
        label: 'Página 1 de 2',
        image: '/assets/aistudio/image_ee674c71.png',
        alt: 'Ficha técnica de Té Verde Puro a Granel PRODENPEX S.A.C. — Página 1: descripción, ingredientes, especificaciones técnicas y características sensoriales',
      },
      {
        label: 'Página 2 de 2',
        image: '/assets/aistudio/image_491b19ef.png',
        alt: 'Ficha técnica de Té Verde Puro a Granel PRODENPEX S.A.C. — Página 2: información nutricional, oferta exportable, lotes, almacenamiento y vida útil',
      },
    ],
    specs: [
      {label: 'Especie', value: 'Camellia sinensis Kuntzé'},
      {label: 'Registro sanitario', value: 'Q1204512 N - NASISA'},
      {label: 'Humedad', value: '6 ± 2 %'},
      {label: 'Granulometría', value: 'Dentro del rango Mesh 20/40.'},
      {label: 'Vida útil', value: 'Tres años.'},
    ],
  },
  {
    id: 'ficha-te-negro-puro-te-mar',
    title: 'Té Negro Puro "Té Mar"',
    pdfFilename: 'ficha-tecnica-te-negro-puro-te-mar-prodenpex.pdf',
    pages: [
      {
        label: 'Página 1 de 2',
        image: '/assets/aistudio/te_negro_ficha_tecnica_ad2aa410.png',
        alt: 'Ficha técnica de Té Negro Puro "Té Mar" PRODENPEX S.A.C. — Página 1: descripción, ingredientes, especificaciones técnicas, características sensoriales e información nutricional',
      },
      {
        label: 'Página 2 de 2',
        image: '/assets/aistudio/image_df1b0dc1.png',
        alt: 'Ficha técnica de Té Negro Puro "Té Mar" PRODENPEX S.A.C. — Página 2: oferta exportable, lotes, almacenamiento, vida útil y datos de la empresa',
      },
    ],
    specs: [
      {label: 'Especie', value: 'Camellia sinensis Kuntzé'},
      {label: 'Registro sanitario', value: 'Q1204412N-NASISA'},
      {label: 'Humedad', value: '6 ± 2 %'},
      {label: 'Granulometría', value: 'Dentro del rango Mesh 20/40.'},
      {label: 'Vida útil', value: 'Tres años.'},
    ],
  },
];

const ZOOM_LEVELS = [1, 1.5, 2.25] as const;

async function imageUrlToJpegData(
  src: string
): Promise<{width: number; height: number; jpegBytes: Uint8Array}> {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.decoding = 'async';

  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error(`No se pudo cargar la imagen ${src}`));
    img.src = src;
  });

  const width = img.naturalWidth || 864;
  const height = img.naturalHeight || 1152;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('No se pudo inicializar el lienzo para generar el PDF');
  }

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
  const base64 = dataUrl.split(',')[1] || '';
  const binary = atob(base64);
  const jpegBytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    jpegBytes[i] = binary.charCodeAt(i);
  }

  return {width, height, jpegBytes};
}

async function downloadSheetAsPdf(sheet: TechnicalSheetItem): Promise<void> {
  const renderedPages = await Promise.all(
    sheet.pages.map((p) => imageUrlToJpegData(assetUrl(p.image)))
  );

  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  let byteOffset = 0;

  const pushBytes = (bytes: Uint8Array) => {
    chunks.push(bytes);
    byteOffset += bytes.length;
  };
  const pushText = (text: string) => pushBytes(encoder.encode(text));

  // Header with binary comment markers per PDF 1.4 spec
  pushText('%PDF-1.4\n');
  pushBytes(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

  const totalObjs = 2 + renderedPages.length * 3;
  const offsets: number[] = new Array(totalObjs + 1).fill(0);

  // Object 1: Catalog
  offsets[1] = byteOffset;
  pushText('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // Object 2: Pages root
  const kidsRefs = renderedPages.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
  offsets[2] = byteOffset;
  pushText(`2 0 obj\n<< /Type /Pages /Kids [${kidsRefs}] /Count ${renderedPages.length} >>\nendobj\n`);

  // Objects per page (Page, Contents, Image XObject)
  renderedPages.forEach((page, i) => {
    const pageObj = 3 + i * 3;
    const contentsObj = pageObj + 1;
    const imageObj = pageObj + 2;

    const ptWidth = 595;
    const ptHeight = Math.round((ptWidth * page.height) / page.width);
    const drawCommand = `q\n${ptWidth} 0 0 ${ptHeight} 0 0 cm\n/Im0 Do\nQ\n`;
    const drawBytes = encoder.encode(drawCommand);

    offsets[pageObj] = byteOffset;
    pushText(
      `${pageObj} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${ptWidth} ${ptHeight}] /Resources << /XObject << /Im0 ${imageObj} 0 R >> >> /Contents ${contentsObj} 0 R >>\nendobj\n`
    );

    offsets[contentsObj] = byteOffset;
    pushText(
      `${contentsObj} 0 obj\n<< /Length ${drawBytes.length} >>\nstream\n`
    );
    pushBytes(drawBytes);
    pushText('endstream\nendobj\n');

    offsets[imageObj] = byteOffset;
    pushText(
      `${imageObj} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${page.width} /Height ${page.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${page.jpegBytes.length} >>\nstream\n`
    );
    pushBytes(page.jpegBytes);
    pushText('\nendstream\nendobj\n');
  });

  const xrefStart = byteOffset;
  pushText(`xref\n0 ${totalObjs + 1}\n0000000000 65535 f \n`);
  for (let objId = 1; objId <= totalObjs; objId += 1) {
    pushText(`${String(offsets[objId]).padStart(10, '0')} 00000 n \n`);
  }
  pushText(
    `trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`
  );

  const merged = new Uint8Array(byteOffset);
  let cursor = 0;
  for (const chunk of chunks) {
    merged.set(chunk, cursor);
    cursor += chunk.length;
  }

  const blob = new Blob([merged], {type: 'application/pdf'});
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = sheet.pdfFilename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 4000);
}

interface TechnicalSheetZoomModalProps {
  sheet: TechnicalSheetItem | null;
  initialPageIndex?: number;
  onClose: () => void;
  onDownloadPdf: (sheet: TechnicalSheetItem) => void;
  isDownloading: boolean;
}

const TechnicalSheetZoomModal: React.FC<TechnicalSheetZoomModalProps> = ({
  sheet,
  initialPageIndex = 0,
  onClose,
  onDownloadPdf,
  isDownloading,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [pageIndex, setPageIndex] = useState(initialPageIndex);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (sheet) {
      setPageIndex(initialPageIndex);
      setZoomScale(1);
    }
  }, [sheet, initialPageIndex]);

  const isOpen = Boolean(sheet);
  const totalPages = sheet?.pages.length ?? 2;

  useEffect(() => {
    if (!isOpen) return;

    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      const firstFocusable = modalRef.current?.querySelector<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setPageIndex((idx) => (idx + 1) % totalPages);
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setPageIndex((idx) => (idx - 1 + totalPages) % totalPages);
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button, [href], [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => !el.hasAttribute('disabled'));
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [isOpen, totalPages]);

  const activePage = sheet ? sheet.pages[pageIndex] || sheet.pages[0] : null;

  return (
    <AnimatePresence>
      {sheet && activePage && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.18}}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/90 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tech-sheet-modal-title"
        >
          <div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            className="w-full h-full flex flex-col"
          >
            {/* Top Bar */}
            <div className="bg-[#174B14] border-b border-white/15 text-white px-3 sm:px-6 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
              <div className="min-w-0 flex items-center gap-2.5">
                <UnfoldingLeafGlyph open={true} className="w-5 h-5 text-[#EAC100] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] sm:text-xs font-bold text-[#EAC100] truncate">
                    Ficha Técnica Oficial · {activePage.label}
                  </p>
                  <h3
                    id="tech-sheet-modal-title"
                    className="font-display text-lg sm:text-2xl font-extrabold uppercase tracking-tight text-white truncate"
                  >
                    {sheet.title}
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {/* Zoom Controls */}
                <div
                  className="inline-flex items-center gap-1 bg-white/10 rounded-xl p-1"
                  role="group"
                  aria-label="Controles de zoom"
                >
                  <button
                    type="button"
                    onClick={() => setZoomScale((s) => Math.max(1, Number((s - 0.5).toFixed(2))))}
                    disabled={zoomScale <= 1}
                    className="min-w-[40px] min-h-[40px] rounded-lg inline-flex items-center justify-center text-white hover:bg-white/15 active:scale-[0.94] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] cursor-pointer transition-[transform,background-color,color]"
                    aria-label="Reducir zoom"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  {ZOOM_LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setZoomScale(lvl)}
                      className={`hidden sm:inline-flex items-center justify-center min-h-[40px] px-2.5 rounded-lg text-xs font-bold tabular-nums active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] transition-[transform,background-color,color] cursor-pointer ${
                        Math.abs(zoomScale - lvl) < 0.2
                          ? 'bg-[#EAC100] text-[#174B14]'
                          : 'text-white hover:bg-white/15'
                      }`}
                    >
                      {Math.round(lvl * 100)}%
                    </button>
                  ))}
                  <span className="sm:hidden px-1.5 text-xs font-bold tabular-nums text-[#EAC100]">
                    {Math.round(zoomScale * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomScale((s) => Math.min(2.5, Number((s + 0.5).toFixed(2))))}
                    disabled={zoomScale >= 2.5}
                    className="min-w-[40px] min-h-[40px] rounded-lg inline-flex items-center justify-center text-white hover:bg-white/15 active:scale-[0.94] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] cursor-pointer transition-[transform,background-color,color]"
                    aria-label="Aumentar zoom"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  {zoomScale > 1 && (
                    <button
                      type="button"
                      onClick={() => setZoomScale(1)}
                      className="min-w-[40px] min-h-[40px] rounded-lg inline-flex items-center justify-center text-white hover:bg-white/15 active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] cursor-pointer transition-[transform,background-color,color]"
                      aria-label="Restablecer zoom"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onDownloadPdf(sheet)}
                  disabled={isDownloading}
                  className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-[#EAC100] text-[#174B14] hover:bg-[#F4D026] text-xs font-bold cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{isDownloading ? 'Generando...' : 'Descargar PDF'}</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="min-w-[44px] min-h-[44px] rounded-full inline-flex items-center justify-center text-white hover:bg-white/10 hover:text-[#EAC100] active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] transition-[transform,background-color,color] cursor-pointer"
                  aria-label="Cerrar ficha técnica"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Viewer Body with Desktop Left/Right Arrows & Scrollable Zoom Area */}
            <div className="relative flex-1 min-h-0 flex items-stretch">
              <button
                type="button"
                onClick={() => setPageIndex((idx) => (idx - 1 + totalPages) % totalPages)}
                aria-label="Página anterior de la ficha técnica"
                className="hidden md:inline-flex items-center justify-center w-14 shrink-0 text-white/80 hover:text-[#EAC100] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#EAC100] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-8 h-8" aria-hidden="true" />
              </button>

              <div
                className={`flex-1 overflow-auto p-3 sm:p-6 ${
                  zoomScale > 1 ? 'block' : 'flex justify-center items-start'
                }`}
              >
                <motion.div
                  key={`${sheet.id}-page-${pageIndex}`}
                  initial={prefersReducedMotion ? false : {opacity: 0}}
                  animate={{opacity: 1}}
                  transition={
                    prefersReducedMotion ? {duration: 0} : {duration: 0.2, ease: SLIDE_EASE}
                  }
                  style={
                    zoomScale > 1
                      ? {width: `${Math.round(zoomScale * 100)}%`}
                      : undefined
                  }
                  className={zoomScale > 1 ? 'min-w-full' : 'w-full max-w-3xl mx-auto'}
                >
                  <img
                    src={assetUrl(activePage.image)}
                    alt={activePage.alt}
                    width={864}
                    height={1152}
                    onClick={() => setZoomScale((s) => (s > 1 ? 1 : 1.75))}
                    className={`w-full h-auto rounded-lg bg-white shadow-2xl select-none ${
                      zoomScale > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>

              <button
                type="button"
                onClick={() => setPageIndex((idx) => (idx + 1) % totalPages)}
                aria-label="Siguiente página de la ficha técnica"
                className="hidden md:inline-flex items-center justify-center w-14 shrink-0 text-white/80 hover:text-[#EAC100] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#EAC100] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-8 h-8" aria-hidden="true" />
              </button>
            </div>

            {/* Bottom Page Navigation Bar (optimized for both mobile & desktop) */}
            <div className="bg-[#10360E] border-t border-white/15 text-white px-4 py-2.5 flex flex-wrap items-center justify-center gap-2 sm:gap-4 shrink-0">
              <button
                type="button"
                onClick={() => setPageIndex((idx) => (idx - 1 + totalPages) % totalPages)}
                aria-label="Página anterior"
                className="min-w-[44px] min-h-[44px] px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white hover:text-[#EAC100] inline-flex items-center justify-center gap-1.5 text-xs font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Anterior</span>
              </button>

              <div className="inline-flex items-center gap-1.5" role="tablist" aria-label="Páginas de ficha técnica">
                {sheet.pages.map((p, idx) => {
                  const selected = idx === pageIndex;
                  return (
                    <button
                      key={p.image}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setPageIndex(idx)}
                      className={`min-h-[44px] px-3.5 rounded-xl text-xs font-bold tabular-nums cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] ${
                        selected
                          ? 'bg-[#EAC100] text-[#174B14]'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      Pág. {idx + 1}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setPageIndex((idx) => (idx + 1) % totalPages)}
                aria-label="Página siguiente"
                className="min-w-[44px] min-h-[44px] px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white hover:text-[#EAC100] inline-flex items-center justify-center gap-1.5 text-xs font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] transition-colors"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const TechnicalSheetsSubSection: React.FC = () => {
  const [activeSheet, setActiveSheet] = useState<TechnicalSheetItem | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleCloseModal = useCallback(() => setActiveSheet(null), []);

  const handleDownloadPdf = useCallback(async (sheet: TechnicalSheetItem) => {
    setDownloadingId(sheet.id);
    try {
      await downloadSheetAsPdf(sheet);
    } finally {
      setDownloadingId(null);
    }
  }, []);

  return (
    <div
      id="fichas-tecnicas"
      className="pt-10 sm:pt-12 border-t border-[#174B14]/15 space-y-6 sm:space-y-8"
    >
      <SlideReveal direction="left" className="max-w-3xl space-y-3">
        <h3
          id="fichas-tecnicas-heading"
          className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-[#174B14] leading-[0.95] text-balance"
        >
          FICHAS <span className="text-[#246E12]">TÉCNICAS</span>
        </h3>
        <p className="text-base text-[#174B14]/90 leading-relaxed">
          Especificaciones de cada producto para compradores y exportación.
        </p>
      </SlideReveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
        {TECHNICAL_SHEETS.map((sheet, idx) => (
          <SlideReveal
            key={sheet.id}
            direction={idx === 0 ? 'left' : 'right'}
            className="bg-[#FAF7EB] rounded-xl border border-[#174B14]/20 shadow-sm p-5 sm:p-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                <button
                  type="button"
                  onClick={() => setActiveSheet(sheet)}
                  aria-label={`Ampliar ficha técnica ${sheet.title}`}
                  className="group sm:col-span-5 w-full bg-white rounded-lg border border-[#174B14]/20 shadow-sm p-2.5 hover:border-[#246E12] active:scale-[0.99] transition-[transform,border-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B14] cursor-zoom-in"
                >
                  <div className="overflow-hidden rounded-md bg-white">
                    <img
                      src={assetUrl(sheet.pages[0].image)}
                      alt={sheet.pages[0].alt}
                      width={864}
                      height={1152}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                  </div>
                  <span className="mt-2 pt-2 border-t border-[#174B14]/15 block text-[11px] font-medium text-[#174B14]/85 text-left">
                    Página 1 de 2 · Clic para ampliar
                  </span>
                </button>

                <div className="sm:col-span-7 space-y-3.5">
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                      Documento Técnico (2 páginas)
                    </p>
                    <h4 className="font-display text-2xl sm:text-3xl font-extrabold uppercase leading-tight text-[#174B14]">
                      {sheet.title}
                    </h4>
                  </div>

                  <div className="overflow-x-auto rounded-lg border border-[#174B14]/20 bg-white">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead className="bg-[#FAF7EB] text-[#174B14] text-xs uppercase tracking-wider">
                        <tr>
                          <th scope="col" className="px-3.5 py-2.5 font-bold">
                            Parámetro
                          </th>
                          <th scope="col" className="px-3.5 py-2.5 font-bold text-right">
                            Valor
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#174B14]/15 tabular-nums">
                        {sheet.specs.map((row) => (
                          <tr key={row.label} className="hover:bg-[#FAF7EB]/65 transition-colors">
                            <td className="px-3.5 py-2.5 font-semibold text-[#174B14]">
                              {row.label}
                            </td>
                            <td className="px-3.5 py-2.5 text-right text-[#174B14]/90">
                              {row.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#174B14]/15 flex flex-wrap items-center gap-3">
              <TeaButton
                variant="primary"
                surface="light"
                onClick={() => setActiveSheet(sheet)}
              >
                <ZoomIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ver ficha con zoom</span>
              </TeaButton>

              <TeaButton
                variant="secondary"
                surface="light"
                disabled={downloadingId === sheet.id}
                onClick={() => handleDownloadPdf(sheet)}
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{downloadingId === sheet.id ? 'Generando PDF...' : 'Descargar PDF'}</span>
              </TeaButton>
            </div>
          </SlideReveal>
        ))}
      </div>

      <TechnicalSheetZoomModal
        sheet={activeSheet}
        onClose={handleCloseModal}
        onDownloadPdf={handleDownloadPdf}
        isDownloading={Boolean(activeSheet && downloadingId === activeSheet.id)}
      />
    </div>
  );
};
