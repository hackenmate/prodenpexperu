import React, {useState} from 'react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {COMPANY_CONFIG} from '../data/companyConfig';
import {assetUrl, navigateToSeoRoute, withBasePath} from '../seo';
import {SLIDE_EASE, SlideProgressBar} from './MotionPrimitives';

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
    <header className="sticky top-0 z-40 bg-[#123E10]/95 backdrop-blur-md border-b border-white/15 text-white shadow-sm">
      <div className="max-w-[1440px] mx-auto h-16 sm:h-20 px-4 sm:px-6 md:px-10 flex items-center justify-between gap-3 sm:gap-8">
        <div className="flex items-center gap-2.5 sm:gap-3.5 whitespace-nowrap shrink-0">
          <button
            type="button"
            onClick={onOpenLogoZoom}
            aria-label="Ampliar logo oficial Té MAR PRODENPEX s.a.c."
            className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl overflow-hidden bg-[#10360E]/60 border border-[#EAC100]/45 shrink-0 transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] cursor-zoom-in"
          >
            <img
              src={assetUrl(COMPANY_CONFIG.logo.src)}
              alt={COMPANY_CONFIG.logo.alt}
              width={56}
              height={56}
              decoding="async"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </button>
          <a
            href={withBasePath('/')}
            onClick={(e) => handleNavClick(e, '/', 'inicio')}
            className="inline-flex items-center min-h-[44px] rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100]"
            aria-label="PRODENPEX s.a.c. – Fábrica de Té MAR, Ir al inicio"
          >
            <span className="font-display text-xl sm:text-2xl md:text-[28px] font-extrabold tracking-wide uppercase text-white whitespace-nowrap">
              PRODENPEX{' '}
              <span className="normal-case font-sans text-xs sm:text-base font-semibold tracking-normal text-[#EAC100]">
                s.a.c.
              </span>
            </span>
          </a>
        </div>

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
                className={`relative whitespace-nowrap shrink-0 inline-flex items-center min-h-[44px] px-2 rounded-lg transition-colors duration-150 ${
                  isActive ? 'text-[#EAC100] font-semibold' : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{type: 'spring', stiffness: 420, damping: 32}}
                    className="absolute left-2 right-2 bottom-1.5 h-[2.5px] rounded-full bg-[#EAC100]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={withBasePath('/contacto')}
            onClick={(e) => handleNavClick(e, '/contacto', 'contacto')}
            aria-current={isContactoActive ? 'location' : undefined}
            className={`hidden sm:inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-200 whitespace-nowrap shrink-0 ${
              isContactoActive
                ? 'bg-[#EAC100] text-[#174B14] border-[#EAC100] shadow-sm'
                : 'text-[#EAC100] border-[#EAC100]/75 hover:bg-[#EAC100] hover:text-[#174B14]'
            }`}
          >
            <span>Contacto comercial</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl bg-white/10 text-white hover:text-[#EAC100] hover:bg-white/15 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <SlideProgressBar />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -10}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -10}}
            transition={{duration: 0.2, ease: SLIDE_EASE}}
            className="lg:hidden bg-[#123E10] border-b border-white/15 px-6 py-5 space-y-2 shadow-xl"
          >
            <nav className="flex flex-col space-y-1.5" aria-label="Navegación móvil">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSectionId === item.sectionId;
                return (
                  <a
                    key={item.path}
                    href={withBasePath(item.path)}
                    onClick={(e) => handleNavClick(e, item.path, item.sectionId)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`min-h-[44px] flex items-center px-3.5 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-white/10 text-[#EAC100] font-semibold'
                        : 'text-white/90 hover:bg-white/5 hover:text-[#EAC100]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href={withBasePath('/contacto')}
                onClick={(e) => handleNavClick(e, '/contacto', 'contacto')}
                className="mt-3 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-full text-sm font-bold uppercase tracking-wider bg-[#EAC100] text-[#174B14] shadow-sm"
              >
                <span>Contacto comercial</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
