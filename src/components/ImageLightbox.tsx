import React, {useEffect, useRef} from 'react';
import {X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {assetUrl} from '../seo';
import {SLIDE_EASE} from './MotionPrimitives';

interface ImageLightboxProps {
  isOpen: boolean;
  src: string;
  alt: string;
  ariaLabel: string;
  onClose: () => void;
  maxWidthClass?: string;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  isOpen,
  src,
  alt,
  ariaLabel,
  onClose,
  maxWidthClass = 'max-w-3xl',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const onCloseRef = useRef(onClose);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.18}}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Cerrar imagen ampliada"
            className="fixed top-4 right-4 z-10 min-w-[44px] min-h-[44px] rounded-full bg-[#10360E]/90 border border-white/25 text-white hover:text-[#EAC100] hover:border-[#EAC100] active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] inline-flex items-center justify-center transition-[transform,background-color,color,border-color] duration-150 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <div
            className={`${maxWidthClass} max-h-[88svh] flex items-center justify-center pointer-events-none`}
          >
            <motion.img
              initial={prefersReducedMotion ? false : {opacity: 0, scale: 0.94}}
              animate={{opacity: 1, scale: 1}}
              exit={prefersReducedMotion ? undefined : {opacity: 0, scale: 0.96}}
              transition={{duration: 0.2, ease: SLIDE_EASE}}
              src={assetUrl(src)}
              alt={alt}
              onClick={onClose}
              referrerPolicy="no-referrer"
              className="pointer-events-auto block w-auto h-auto max-w-full max-h-[88svh] rounded-lg cursor-zoom-out select-none"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
