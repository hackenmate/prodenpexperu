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
    title: 'PRODENPEX | Fábrica de Té en Perú – Té Verde y Té Negro de Huayopata, Cusco',
    description:
      'PRODENPEX, fabricante de té peruano en Huayopata, La Convención, Cusco. Procesamiento de té verde peruano, té negro peruano, infusiones y suministro a granel.',
    changefreq: 'weekly',
    priority: '1.0',
  },
  {
    path: '/nosotros',
    sectionId: 'nosotros',
    title: 'Nosotros – Trayectoria Familiar y Planta en Cusco | PRODENPEX',
    description:
      'Tradición familiar vinculada al procesamiento de hojas de té y desarrollo de té verde en Sector Yanayaco Chico s/n, Huayopata, La Convención, Cusco.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  {
    path: '/productos',
    sectionId: 'productos',
    title: 'Catálogo Histórico de Productos | PRODENPEX – Proveedores de Té a Granel',
    description:
      'Explora el catálogo histórico de PRODENPEX: línea de té verde peruano, línea de té negro peruano, presentaciones a granel e infusiones.',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    path: '/productos/te-verde',
    sectionId: 'productos',
    title: 'Línea de Té Verde Peruano y a Granel | PRODENPEX Huayopata',
    description:
      'Catálogo histórico de té verde peruano PRODENPEX: puro, con durazno, mandarina, hierba luisa, a granel y en esencia elaborado en Cusco.',
    changefreq: 'weekly',
    priority: '0.85',
  },
  {
    path: '/productos/te-negro',
    sectionId: 'productos',
    title: 'Línea de Té Negro Peruano y a Granel | PRODENPEX Cusco',
    description:
      'Catálogo histórico de té negro peruano PRODENPEX: té negro puro, con canela y clavo, y té negro a granel desde Huayopata, Perú.',
    changefreq: 'weekly',
    priority: '0.85',
  },
  {
    path: '/productos/infusiones',
    sectionId: 'productos',
    title: 'Línea de Infusiones – Manzanilla y Anís | PRODENPEX Perú',
    description:
      'Infusiones tradicionales del archivo histórico de PRODENPEX: té de manzanilla y té de anís fresco elaborados en Perú.',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    path: '/produccion-industrial',
    sectionId: 'produccion',
    title: 'Producción e Industria – Procesamiento de Té en Perú | PRODENPEX',
    description:
      'Conoce las áreas productivas de PRODENPEX: cultivo, materia prima, procesamiento, elaboración de té verde y té negro, envasado y producto terminado.',
    changefreq: 'monthly',
    priority: '0.85',
  },
  {
    path: '/origen-huayopata',
    sectionId: 'origen-huayopata',
    title: 'Té de Huayopata, La Convención, Cusco | Productores de Té en Cusco',
    description:
      'Huayopata, provincia de La Convención, Cusco: entorno agrícola, plantaciones tipo jardín e identidad territorial del té producido por PRODENPEX.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  {
    path: '/mercados',
    sectionId: 'mercados',
    title: 'Mercado Nacional e Internacional | Bulk Tea Supplier Peru – PRODENPEX',
    description:
      'Proyección comercial nacional e internacional de PRODENPEX para autoservicios, tiendas naturistas, hoteles, venta horizontal y consultas de distribución.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    path: '/ubicacion-huayopata',
    sectionId: 'mapa-huayopata',
    title: 'Ubicación en Huayopata, Cusco | Mapa Fábrica PRODENPEX Perú',
    description:
      'Ubica en Google Maps el distrito de Huayopata, La Convención y Cusco, sede de la planta industrial de procesamiento de té PRODENPEX.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    path: '/blog-beneficios-te-peruano',
    sectionId: 'blog',
    title: 'Blog sobre Beneficios del Té Peruano y Origen | PRODENPEX',
    description:
      'Artículos informativos sobre el té verde peruano, el té negro, las infusiones herbales y la tradición tealera de Huayopata, Cusco.',
    changefreq: 'weekly',
    priority: '0.85',
  },
  {
    path: '/contacto',
    sectionId: 'contacto',
    title: 'Contacto Comercial y Cotizaciones | PRODENPEX Fábrica de Té en Perú',
    description:
      'Solicita cotización o consulta por ventas mayoristas, distribución y suministro a granel con PRODENPEX en Huayopata, Cusco, Perú.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  {
    path: '/compartir',
    sectionId: 'compartir',
    title: 'Compartir Enlace y Código QR | PRODENPEX – Fábrica de Té en Perú',
    description:
      'Comparte el enlace oficial y código QR de PRODENPEX por WhatsApp, correo o redes sociales.',
    changefreq: 'monthly',
    priority: '0.4',
    indexable: false,
  },
];
