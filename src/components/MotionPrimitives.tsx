import React from 'react';
import {motion, useScroll, useSpring} from 'motion/react';

export const SLIDE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export type SlideDirection = 'up' | 'down' | 'left' | 'right' | 'zoom';

export function handleKeyActivate(e: React.KeyboardEvent, action: () => void) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    action();
  }
}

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
