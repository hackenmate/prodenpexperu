export interface SeoMetaConfig {
  path: string;
  sectionId: string;
  title: string;
  description: string;
  changefreq: 'weekly' | 'monthly';
  priority: string;
  indexable?: boolean;
}

export const SEO_ROUTES: SeoMetaConfig[] = [
  {
    path: '/',
    sectionId: 'inicio',
    title: 'PRODENPEX | Fábrica de Té MAR en Huayopata – Té Verde y Té Negro de Cusco',
    description:
      'Fábrica de Té MAR – PRODENPEX en Huayopata, La Convención, Cusco. Procesamiento de té verde peruano, té negro peruano y suministro en sacos a granel.',
    changefreq: 'weekly',
    priority: '1.0',
  },
  {
    path: '/nosotros',
    sectionId: 'nosotros',
    title: 'Nosotros – Trayectoria Familiar y Fábrica de Té MAR en Cusco | PRODENPEX',
    description:
      'Tradición familiar vinculada al procesamiento de hojas de té y desarrollo de té verde y té negro en Fábrica de Té MAR – PRODENPEX, Sector Yanayaco Chico s/n, Huayopata.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  {
    path: '/productos',
    sectionId: 'productos',
    title: 'Líneas de Té Verde y Té Negro a Granel en Sacos | Fábrica de Té MAR – PRODENPEX',
    description:
      'Explora las dos líneas productivas de PRODENPEX: té verde peruano y té negro peruano comercializados exclusivamente a granel en sacos.',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    path: '/productos/te-verde',
    sectionId: 'productos',
    title: 'Línea de Té Verde Peruano a Granel en Sacos | Fábrica de Té MAR – PRODENPEX',
    description:
      'Té verde peruano PRODENPEX elaborado en Huayopata, Cusco y comercializado exclusivamente a granel en sacos, sin subproductos ni infusiones.',
    changefreq: 'weekly',
    priority: '0.85',
  },
  {
    path: '/productos/te-negro',
    sectionId: 'productos',
    title: 'Línea de Té Negro Peruano a Granel en Sacos | Fábrica de Té MAR – PRODENPEX',
    description:
      'Té negro peruano PRODENPEX comercializado exclusivamente a granel en sacos desde Huayopata, La Convención, Cusco, Perú.',
    changefreq: 'weekly',
    priority: '0.85',
  },
  {
    path: '/produccion-industrial',
    sectionId: 'produccion',
    title: 'Producción e Industria – Procesamiento de Té en Perú | Fábrica de Té MAR',
    description:
      'Conoce las áreas productivas de Fábrica de Té MAR – PRODENPEX: cultivo, materia prima, procesamiento, elaboración de té verde y té negro y ensacado a granel.',
    changefreq: 'monthly',
    priority: '0.85',
  },
  {
    path: '/origen-huayopata',
    sectionId: 'origen-huayopata',
    title: 'Té de Huayopata, La Convención, Cusco | Fábrica de Té MAR – PRODENPEX',
    description:
      'Huayopata, provincia de La Convención, Cusco: entorno agrícola, plantaciones tipo jardín e identidad territorial del té producido por Fábrica de Té MAR – PRODENPEX.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  {
    path: '/mercados',
    sectionId: 'mercados',
    title: 'Mercado Nacional e Internacional | Fábrica de Té MAR – PRODENPEX',
    description:
      'Proyección comercial nacional e internacional de Fábrica de Té MAR – PRODENPEX para autoservicios, tiendas naturistas, hoteles, venta horizontal y distribución.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    path: '/ubicacion-huayopata',
    sectionId: 'mapa-huayopata',
    title: 'Ubicación en Huayopata, Cusco | Mapa Fábrica de Té MAR – PRODENPEX',
    description:
      'Ubica en Google Maps el Sector Yanayaco Chico s/n en Huayopata, La Convención, Cusco, sede de Fábrica de Té MAR – PRODENPEX.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    path: '/blog-beneficios-te-peruano',
    sectionId: 'blog',
    title: 'Blog sobre Beneficios del Té Peruano y Origen | Fábrica de Té MAR – PRODENPEX',
    description:
      'Artículos informativos sobre el té verde peruano, el té negro peruano y la tradición tealera de Huayopata, La Convención, Cusco.',
    changefreq: 'weekly',
    priority: '0.85',
  },
  {
    path: '/contacto',
    sectionId: 'contacto',
    title: 'Contacto Comercial | Fábrica de Té MAR – PRODENPEX Perú',
    description:
      'Canales directos de contacto para ventas mayoristas, distribución y suministro a granel con Fábrica de Té MAR – PRODENPEX en Huayopata, Cusco.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  {
    path: '/compartir',
    sectionId: 'compartir',
    title: 'Compartir Enlace y Código QR | Fábrica de Té MAR – PRODENPEX',
    description:
      'Comparte el enlace oficial y código QR de Fábrica de Té MAR – PRODENPEX por WhatsApp, correo o redes sociales.',
    changefreq: 'monthly',
    priority: '0.4',
    indexable: false,
  },
];
