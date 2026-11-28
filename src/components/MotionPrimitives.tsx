import React from 'react';
import {ChevronDown, FileText} from 'lucide-react';
import {motion, useScroll, useSpring} from 'motion/react';

export const SLIDE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export type SlideDirection = 'up' | 'down' | 'left' | 'right' | 'zoom';

interface SlideRevealProps {
  children: React.ReactNode;
  direction?: SlideDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
}

/**
 * Presentation-style viewport transition wrapper using compositor-safe properties.
 */
export const SlideReveal: React.FC<SlideRevealProps> = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.52,
  distance = 28,
  className = '',
}) => {
  const initial = (() => {
    switch (direction) {
      case 'left':
        return {opacity: 0, x: -distance, y: 0, scale: 1};
      case 'right':
        return {opacity: 0, x: distance, y: 0, scale: 1};
      case 'down':
        return {opacity: 0, x: 0, y: -distance, scale: 1};
      case 'zoom':
        return {opacity: 0, x: 0, y: 12, scale: 0.96};
      case 'up':
      default:
        return {opacity: 0, x: 0, y: distance, scale: 1};
    }
  })();

  return (
    <motion.div
      initial={initial}
      whileInView={{opacity: 1, x: 0, y: 0, scale: 1}}
      viewport={{once: true, amount: 0.01, margin: '100px 0px 100px 0px'}}
      transition={{
        duration,
        delay,
        ease: SLIDE_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface FichaToggleButtonProps {
  isOpen: boolean;
  onToggle: () => void;
  openLabel: string;
  closeLabel: string;
  variant?: 'gold' | 'dark' | 'link-green' | 'link-gold';
  showIcon?: boolean;
  className?: string;
}

const FICHA_VARIANT_STYLES: Record<NonNullable<FichaToggleButtonProps['variant']>, string> = {
  gold: 'px-4 py-2.5 bg-[#EAC100] text-[#092808] hover:bg-[#f6cf1a]',
  dark: 'px-4 py-2.5 bg-[#092808] text-[#EAC100] hover:bg-[#1E5D0C] hover:text-white',
  'link-green': 'text-[#1E5D0C] hover:text-[#092808] border-b border-[#1E5D0C]/40 pb-0.5',
  'link-gold': 'text-[#EAC100] hover:text-white',
};

export const FichaToggleButton: React.FC<FichaToggleButtonProps> = ({
  isOpen,
  onToggle,
  openLabel,
  closeLabel,
  variant = 'dark',
  showIcon = true,
  className = '',
}) => (
  <motion.button
    whileTap={{scale: 0.98}}
    type="button"
    onClick={onToggle}
    aria-expanded={isOpen}
    className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${FICHA_VARIANT_STYLES[variant]} ${className}`}
  >
    {showIcon && <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
    <span>{isOpen ? closeLabel : openLabel}</span>
    <ChevronDown
      className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
        isOpen ? 'rotate-180' : ''
      }`}
      aria-hidden="true"
    />
  </motion.button>
);

interface SlideStaggerProps {
  children: React.ReactNode;
  staggerDelay?: number;
  className?: string;
}

export const SlideStaggerGrid: React.FC<SlideStaggerProps> = ({
  children,
  staggerDelay = 0.07,
  className = '',
}) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{once: true, amount: 0.01, margin: '100px 0px 100px 0px'}}
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: staggerDelay,
        },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const SlideStaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({children, className = ''}) => (
  <motion.div
    variants={{
      hidden: {opacity: 0, y: 22},
      visible: {
        opacity: 1,
        y: 0,
        transition: {duration: 0.45, ease: SLIDE_EASE},
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

/**
 * Top presentation progress bar pinned along the bottom border of the navbar.
 */
export const SlideProgressBar: React.FC = () => {
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="h-[3px] w-full bg-[#EAC100] origin-left pointer-events-none"
      style={{scaleX}}
    />
  );
};
