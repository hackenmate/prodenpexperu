import type {ProductionArea} from '../types';

export const COMPANY_CONFIG = {
  tradeName: 'PRODENPEX',
  brandMarkName: 'Té MAR',
  factoryName: 'Fábrica de Té MAR – PRODENPEX',
  activity: 'Procesamiento, fabricación y despacho mayorista a granel en sacos de té verde y té negro peruano.',
  ruc: {
    value: '20400222011',
  },
  iso9001: {
    standard: 'ISO 9001:2015',
    title: 'Sistema de Gestión de Calidad',
  },
  location: {
    placeName: 'Fábrica de Té MAR – PRODENPEX',
    address: 'Sector Yanayaco Chico s/n, distrito de Huayopata, provincia de La Convención, Cusco, Perú',
    shortAddress: 'Sector Yanayaco Chico s/n, Huayopata, La Convención, Cusco, Perú',
    district: 'Huayopata',
    province: 'La Convención',
    region: 'Cusco',
    country: 'Perú',
    googleMapsPlaceId: 'ChIJ45PzAQCHbZERvr9fVJl-iRU',
    googleMapsCoords: {
      lat: -12.9995332,
      lng: -72.5318479,
    },
    googleMapsUrl:
      'https://www.google.com/maps/place/Prodenpexperu/@-12.999724,-72.5331059,18z/data=!4m6!3m5!1s0x916d870001f393e3:0x15897e99545fbfbe!8m2!3d-12.9995332!4d-72.5318479!16s%2Fg%2F11_0npwy4c?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=-12.9995332,-72.5318479&destination_place_id=ChIJ45PzAQCHbZERvr9fVJl-iRU',
    altitudeMsnm: 1853,
    altitudeLabel: '1,853 m s. n. m.',
  },
  history: {
    familyTraditionHeadline: 'Tradición familiar vinculada a la fabricación de té',
    experienceYears: 81,
    familyYearsLabel: '81 años de trayectoria familiar',
    pillars: [
      'Tradición familiar vinculada a la elaboración e industria del té en el sur del Perú.',
      'Planta Fábrica de Té MAR – PRODENPEX ubicada en Sector Yanayaco Chico s/n, Huayopata, La Convención, Cusco.',
      'Elaboración de té verde y té negro comercializados íntegramente a granel en sacos para abastecimiento mayorista.',
      'Plantaciones propias tipo jardín en ceja de selva cusqueña.',
    ],
  },
  contact: {
    phones: [
      {
        number: '+51 984 272 761',
      },
      {
        number: '+51 989 911 414',
        whatsappHref:
          'https://wa.me/51989911414?text=' +
          encodeURIComponent(
            'Hola PRODENPEX, deseo solicitar cotización e información comercial sobre sus líneas de té verde y té negro a granel en sacos.'
          ),
      },
    ],
    emails: [
      {
        address: 'ventas@prodenpexperu.com',
        area: 'Ventas y cotizaciones',
      },
      {
        address: 'gerencia@prodenpexperu.com',
        area: 'Gerencia',
      },
      {
        address: 'info@prodenpexperu.com',
        area: 'Información general',
      },
    ],
    directNotice:
      'Atención directa de planta para pedidos mayoristas, envasadores, industria alimentaria y exportación en sacos a granel.',
  },
  markets: {
    nationalChannels: [
      {
        name: 'Autoservicios',
        detail: 'Abastecimiento mayorista para cadenas de supermercados y envasadores de marca propia.',
      },
      {
        name: 'Tiendas naturistas',
        detail: 'Suministro directo de hoja pura de té verde peruano para puntos especializados.',
      },
      {
        name: 'Hoteles y gastronomía',
        detail: 'Provisión institucional y de hospitalidad para servicios de alimentación y catering.',
      },
      {
        name: 'Venta horizontal',
        detail: 'Distribución en sacos a granel para mayoristas y mercados regionales del país.',
      },
    ],
    internationalMarkets: [
      {
        name: 'Europa',
        statusNote: 'Despacho de lotes a granel en sacos para importadores y casas envasadoras.',
      },
      {
        name: 'Estados Unidos',
        statusNote: 'Suministro industrial de té verde y té negro peruano según volumen requerido.',
      },
      {
        name: 'Sudamérica',
        statusNote: 'Comercio regional directo desde planta con logística de exportación.',
      },
    ],
  },
};

export const PRODUCTION_AREAS: ProductionArea[] = [
  {
    number: '01',
    id: 'origen-cultivo',
    title: 'Origen y cultivo del té',
    description:
      'Las hojas provienen de nuestras plantaciones en Huayopata, La Convención, Cusco, donde nuestros recolectores cosechan selectivamente brotes tiernos bajo sombra arbórea natural.',
    photoSlotLabel: 'Cosecha manual en plantaciones de Huayopata',
    image: '/assets/aistudio/image_66493ee5.png',
    objectPositionClass: 'object-[center_22%]',
  },
  {
    number: '02',
    id: 'materia-prima',
    title: 'Materia prima',
    description:
      'Traslado e ingreso a planta de sacos con hojas y brotes frescos de Camellia sinensis recién cosechados en Huayopata para alimentar nuestras líneas de té verde y té negro en Fábrica de Té MAR.',
    photoSlotLabel: 'Traslado de cosecha hacia planta',
    image: '/assets/optimized/cosecha-camioneta-huayopata.webp',
    isPortraitImage: true,
    objectPositionClass: 'object-[center_45%]',
  },
  {
    number: '03',
    id: 'procesamiento',
    title: 'Procesamiento en planta',
    description:
      'Recepción y acondicionamiento de hojas frescas en Fábrica de Té MAR – PRODENPEX, Sector Yanayaco Chico s/n, iniciando el procesamiento industrial según cada variedad.',
    photoSlotLabel: 'Recepción y proceso en planta Huayopata',
    video: '/assets/optimized/materia-prima-te-verde.mp4',
    videoPoster: '/assets/optimized/hojas-verdes-recepcion.webp',
    isPortraitVideo: true,
  },
  {
    number: '04',
    id: 'elaboracion-te',
    title: 'Elaboración de té',
    description:
      'Enrulamiento y transformación mecánica en planta para obtener nuestras dos variedades puras —té verde y té negro— comercializadas íntegramente a granel en sacos.',
    photoSlotLabel: 'Maquinaria en operación · Té verde y té negro',
    video: '/assets/optimized/procesamiento-maquina.mp4',
    videoPoster: '/assets/optimized/maquina-poster.webp',
    isPortraitVideo: true,
    teaModes: [
      {
        id: 'te-verde',
        label: 'Té Verde',
        summary:
          'Fijación temprana de la hoja fresca que conserva sus polifenoles naturales, carácter vegetal y licor verde dorado en taza.',
        powderImage: '/assets/optimized/polvo-te-verde.webp',
        powderAlt: 'Hoja procesada y polvo fino de té verde peruano Té MAR',
        cupImage: '/assets/optimized/taza-te-verde.webp',
        cupAlt: 'Taza de infusión de té verde peruano Té MAR',
      },
      {
        id: 'te-negro',
        label: 'Té Negro',
        summary:
          'Marchitamiento, enrollado en máquina y oxidación controlada que desarrollan cuerpo firme, aroma cálido y color ámbar rojizo en taza.',
        powderImage: '/assets/optimized/polvo-te-negro.webp',
        powderAlt: 'Hoja procesada y polvo fino de té negro peruano Té MAR',
        cupImage: '/assets/optimized/taza-te-negro.webp',
        cupAlt: 'Taza de infusión de té negro peruano Té MAR',
      },
    ],
  },
  {
    number: '05',
    id: 'envasado',
    title: 'Ensacado a granel',
    description:
      'Clasificación, pesaje y cierre hermético de té verde y té negro exclusivamente en sacos a granel para compradores mayoristas e industria.',
    photoSlotLabel: 'Bodega de ensacado a granel',
    image: '/assets/optimized/peru_tea_warehouse_sacks.webp',
    objectPositionClass: 'object-center',
  },
  {
    number: '06',
    id: 'productos-terminados',
    title: 'Productos terminados y despacho',
    description:
      'Lotes trazables de té verde y té negro marca Té MAR preparados en sacos a granel para despacho nacional y exportación directa desde planta.',
    photoSlotLabel: 'Despacho mayorista directo de planta',
    video: '/assets/optimized/prodenpex-saco-despacho.mp4',
    videoPoster: '/assets/optimized/prodenpex-saco-despacho-poster.webp',
    isBrandPlaceholder: true,
  },
];
