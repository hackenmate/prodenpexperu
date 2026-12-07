import React from 'react';
import {motion, useReducedMotion} from 'motion/react';

interface TeaIconProps {
  className?: string;
}

/**
 * Brote apical de Camellia sinensis Kuntze (dos hojas y un cogollo) con nervaduras finas.
 */
export const TeaSprigIcon: React.FC<TeaIconProps> = ({className = 'w-5 h-5'}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.65}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Tallo principal */}
    <path d="M12 21V9.5" />
    {/* Cogollo / brote central */}
    <path d="M12 9.5C10.5 7 10.8 4.4 12 3c1.2 1.4 1.5 4 0 6.5Z" />
    {/* Hoja izquierda */}
    <path d="M12 14.5C7.6 14.4 4.2 11.8 3.5 7.5c4.2-.2 7.6 2.1 8.5 7Z" />
    <path d="M10.8 13.4C8.9 11.7 7.1 10.3 5.4 9.3" strokeWidth={1.2} />
    {/* Hoja derecha */}
    <path d="M12 16.5c4.4-.1 7.8-2.7 8.5-7-4.2-.2-7.6 2.1-8.5 7Z" />
    <path d="M13.2 15.4c1.9-1.7 3.7-3.1 5.4-4.1" strokeWidth={1.2} />
  </svg>
);

/**
 * Hoja botánica que se despliega suave y orgánicamente al abrir una ficha, reseña o detalle.
 */
export const UnfoldingLeafGlyph: React.FC<{
  open?: boolean;
  className?: string;
}> = ({open = true, className = 'w-5 h-5'}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <TeaSprigIcon className={className} />;
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 21V9.5" />
      <motion.path
        d="M12 9.5C10.5 7 10.8 4.4 12 3c1.2 1.4 1.5 4 0 6.5Z"
        initial={{scaleY: 0.65, opacity: 0.5}}
        animate={open ? {scaleY: 1, opacity: 1} : {scaleY: 0.65, opacity: 0.6}}
        style={{transformOrigin: '12px 9.5px'}}
        transition={{duration: 0.32, ease: [0.16, 1, 0.3, 1]}}
      />
      <motion.g
        initial={{rotate: 22, scale: 0.72, opacity: 0.45}}
        animate={open ? {rotate: 0, scale: 1, opacity: 1} : {rotate: 18, scale: 0.8, opacity: 0.65}}
        style={{transformOrigin: '12px 14.5px'}}
        transition={{duration: 0.36, delay: 0.04, ease: [0.16, 1, 0.3, 1]}}
      >
        <path d="M12 14.5C7.6 14.4 4.2 11.8 3.5 7.5c4.2-.2 7.6 2.1 8.5 7Z" />
        <path d="M10.8 13.4C8.9 11.7 7.1 10.3 5.4 9.3" strokeWidth={1.2} />
      </motion.g>
      <motion.g
        initial={{rotate: -22, scale: 0.72, opacity: 0.45}}
        animate={open ? {rotate: 0, scale: 1, opacity: 1} : {rotate: -18, scale: 0.8, opacity: 0.65}}
        style={{transformOrigin: '12px 16.5px'}}
        transition={{duration: 0.38, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
      >
        <path d="M12 16.5c4.4-.1 7.8-2.7 8.5-7-4.2-.2-7.6 2.1-8.5 7Z" />
        <path d="M13.2 15.4c1.9-1.7 3.7-3.1 5.4-4.1" strokeWidth={1.2} />
      </motion.g>
    </svg>
  );
};

/**
 * Vapor sutil que asciende sobre la taza al pasar el cursor o presionar en táctil (transform + opacity).
 */
export const TeaSteamOverlay: React.FC<{
  active: boolean;
  colorClass?: string;
}> = ({active, colorClass = 'text-[#246E12]'}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <svg
      viewBox="0 0 80 34"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 -top-1 -translate-x-1/2 w-20 h-9 z-10 ${colorClass}`}
    >
      <motion.path
        d="M24 30C22 24 27 19 25 13C23 8 26 4 27 2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{opacity: 0, y: 4}}
        animate={
          active
            ? {opacity: [0, 0.45, 0], y: [5, -6, -12]}
            : {opacity: 0, y: 4}
        }
        transition={
          active
            ? {duration: 2.1, repeat: Infinity, ease: 'easeOut'}
            : {duration: 0.25}
        }
      />
      <motion.path
        d="M40 31C42 24 37 18 40 12C42 7 39 3 40 1"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        initial={{opacity: 0, y: 5}}
        animate={
          active
            ? {opacity: [0, 0.55, 0], y: [6, -7, -14]}
            : {opacity: 0, y: 5}
        }
        transition={
          active
            ? {duration: 2.4, delay: 0.35, repeat: Infinity, ease: 'easeOut'}
            : {duration: 0.25}
        }
      />
      <motion.path
        d="M56 30C58 23 53 19 55 13C57 8 54 4 53 2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{opacity: 0, y: 4}}
        animate={
          active
            ? {opacity: [0, 0.42, 0], y: [5, -6, -12]}
            : {opacity: 0, y: 4}
        }
        transition={
          active
            ? {duration: 2.2, delay: 0.7, repeat: Infinity, ease: 'easeOut'}
            : {duration: 0.25}
        }
      />
    </svg>
  );
};

/**
 * Saco de yute amarrado para despacho a granel con emblema de hoja de té.
 */
export const TeaSackIcon: React.FC<TeaIconProps> = ({className = 'w-5 h-5'}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.65}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Cuello fruncido y atadura del saco */}
    <path d="M8.5 3.5h7l-1.3 3.2H9.8L8.5 3.5Z" />
    <path d="M9.2 6.7h5.6" strokeWidth={2} />
    {/* Cuerpo redondeado del saco a granel */}
    <path d="M9.8 6.7C6.8 8.3 5 11.4 5 15.2c0 3.2 1.8 5.3 7 5.3s7-2.1 7-5.3c0-3.8-1.8-6.9-4.8-8.5" />
    {/* Emblema botánico grabado en el saco */}
    <path
      d="M12 17c-2.2-.3-3.5-1.9-3.4-4.1 2.1-.1 3.5 1.3 3.4 4.1Z"
      strokeWidth={1.3}
    />
    <path
      d="M12 17c2.2-.3 3.5-1.9 3.4-4.1-2.1-.1-3.5 1.3-3.4 4.1Z"
      strokeWidth={1.3}
    />
    <path d="M12 17v-4.8" strokeWidth={1.2} />
  </svg>
);

/**
 * Cumbres andinas con andenerías de cultivo tealero y brote en ladera (Huayopata).
 */
export const AndeanTeaTerraceIcon: React.FC<TeaIconProps> = ({className = 'w-6 h-6'}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Silueta de montaña andina */}
    <path d="M2.5 19.5 9.2 7.2l3.8 5.8 3.2-4.2 5.3 10.7H2.5Z" />
    {/* Terrazas agrícolas curvas de plantación */}
    <path d="M5.2 16.5c3.8-.9 8.2-.9 13.6.2" strokeWidth={1.25} />
    <path d="M6.8 14c3.1-.7 6.5-.6 10.1.1" strokeWidth={1.25} />
    {/* Pequeño brote superior */}
    <path d="M16.2 5.2c.2-1.2 1-2.2 2.3-2.5.1 1.3-.7 2.4-2.3 2.5Z" strokeWidth={1.35} />
    <path d="M16.2 5.2c-1-.6-1.5-1.5-1.4-2.5 1 .2 1.6 1.1 1.4 2.5Z" strokeWidth={1.35} />
  </svg>
);

/**
 * Planta procesadora de té con techumbre industrial en dientes de sierra e insignia botánica.
 */
export const TeaFactoryIcon: React.FC<TeaIconProps> = ({className = 'w-4 h-4'}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.65}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Estructura de planta industrial con techo de sierra */}
    <path d="M3 20V10.5l5.5-3.2v3.2l5.5-3.2v3.2L19.5 7.3V20H3Z" />
    {/* Línea base y portón de despacho */}
    <path d="M2 20h20" />
    <path d="M14 20v-4.2h3.2V20" strokeWidth={1.3} />
    {/* Hoja de té en fachada */}
    <path d="M8.5 17.2c-1.4-.2-2.2-1.2-2.1-2.6 1.3 0 2.2.9 2.1 2.6Z" strokeWidth={1.25} />
    <path d="M8.5 17.2c1.4-.2 2.2-1.2 2.1-2.6-1.3 0-2.2.9-2.1 2.6Z" strokeWidth={1.25} />
  </svg>
);
