import React, {useEffect, useRef, useState} from 'react';
import {RotateCcw, X, ZoomIn, ZoomOut} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {assetUrl} from '../seo';
import {SLIDE_EASE} from './MotionPrimitives';

export interface DocumentZoomDetail {
  label: string;
  value: string;
}

export interface ZoomableDocument {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  details: DocumentZoomDetail[];
  note?: string;
}

interface DocumentZoomModalProps {
  documentItem: ZoomableDocument | null;
  onClose: () => void;
}

const ZOOM_LEVELS = [1, 1.5, 2.25] as const;

export const DocumentZoomModal: React.FC<DocumentZoomModalProps> = ({
  documentItem,
  onClose,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [zoomScale, setZoomScale] = useState<number>(1);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    setZoomScale(1);
  }, [documentItem?.id]);

  const isOpen = Boolean(documentItem);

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
  }, [isOpen]);

  const handleToggleImageZoom = () => {
    setZoomScale((prev) => (prev > 1 ? 1 : 1.75));
  };

  return (
    <AnimatePresence>
      {documentItem && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.18}}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="document-zoom-title"
        >
          <motion.div
            ref={modalRef}
            initial={prefersReducedMotion ? false : {opacity: 0, scale: 0.97, y: 10}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={prefersReducedMotion ? undefined : {opacity: 0, scale: 0.97, y: 8}}
            transition={{duration: 0.2, ease: SLIDE_EASE}}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF7EB] text-[#174B14] max-w-6xl w-full max-h-[92svh] rounded-3xl overflow-hidden shadow-2xl border border-[#174B14]/20 flex flex-col"
          >
            {/* Top Bar */}
            <div className="bg-[#174B14] text-white px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#EAC100] truncate">
                  {documentItem.eyebrow}
                </p>
                <h3
                  id="document-zoom-title"
                  className="font-display text-lg sm:text-2xl font-extrabold uppercase tracking-tight text-white truncate"
                >
                  {documentItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <div
                  className="inline-flex items-center gap-1 bg-white/10 rounded-full p-1"
                  role="group"
                  aria-label="Controles de zoom"
                >
                  <button
                    type="button"
                    onClick={() => setZoomScale((s) => Math.max(1, Number((s - 0.5).toFixed(2))))}
                    disabled={zoomScale <= 1}
                    className="min-w-[36px] min-h-[36px] rounded-full inline-flex items-center justify-center text-white hover:bg-white/15 disabled:opacity-40 cursor-pointer transition-colors"
                    aria-label="Reducir zoom"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  {ZOOM_LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setZoomScale(lvl)}
                      className={`min-h-[36px] px-2.5 rounded-full text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                        Math.abs(zoomScale - lvl) < 0.2
                          ? 'bg-[#EAC100] text-[#174B14]'
                          : 'text-white hover:bg-white/15'
                      }`}
                    >
                      {Math.round(lvl * 100)}%
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setZoomScale((s) => Math.min(2.5, Number((s + 0.5).toFixed(2))))}
                    disabled={zoomScale >= 2.5}
                    className="min-w-[36px] min-h-[36px] rounded-full inline-flex items-center justify-center text-white hover:bg-white/15 disabled:opacity-40 cursor-pointer transition-colors"
                    aria-label="Aumentar zoom"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  {zoomScale > 1 && (
                    <button
                      type="button"
                      onClick={() => setZoomScale(1)}
                      className="min-w-[36px] min-h-[36px] rounded-full inline-flex items-center justify-center text-white hover:bg-white/15 cursor-pointer transition-colors"
                      aria-label="Restablecer vista"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="min-w-[44px] min-h-[44px] rounded-full inline-flex items-center justify-center text-white hover:bg-white/10 hover:text-[#EAC100] transition-colors cursor-pointer"
                  aria-label="Cerrar vista ampliada"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Body: Zoomable Image + Structured Data */}
            <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-8 bg-[#10260F]/8 border-b lg:border-b-0 lg:border-r border-[#174B14]/12 p-3 sm:p-5 flex flex-col gap-2 min-h-[320px] lg:min-h-[520px]">
                <div className="flex items-center justify-between text-xs text-[#174B14]/75 font-medium px-1">
                  <span>
                    {zoomScale > 1
                      ? 'Desplázate dentro del recuadro para leer cada detalle.'
                      : 'Haz clic sobre la imagen o usa los botones superiores para hacer zoom.'}
                  </span>
                  <span className="tabular-nums font-bold text-[#246E12]">
                    {Math.round(zoomScale * 100)}%
                  </span>
                </div>

                <div className="flex-1 overflow-auto rounded-2xl bg-white border border-[#174B14]/12 p-2 sm:p-4 shadow-inner">
                  <div
                    className="mx-auto transition-[width] duration-200 ease-out"
                    style={{width: `${Math.round(zoomScale * 100)}%`, minWidth: '100%'}}
                  >
                    <img
                      src={assetUrl(documentItem.image)}
                      alt={documentItem.imageAlt}
                      onClick={handleToggleImageZoom}
                      className={`w-full h-auto rounded-xl select-none ${
                        zoomScale > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                      }`}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 p-5 sm:p-6 space-y-5 bg-[#FAF7EB]">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#246E12]">
                    Datos del documento
                  </p>
                  <p className="text-sm text-[#174B14]/85 mt-1.5 leading-relaxed">
                    {documentItem.subtitle}
                  </p>
                </div>

                <dl className="space-y-3 border-t border-[#174B14]/12 pt-4">
                  {documentItem.details.map((item) => (
                    <div
                      key={item.label}
                      className="border-b border-[#174B14]/10 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-[#246E12]">
                        {item.label}
                      </dt>
                      <dd className="text-sm font-semibold text-[#174B14] mt-0.5 leading-snug tabular-nums">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {documentItem.note && (
                  <p className="text-xs text-[#174B14]/75 leading-relaxed pt-2 border-t border-[#174B14]/12">
                    {documentItem.note}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
