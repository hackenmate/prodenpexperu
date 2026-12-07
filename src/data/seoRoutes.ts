export interface SeoMetaConfig {
  path: string;
  sectionId: string;
  footerLabel: string;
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
    footerLabel: 'Inicio',
    title: 'Fábrica de Té en Perú | Té MAR – PRODENPEX s.a.c. (Té a Granel)',
    description:
      'Fábrica de té en Perú con 81 años de trayectoria. Té verde, té negro y té rojo marca Té MAR desde Huayopata, Cusco. Cotiza directo.',
    changefreq: 'weekly',
    priority: '1.0',
  },
  {
    path: '/productos',
    sectionId: 'productos',
    footerLabel: 'Productos a granel',
    title: 'Té Perú a Granel en Sacos | Fábrica de Té MAR – PRODENPEX s.a.c.',
    description:
      'Líneas de té verde, té negro y té rojo del Perú marca Té MAR elaboradas en Huayopata, Cusco en sacos para envasadores e industria.',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    path: '/productos/te-verde',
    sectionId: 'productos',
    footerLabel: 'Té verde a granel',
    title: 'Té Verde Perú a Granel en Sacos | Fábrica de Té MAR',
    description:
      'Té verde del Perú marca Té MAR elaborado por PRODENPEX s.a.c. en Huayopata, Cusco. Hoja sin oxidar en sacos para industria.',
    changefreq: 'weekly',
    priority: '0.85',
  },
  {
    path: '/productos/te-negro',
    sectionId: 'productos',
    footerLabel: 'Té negro a granel',
    title: 'Té Negro Perú a Granel en Sacos | Fábrica de Té MAR',
    description:
      'Té negro del Perú marca Té MAR procesado por PRODENPEX s.a.c. en Huayopata, La Convención, Cusco. Oxidación completa en sacos.',
    changefreq: 'weekly',
    priority: '0.85',
  },
  {
    path: '/productos/te-rojo',
    sectionId: 'productos',
    footerLabel: 'Té rojo a granel',
    title: 'Té Rojo Perú a Granel en Sacos | Fábrica de Té MAR',
    description:
      'Té rojo del Perú marca Té MAR procesado por PRODENPEX s.a.c. en Huayopata, La Convención, Cusco. Oxidación intermedia y tono rojizo.',
    changefreq: 'weekly',
    priority: '0.85',
  },
  {
    path: '/nosotros',
    sectionId: 'nosotros',
    footerLabel: 'Nosotros',
    title: 'Fábrica de Té en Perú – 81 Años | PRODENPEX s.a.c. Té MAR',
    description:
      'Conoce PRODENPEX s.a.c., fábrica de té en Perú con 81 años de tradición familiar en Huayopata, Cusco, elaborando té verde, té negro y té rojo marca Té MAR.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  {
    path: '/origen-huayopata',
    sectionId: 'origen-huayopata',
    footerLabel: 'Origen Huayopata',
    title: 'Té de Huayopata, Cusco – Té Perú | PRODENPEX s.a.c. Té MAR',
    description:
      'Huayopata, La Convención, Cusco: zona agrícola tealera a 1,853 m s. n. m. donde PRODENPEX s.a.c. cultiva y procesa té verde, té negro y té rojo del Perú.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  {
    path: '/produccion-industrial',
    sectionId: 'produccion',
    footerLabel: 'Producción industrial',
    title: 'Producción Industrial de Té en Perú | Fábrica de Té MAR',
    description:
      'Descubre las 6 etapas productivas de la Fábrica de Té MAR – PRODENPEX s.a.c. en Perú: cultivo en jardín, cosecha manual, procesamiento y almacén de envasado.',
    changefreq: 'monthly',
    priority: '0.85',
  },
  {
    path: '/mercados',
    sectionId: 'mercados',
    footerLabel: 'Mercados y canales',
    title: 'Exportador de Té Perú a Granel | PRODENPEX s.a.c. Té MAR',
    description:
      'Fábrica de té en Perú con abastecimiento mayorista de té verde, té negro y té rojo en sacos a granel para distribuidores, industria alimentaria y farmacéutica y exportación.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    path: '/ubicacion-huayopata',
    sectionId: 'mapa-huayopata',
    footerLabel: 'Ubicación en Huayopata',
    title: 'Ubicación Fábrica de Té Perú – Huayopata | PRODENPEX s.a.c.',
    description:
      'Ubica en Google Maps nuestra fábrica de té en Perú: Sector Yanayaco Chico s/n, Huayopata, La Convención, Cusco (Fábrica de Té MAR – PRODENPEX s.a.c.).',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    path: '/blog-beneficios-te-peruano',
    sectionId: 'blog',
    footerLabel: 'Estudios complementarios',
    title: 'Estudios Complementarios y Beneficios del Té Peruano | PRODENPEX s.a.c.',
    description:
      'Estudios científicos de UNMSM, UNALM y UNT sobre el potencial antioxidante, polifenoles, flavonoides y catequinas del té verde peruano de Huayopata, Cusco.',
    changefreq: 'weekly',
    priority: '0.85',
  },
  {
    path: '/contacto',
    sectionId: 'contacto',
    footerLabel: 'Contacto comercial',
    title: 'Contacto Comercial – Fábrica de Té Perú | PRODENPEX s.a.c.',
    description:
      'Cotiza directo con nuestra fábrica de té en Perú. Despacho mayorista en sacos a granel de té verde, té negro y té rojo marca Té MAR – PRODENPEX s.a.c.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  {
    path: '/certificaciones',
    sectionId: 'certificaciones',
    footerLabel: 'Certificado ISO 9001',
    title: 'Certificado ISO 9001:2015 | Fábrica de Té MAR – PRODENPEX s.a.c.',
    description:
      'Certificado oficial ISO 9001:2015 emitido por SMC para PRODENPEX s.a.c. – Fábrica de Té MAR en Huayopata, La Convención, Cusco.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    path: '/compartir',
    sectionId: 'compartir',
    footerLabel: 'Compartir enlace y QR',
    title: 'Compartir Enlace y Código QR | PRODENPEX s.a.c. – Té MAR',
    description:
      'Comparte el enlace oficial y código QR de PRODENPEX s.a.c. – Fábrica de Té MAR por WhatsApp, correo o redes sociales.',
    changefreq: 'monthly',
    priority: '0.4',
    indexable: false,
  },
];
