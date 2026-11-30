import React, {useState} from 'react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {assetUrl, navigateToSeoRoute, withBasePath} from '../seo';
import {SLIDE_EASE, SlideProgressBar} from './MotionPrimitives';

interface NavbarProps {
  activePath: string;
}

const NAV_ITEMS = [
  {label: 'Nosotros', path: '/nosotros', sectionId: 'nosotros'},
  {label: 'Productos', path: '/productos', sectionId: 'productos'},
  {label: 'Producción', path: '/produccion-industrial', sectionId: 'produccion'},
  {label: 'Huayopata', path: '/origen-huayopata', sectionId: 'origen-huayopata'},
  {label: 'Blog', path: '/blog-beneficios-te-peruano', sectionId: 'blog'},
];

export const Navbar: React.FC<NavbarProps> = ({activePath}) => {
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

  return (
    <header className="sticky top-0 z-40 bg-[#092808]/95 backdrop-blur-sm border-b border-white/10 text-white">
      <div className="max-w-[1440px] mx-auto h-[72px] sm:h-20 px-6 md:px-10 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark with official PRODENPEX logo */}
        <a
          href={withBasePath('/')}
          onClick={(e) => handleNavClick(e, '/', 'inicio')}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] rounded group"
          aria-label="PRODENPEX – Fábrica de Té en Perú, Ir al inicio"
        >
          <img
            src={assetUrl('/assets/optimized/prodenpex-logo.webp')}
            alt="Logo Té Mar PRODENPEX"
            width={56}
            height={56}
            decoding="async"
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-md object-contain bg-[#061C05]/50 border border-[#EAC100]/45 shrink-0 transition-transform duration-200 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <span className="font-display text-2xl sm:text-[26px] font-extrabold tracking-wide uppercase text-white">
            PRODENPEX
          </span>
        </a>

        {/* Zone 2: 5 concise single-line SEO navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/85"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activePath === item.path ||
              (item.path === '/productos' && activePath.startsWith('/productos/'));
            return (
              <a
                key={item.path}
                href={withBasePath(item.path)}
                onClick={(e) => handleNavClick(e, item.path, item.sectionId)}
                className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 ${
                  isActive ? 'text-[#EAC100]' : 'hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{type: 'spring', stiffness: 420, damping: 32}}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#EAC100]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA button */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.a
            whileHover={{y: -1}}
            whileTap={{scale: 0.98}}
            href={withBasePath('/contacto')}
            onClick={(e) => handleNavClick(e, '/contacto', 'contacto')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-[#EAC100] border border-[#EAC100]/75 hover:bg-[#EAC100] hover:text-[#092808] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Contacto comercial</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-white hover:text-[#EAC100] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100]"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Presentation-style Reading / Slide Progress Bar */}
      <SlideProgressBar />

      {/* Mobile responsive navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -10}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -10}}
            transition={{duration: 0.22, ease: SLIDE_EASE}}
            className="lg:hidden bg-[#092808] border-b border-white/15 px-6 py-5 space-y-3 shadow-xl"
          >
            <nav className="flex flex-col space-y-2" aria-label="Navegación móvil">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.path}
                  href={withBasePath(item.path)}
                  onClick={(e) => handleNavClick(e, item.path, item.sectionId)}
                  className="py-2.5 px-2 text-base font-medium text-white/90 hover:text-[#EAC100] border-b border-white/10"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={withBasePath('/contacto')}
                onClick={(e) => handleNavClick(e, '/contacto', 'contacto')}
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold bg-[#EAC100] text-[#092808]"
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
