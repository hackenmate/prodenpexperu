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
      'Las hojas provienen de nuestras plantaciones en Huayopata, La Convención, Cusco, donde cultivamos lotes tipo jardín bajo sombra arbórea natural.',
    photoSlotLabel: 'Cultivo bajo sombra en ceja de selva',
    image: '/assets/aistudio/image_9e4ccd04.png',
    objectPositionClass: 'object-[center_58%]',
  },
  {
    number: '02',
    id: 'materia-prima',
    title: 'Materia prima',
    description:
      'Recepción y selección manual de hojas y brotes frescos de Camellia sinensis para alimentar nuestras líneas de té verde y té negro en Fábrica de Té MAR.',
    photoSlotLabel: 'Cosecha manual de brotes frescos',
    image: '/assets/aistudio/image_66493ee5.png',
    objectPositionClass: 'object-[center_28%]',
  },
  {
    number: '03',
    id: 'procesamiento',
    title: 'Procesamiento en planta',
    description:
      'Transformación industrial de la hoja de té en Fábrica de Té MAR – PRODENPEX, Sector Yanayaco Chico s/n, siguiendo flujos diferenciados por variedad.',
    photoSlotLabel: 'Línea industrial en planta Huayopata',
    image: '/assets/optimized/tea_factory_conveyor.webp',
    objectPositionClass: 'object-center',
  },
  {
    number: '04',
    id: 'elaboracion-te-verde',
    title: 'Elaboración de té verde',
    description:
      'Fijación temprana de la hoja fresca que preserva el carácter vegetal, color natural y polifenoles, destinada íntegramente a venta a granel en sacos.',
    photoSlotLabel: 'Proceso de té verde peruano',
    image: '/assets/optimized/peru_green_tea_huayopata.webp',
    objectPositionClass: 'object-center',
  },
  {
    number: '05',
    id: 'elaboracion-te-negro',
    title: 'Elaboración de té negro',
    description:
      'Marchitamiento, enrollado y oxidación controlada que brindan cuerpo firme y aroma cálido para comercialización directa en sacos a granel.',
    photoSlotLabel: 'Proceso de té negro peruano',
    image: '/assets/optimized/peru_black_tea_huayopata.webp',
    objectPositionClass: 'object-center',
  },
  {
    number: '06',
    id: 'envasado',
    title: 'Ensacado a granel',
    description:
      'Clasificación, pesaje y cierre hermético de té verde y té negro exclusivamente en sacos a granel para compradores mayoristas e industria.',
    photoSlotLabel: 'Bodega de ensacado a granel',
    image: '/assets/optimized/peru_tea_warehouse_sacks.webp',
    objectPositionClass: 'object-center',
  },
  {
    number: '07',
    id: 'productos-terminados',
    title: 'Productos terminados y despacho',
    description:
      'Lotes trazables de té verde y té negro marca Té MAR preparados en sacos a granel para despacho nacional y exportación directa desde planta.',
    photoSlotLabel: 'Despacho mayorista directo de planta',
    isBrandPlaceholder: true,
  },
];
