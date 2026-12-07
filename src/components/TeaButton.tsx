import React, {useCallback, useRef, useState} from 'react';
import {useReducedMotion} from 'motion/react';

export type TeaInfusionTone = 'green' | 'amber' | 'crimson' | 'gold';
export type TeaButtonVariant = 'primary' | 'secondary' | 'text' | 'whatsapp';
export type TeaButtonSurface = 'light' | 'dark';

const INFUSION_BG: Record<TeaInfusionTone, string> = {
  green: 'radial-gradient(circle, rgba(36,110,18,0.22) 0%, rgba(36,110,18,0.08) 55%, transparent 75%)',
  amber: 'radial-gradient(circle, rgba(106,67,29,0.24) 0%, rgba(106,67,29,0.09) 55%, transparent 75%)',
  crimson: 'radial-gradient(circle, rgba(140,35,24,0.24) 0%, rgba(140,35,24,0.09) 55%, transparent 75%)',
  gold: 'radial-gradient(circle, rgba(234,193,0,0.34) 0%, rgba(234,193,0,0.12) 55%, transparent 75%)',
};

const BUTTON_INFUSION_BG: Record<TeaButtonVariant, Record<TeaButtonSurface, string>> = {
  primary: {
    light: 'radial-gradient(circle, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 55%, transparent 75%)',
    dark: 'radial-gradient(circle, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 55%, transparent 75%)',
  },
  secondary: {
    light: 'radial-gradient(circle, rgba(36,110,18,0.24) 0%, rgba(23,75,20,0.12) 55%, transparent 75%)',
    dark: 'radial-gradient(circle, rgba(234,193,0,0.28) 0%, rgba(234,193,0,0.1) 55%, transparent 75%)',
  },
  text: {
    light: 'radial-gradient(circle, rgba(36,110,18,0.14) 0%, transparent 70%)',
    dark: 'radial-gradient(circle, rgba(234,193,0,0.2) 0%, transparent 70%)',
  },
  whatsapp: {
    light: 'radial-gradient(circle, rgba(234,193,0,0.3) 0%, rgba(234,193,0,0.1) 55%, transparent 75%)',
    dark: 'radial-gradient(circle, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0.1) 55%, transparent 75%)',
  },
};

export function useTeaInfusion(disabled = false) {
  const prefersReducedMotion = useReducedMotion();
  const [origin, setOrigin] = useState<{xPct: number; yPct: number}>({xPct: 50, yPct: 50});
  const [active, setActive] = useState(false);
  const timerRef = useRef<number | null>(null);

  const updateOrigin = useCallback((el: HTMLElement, clientX: number, clientY: number) => {
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const xPct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    setOrigin({xPct, yPct});
  }, []);

  const clearReleaseTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const handlers = {
    onPointerEnter: (e: React.PointerEvent<HTMLElement>) => {
      if (disabled || e.pointerType === 'touch') return;
      clearReleaseTimer();
      updateOrigin(e.currentTarget, e.clientX, e.clientY);
      setActive(true);
    },
    onPointerLeave: () => {
      clearReleaseTimer();
      setActive(false);
    },
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      if (disabled) return;
      clearReleaseTimer();
      updateOrigin(e.currentTarget, e.clientX, e.clientY);
      setActive(true);
    },
    onPointerUp: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType === 'touch') {
        clearReleaseTimer();
        timerRef.current = window.setTimeout(() => setActive(false), 260);
      }
    },
    onPointerCancel: () => {
      clearReleaseTimer();
      setActive(false);
    },
  };

  return {
    origin,
    active,
    prefersReducedMotion: Boolean(prefersReducedMotion),
    handlers,
  };
}

export const TeaInfusionLayer: React.FC<{
  origin: {xPct: number; yPct: number};
  active: boolean;
  tone?: TeaInfusionTone;
  gradientOverride?: string;
  reducedMotion?: boolean;
}> = ({origin, active, tone = 'green', gradientOverride, reducedMotion = false}) => {
  const background = gradientOverride || INFUSION_BG[tone];

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      <span
        className="absolute left-0 top-0 w-[230%] aspect-square rounded-full will-change-[transform,opacity] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          background,
          left: `${origin.xPct}%`,
          top: `${origin.yPct}%`,
          opacity: active ? 1 : 0,
          transform: reducedMotion
            ? 'translate(-50%, -50%) scale(1)'
            : active
              ? 'translate(-50%, -50%) scale(1)'
              : 'translate(-50%, -50%) scale(0.08)',
        }}
      />
    </span>
  );
};

function getButtonVariantClasses(
  variant: TeaButtonVariant,
  surface: TeaButtonSurface,
  infusionTone?: TeaInfusionTone
): string {
  const focusRing =
    surface === 'dark'
      ? 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] focus-visible:ring-offset-2 focus-visible:ring-offset-[#174B14]'
      : 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B14] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7EB]';

  const base = `relative overflow-hidden inline-flex items-center justify-center gap-2 min-h-[44px] font-bold tracking-wide transition-[transform,background-color,color,border-color,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97] active:translate-y-[1px] disabled:opacity-45 disabled:pointer-events-none disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer ${focusRing}`;

  if (variant === 'primary') {
    return `${base} px-5 py-2.5 rounded-xl bg-[#EAC100] text-[#174B14] border border-[#C9A600] hover:bg-[#F4D026] active:bg-[#D4AD00] text-xs sm:text-sm`;
  }

  if (variant === 'whatsapp') {
    return surface === 'dark'
      ? `${base} px-5 py-2.5 rounded-xl bg-[#EAC100] text-[#174B14] border border-[#EAC100] hover:bg-[#F4D026] active:bg-[#D4AD00] text-xs sm:text-sm`
      : `${base} px-5 py-2.5 rounded-xl bg-[#174B14] text-[#EAC100] border border-[#174B14] hover:bg-[#1E5C19] active:bg-[#10360E] text-xs sm:text-sm`;
  }

  if (variant === 'text') {
    return surface === 'dark'
      ? `${base} px-2.5 py-2 rounded-lg text-[#EAC100] hover:text-white underline underline-offset-4 decoration-[#EAC100]/65 hover:decoration-white text-xs sm:text-sm`
      : `${base} px-2.5 py-2 rounded-lg text-[#174B14] hover:text-[#246E12] underline underline-offset-4 decoration-[#174B14]/45 hover:decoration-[#246E12] text-xs sm:text-sm`;
  }

  // Secondary (outline) with optional tea-line accent border
  if (surface === 'dark') {
    return `${base} px-5 py-2.5 rounded-xl bg-transparent border border-white/55 text-white hover:border-[#EAC100] hover:text-[#EAC100] active:bg-white/10 text-xs sm:text-sm`;
  }

  const lineOutline =
    infusionTone === 'crimson'
      ? 'border-[#8C2318]/45 text-[#7A1C1C] hover:border-[#8C2318] hover:text-[#5F130B]'
      : infusionTone === 'amber'
        ? 'border-[#593514]/45 text-[#4A290D] hover:border-[#593514] hover:text-[#331B07]'
        : 'border-[#174B14]/35 text-[#174B14] hover:border-[#246E12] hover:text-[#174B14]';

  return `${base} px-5 py-2.5 rounded-xl bg-white border ${lineOutline} active:bg-[#FAF7EB] text-xs sm:text-sm`;
}

interface CommonProps {
  variant?: TeaButtonVariant;
  surface?: TeaButtonSurface;
  infusionTone?: TeaInfusionTone;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

type TeaButtonAsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

type TeaButtonAsAnchor = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
  };

export type TeaButtonProps = TeaButtonAsButton | TeaButtonAsAnchor;

export function TeaButton(props: TeaButtonAsAnchor): React.ReactElement;
export function TeaButton(props: TeaButtonAsButton): React.ReactElement;
export function TeaButton({
  variant = 'primary',
  surface = 'light',
  infusionTone,
  disabled = false,
  className = '',
  children,
  ...rest
}: TeaButtonProps): React.ReactElement {
  const {origin, active, prefersReducedMotion, handlers} = useTeaInfusion(disabled);
  const variantClasses = getButtonVariantClasses(variant, surface, infusionTone);
  const gradientOverride = infusionTone
    ? INFUSION_BG[infusionTone]
    : BUTTON_INFUSION_BG[variant][surface];

  if ('href' in rest && rest.href !== undefined) {
    const {
      href,
      onPointerEnter,
      onPointerLeave,
      onPointerDown,
      onPointerUp,
      onPointerCancel,
      ...anchorProps
    } = rest as TeaButtonAsAnchor;

    return (
      <a
        href={disabled ? undefined : href}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : anchorProps.tabIndex}
        {...anchorProps}
        onPointerEnter={(e) => {
          handlers.onPointerEnter(e);
          onPointerEnter?.(e);
        }}
        onPointerLeave={(e) => {
          handlers.onPointerLeave();
          onPointerLeave?.(e);
        }}
        onPointerDown={(e) => {
          handlers.onPointerDown(e);
          onPointerDown?.(e);
        }}
        onPointerUp={(e) => {
          handlers.onPointerUp(e);
          onPointerUp?.(e);
        }}
        onPointerCancel={(e) => {
          handlers.onPointerCancel();
          onPointerCancel?.(e);
        }}
        className={`${variantClasses} ${disabled ? 'opacity-45 pointer-events-none' : ''} ${className}`}
      >
        <TeaInfusionLayer
          origin={origin}
          active={active}
          gradientOverride={gradientOverride}
          reducedMotion={prefersReducedMotion}
        />
        <span className="relative z-10 inline-flex items-center justify-center gap-2">
          {children}
        </span>
      </a>
    );
  }

  const {
    type = 'button',
    onPointerEnter,
    onPointerLeave,
    onPointerDown,
    onPointerUp,
    onPointerCancel,
    ...buttonProps
  } = rest as TeaButtonAsButton;

  return (
    <button
      type={type}
      disabled={disabled}
      {...buttonProps}
      onPointerEnter={(e) => {
        handlers.onPointerEnter(e);
        onPointerEnter?.(e);
      }}
      onPointerLeave={(e) => {
        handlers.onPointerLeave();
        onPointerLeave?.(e);
      }}
      onPointerDown={(e) => {
        handlers.onPointerDown(e);
        onPointerDown?.(e);
      }}
      onPointerUp={(e) => {
        handlers.onPointerUp(e);
        onPointerUp?.(e);
      }}
      onPointerCancel={(e) => {
        handlers.onPointerCancel();
        onPointerCancel?.(e);
      }}
      className={`${variantClasses} ${className}`}
    >
      <TeaInfusionLayer
        origin={origin}
        active={active}
        gradientOverride={gradientOverride}
        reducedMotion={prefersReducedMotion}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
}
