import React, {useEffect, useRef, useState} from 'react';
import {motion, useInView, useReducedMotion, useScroll, useSpring} from 'motion/react';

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
 * Presentation-style viewport transition wrapper using compositor-safe properties
 * that automatically respects prefers-reduced-motion.
 */
export const SlideReveal: React.FC<SlideRevealProps> = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.45,
  distance = 18,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initial = (() => {
    switch (direction) {
      case 'left':
        return {opacity: 0, x: -distance, y: 0, scale: 1};
      case 'right':
        return {opacity: 0, x: distance, y: 0, scale: 1};
      case 'down':
        return {opacity: 0, x: 0, y: -distance, scale: 1};
      case 'zoom':
        return {opacity: 0, x: 0, y: 10, scale: 0.97};
      case 'up':
      default:
        return {opacity: 0, x: 0, y: distance, scale: 1};
    }
  })();

  return (
    <motion.div
      initial={initial}
      whileInView={{opacity: 1, x: 0, y: 0, scale: 1}}
      viewport={{once: true, amount: 0.05, margin: '80px 0px 80px 0px'}}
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
  staggerDelay = 0.06,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{once: true, amount: 0.05, margin: '80px 0px 80px 0px'}}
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
};

export const SlideStaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({children, className = ''}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: {opacity: 0, y: 16},
        visible: {
          opacity: 1,
          y: 0,
          transition: {duration: 0.4, ease: SLIDE_EASE},
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Animated numeric counter triggered once when entering the viewport,
 * honoring prefers-reduced-motion.
 */
interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  localeFormat?: boolean;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  prefix = '',
  suffix = '',
  durationMs = 1100,
  localeFormat = true,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, {once: true, amount: 0.25});
  const [displayValue, setDisplayValue] = useState<number>(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }
    if (!isInView) return;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, value, durationMs, prefersReducedMotion]);

  const formatted = localeFormat ? displayValue.toLocaleString('en-US') : String(displayValue);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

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
