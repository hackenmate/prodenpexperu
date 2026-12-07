import React, {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {COMPANY_CONFIG} from '../data/companyConfig';
import {assetUrl, navigateToSeoRoute, withBasePath} from '../seo';
import {SLIDE_EASE, SlideProgressBar} from './MotionPrimitives';
import {TeaButton} from './TeaButton';
import {TeaSprigIcon} from './TeaIcons';

interface NavbarProps {
  activeSectionId: string;
  onOpenLogoZoom: () => void;
}

const NAV_ITEMS = [
  {label: 'Productos', path: '/productos', sectionId: 'productos'},
  {label: 'Nosotros', path: '/nosotros', sectionId: 'nosotros'},
  {label: 'Huayopata', path: '/origen-huayopata', sectionId: 'origen-huayopata'},
  {label: 'Producción', path: '/produccion-industrial', sectionId: 'produccion'},
  {label: 'Estudios', path: '/blog-beneficios-te-peruano', sectionId: 'blog'},
];

export const Navbar: React.FC<NavbarProps> = ({activeSectionId, onOpenLogoZoom}) => {
  const prefersReducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    sectionId: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    navigateToSeoRoute(path, sectionId);
  };

  const isContactoActive = activeSectionId === 'contacto';

  return (
    <header className="sticky top-0 z-40 bg-[#123E10] border-b border-white/15 text-white">
      <div className="max-w-[1440px] mx-auto h-16 sm:h-20 px-4 sm:px-6 md:px-10 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Lockup */}
        <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
          <button
            type="button"
            onClick={onOpenLogoZoom}
            aria-label="Ampliar logo oficial Té MAR PRODENPEX s.a.c."
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg overflow-hidden bg-[#10360E] border border-[#EAC100]/55 shrink-0 transition-transform duration-150 hover:scale-[1.04] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] cursor-zoom-in"
          >
            <img
              src={assetUrl(COMPANY_CONFIG.logo.src)}
              alt={COMPANY_CONFIG.logo.alt}
              width={48}
              height={48}
              decoding="async"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </button>
          <a
            href={withBasePath('/')}
            onClick={(e) => handleNavClick(e, '/', 'inicio')}
            className="inline-flex items-center min-h-[44px] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] px-1"
            aria-label="PRODENPEX s.a.c., Ir al inicio"
          >
            <span className="font-display text-xl sm:text-2xl md:text-[26px] font-extrabold tracking-wide uppercase text-white whitespace-nowrap">
              PRODENPEX{' '}
              <span className="normal-case font-sans text-xs sm:text-sm font-semibold tracking-normal text-[#EAC100]">
                s.a.c.
              </span>
            </span>
          </a>
        </div>

        {/* Zone 2: Clean Single-Line Navigation with Expressive Active Section Indicator */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-white/90"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSectionId === item.sectionId;
            return (
              <a
                key={item.path}
                href={withBasePath(item.path)}
                onClick={(e) => handleNavClick(e, item.path, item.sectionId)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-2.5 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] active:scale-[0.97] ${
                  isActive ? 'text-[#EAC100] font-semibold' : 'text-white/90 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'navbar-active-leaf'}
                    transition={{type: 'spring', stiffness: 460, damping: 32}}
                    className="inline-flex items-center text-[#EAC100]"
                    aria-hidden="true"
                  >
                    <TeaSprigIcon className="w-3.5 h-3.5" />
                  </motion.span>
                )}
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'navbar-active-indicator'}
                    transition={{type: 'spring', stiffness: 440, damping: 30}}
                    className="absolute left-2.5 right-2.5 bottom-1 h-[2.5px] rounded-full bg-[#EAC100]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (Internal route -> no external arrow) */}
        <div className="flex items-center gap-3 shrink-0">
          <TeaButton
            href={withBasePath('/contacto')}
            onClick={(e) => handleNavClick(e, '/contacto', 'contacto')}
            aria-current={isContactoActive ? 'location' : undefined}
            variant={isContactoActive ? 'primary' : 'secondary'}
            surface="dark"
            className="hidden sm:inline-flex"
          >
            Contacto comercial
          </TeaButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl bg-white/10 border border-white/20 text-white hover:text-[#EAC100] hover:border-[#EAC100]/60 active:scale-[0.95] transition-[transform,background-color,color,border-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] cursor-pointer"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="menu-close"
                  initial={prefersReducedMotion ? false : {opacity: 0, rotate: -45, scale: 0.85}}
                  animate={{opacity: 1, rotate: 0, scale: 1}}
                  exit={prefersReducedMotion ? undefined : {opacity: 0, rotate: 45, scale: 0.85}}
                  transition={{duration: 0.14}}
                >
                  <X className="w-6 h-6" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu-open"
                  initial={prefersReducedMotion ? false : {opacity: 0, rotate: 45, scale: 0.85}}
                  animate={{opacity: 1, rotate: 0, scale: 1}}
                  exit={prefersReducedMotion ? undefined : {opacity: 0, rotate: -45, scale: 0.85}}
                  transition={{duration: 0.14}}
                >
                  <Menu className="w-6 h-6" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      <SlideProgressBar />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={prefersReducedMotion ? undefined : {opacity: 0, y: -8}}
            transition={{duration: 0.2, ease: SLIDE_EASE}}
            className="lg:hidden bg-[#10360E] border-b border-white/15 px-5 py-5 space-y-2"
          >
            <nav className="flex flex-col space-y-1" aria-label="Navegación móvil">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSectionId === item.sectionId;
                return (
                  <motion.a
                    key={item.path}
                    href={withBasePath(item.path)}
                    onClick={(e) => handleNavClick(e, item.path, item.sectionId)}
                    aria-current={isActive ? 'location' : undefined}
                    initial={prefersReducedMotion ? false : {opacity: 0, x: -8}}
                    animate={{opacity: 1, x: 0}}
                    transition={{duration: 0.18, delay: prefersReducedMotion ? 0 : idx * 0.03, ease: SLIDE_EASE}}
                    className={`min-h-[44px] flex items-center justify-between px-3.5 rounded-xl text-base font-medium transition-colors active:scale-[0.98] ${
                      isActive
                        ? 'bg-white/12 text-[#EAC100] font-semibold'
                        : 'text-white/95 hover:bg-white/8 hover:text-[#EAC100]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <TeaSprigIcon className="w-4 h-4 text-[#EAC100]" />}
                  </motion.a>
                );
              })}
              <div className="pt-3">
                <TeaButton
                  href={withBasePath('/contacto')}
                  onClick={(e) => handleNavClick(e, '/contacto', 'contacto')}
                  variant="primary"
                  surface="dark"
                  className="w-full"
                >
                  Cotizar con planta comercial
                </TeaButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
