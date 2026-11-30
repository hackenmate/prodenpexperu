import {HistoricalProduct, ProductLineMeta} from '../types';

export const PRODUCT_LINES: ProductLineMeta[] = [
  {
    id: 'te-verde',
    slug: 'te-verde',
    numberLabel: '01 / LÍNEA HISTÓRICA',
    name: 'Línea de té verde',
    subtitle: 'Variedades puras, combinaciones aromáticas, formato en sacos a granel y esencia.',
    description:
      'El desarrollo de productos de té verde forma parte central de la trayectoria industrial de Fábrica de Té MAR – PRODENPEX en Huayopata, La Convención, Cusco. La vigencia comercial actual de cada presentación se confirma al momento de la consulta.',
    coverImage: '/src/assets/images/peru_green_tea_huayopata_1796053835723.jpg',
  },
  {
    id: 'te-negro',
    slug: 'te-negro',
    numberLabel: '02 / LÍNEA HISTÓRICA',
    name: 'Línea de té negro',
    subtitle: 'Té negro clásico puro, mezcla especiada con canela y clavo, y venta en sacos a granel.',
    description:
      'Elaboración tradicional de té negro peruano en Fábrica de Té MAR – PRODENPEX orientado a canales mayoristas, hotelería y distribución comercial. La disponibilidad de lotes vigentes se valida por pedido.',
    coverImage: '/src/assets/images/peru_black_tea_huayopata_1796053836868.jpg',
  },
];

export const HISTORICAL_PRODUCTS: HistoricalProduct[] = [
  // LÍNEA DE TÉ VERDE
  {
    id: 'te-verde-puro',
    lineId: 'te-verde',
    name: 'Té verde puro',
    image: '/src/assets/images/peru_green_tea_huayopata_1796053835723.jpg',
    description:
      'Producto histórico elaborado a partir de hojas de té verde procesadas en Huayopata, La Convención, sin adición de saborizantes.',
    characteristics: [
      'Perfil vegetal limpio de hoja de té verde peruano de La Convención',
      'Procesamiento orientado a conservar el color y aroma natural de la hoja',
      'Base del portafolio de té verde de Fábrica de Té MAR – PRODENPEX',
    ],
    presentations: ['Presentaciones comerciales y formato mayorista (sujeto a confirmación)'],
    commercialInfo:
      'Referencia del catálogo histórico. Consulta por disponibilidad actual, volúmenes y formatos vigentes.',
    availabilityStatus: 'por_confirmar',
    availabilityLabel: 'Catálogo histórico · Vigencia por confirmar',
  },
  {
    id: 'te-verde-durazno',
    lineId: 'te-verde',
    name: 'Té verde con durazno',
    image: '/src/assets/images/peru_tea_cup_cusco_1796053838546.jpg',
    description:
      'Combinación registrada en el catálogo histórico que integra té verde peruano con notas frutales de durazno.',
    characteristics: [
      'Mezcla aromática de té verde con perfil frutal',
      'Diseñada históricamente para consumo diario y canales minoristas',
    ],
    presentations: ['Presentación comercial por confirmar según lote'],
    commercialInfo:
      'Producto perteneciente al registro histórico de PRODENPEX. Vigencia de producción actual pendiente de confirmación.',
    availabilityStatus: 'por_confirmar',
    availabilityLabel: 'Catálogo histórico · Vigencia por confirmar',
  },
  {
    id: 'te-verde-mandarina',
    lineId: 'te-verde',
    name: 'Té verde con mandarina',
    image: '/src/assets/images/peru_green_tea_huayopata_1796053835723.jpg',
    description:
      'Variedad histórica de té verde peruano aromatizada con notas cítricas de mandarina.',
    characteristics: [
      'Combinación cítrica orientada a tiendas naturistas y autoservicios',
      'Parte del desarrollo histórico de la línea de té verde',
    ],
    presentations: ['Presentación comercial sujeta a confirmación vigente'],
    commercialInfo:
      'Consulta con el área comercial para validar vigencia actual o fabricación bajo pedido.',
    availabilityStatus: 'por_confirmar',
    availabilityLabel: 'Catálogo histórico · Vigencia por confirmar',
  },
  {
    id: 'te-verde-hierba-luisa',
    lineId: 'te-verde',
    name: 'Té verde con hierba luisa',
    image: '/src/assets/images/peru_tea_cup_cusco_1796053838546.jpg',
    description:
      'Mezcla histórica peruana de té verde con hierba luisa, valorada por su aroma fresco y notas cítricas.',
    characteristics: [
      'Integración de hoja de té verde de Huayopata con hierba luisa tradicional',
      'Perfil aromático fresco orientado a consumo diario e institucional',
    ],
    presentations: ['Presentación comercial y empaque por confirmar'],
    commercialInfo:
      'Registro histórico de línea. Solicita confirmación de stock y condiciones de distribución.',
    availabilityStatus: 'por_confirmar',
    availabilityLabel: 'Catálogo histórico · Vigencia por confirmar',
  },
  {
    id: 'te-verde-a-granel',
    lineId: 'te-verde',
    name: 'Té verde a granel',
    image: '/src/assets/images/peru_tea_warehouse_sacks_1796053839949.jpg',
    description:
      'Suministro mayorista en sacos de té verde peruano sin fraccionamiento minorista, orientado a envasadores y distribuidores.',
    characteristics: [
      'Formato industrial en sacos para reenvasado, mezclas o uso institucional',
      'Procesado en la Fábrica de Té MAR – PRODENPEX, Sector Yanayaco Chico, Huayopata',
    ],
    presentations: ['Formato en sacos a granel (pesos y empaques por confirmar según pedido)'],
    commercialInfo:
      'Orientado a compradores de té a granel, hoteles y distribuidores mayoristas. Disponibilidad sujeta a consulta.',
    availabilityStatus: 'por_confirmar',
    availabilityLabel: 'Catálogo histórico · Vigencia por confirmar',
  },
  {
    id: 'te-verde-en-esencia',
    lineId: 'te-verde',
    name: 'Té verde en esencia',
    image: '/src/assets/images/peru_green_tea_huayopata_1796053835723.jpg',
    description:
      'Presentación histórica registrada en el catálogo de PRODENPEX bajo formato concentrado o en esencia.',
    characteristics: [
      'Variante histórica de la línea de té verde',
      'Orientada históricamente a preparación rápida y usos comerciales',
    ],
    presentations: ['Formato en esencia (especificaciones vigentes por confirmar)'],
    commercialInfo:
      'Artículo del archivo histórico cuyo estado de producción actual debe confirmarse con el equipo comercial.',
    availabilityStatus: 'por_confirmar',
    availabilityLabel: 'Catálogo histórico · Vigencia por confirmar',
  },

  // LÍNEA DE TÉ NEGRO
  {
    id: 'te-negro-puro',
    lineId: 'te-negro',
    name: 'Té negro puro',
    image: '/src/assets/images/peru_black_tea_huayopata_1796053836868.jpg',
    description:
      'Té negro peruano clásico elaborado mediante el procesamiento tradicional de hojas de té en Huayopata, La Convención, Cusco.',
    characteristics: [
      'Té negro tradicional de La Convención sin mezclas añadidas',
      'Producto representativo para autoservicios, hoteles y venta horizontal',
    ],
    presentations: ['Formatos comerciales y presentaciones por confirmar'],
    commercialInfo:
      'Referencia principal de la línea de té negro. Consulta vigencia actual y volumen mínimo de pedido.',
    availabilityStatus: 'por_confirmar',
    availabilityLabel: 'Catálogo histórico · Vigencia por confirmar',
  },
  {
    id: 'te-negro-canela-clavo',
    lineId: 'te-negro',
    name: 'Té negro con canela y clavo',
    image: '/src/assets/images/peru_black_tea_huayopata_1796053836868.jpg',
    description:
      'Mezcla especiada histórica que combina té negro peruano con aromas tradicionales de canela y clavo.',
    characteristics: [
      'Perfil especiado de alta aceptación en consumo tradicional peruano',
      'Registrado en el catálogo histórico de Fábrica de Té MAR – PRODENPEX',
    ],
    presentations: ['Presentación comercial sujeta a confirmación de línea'],
    commercialInfo:
      'Consulta disponibilidad actual de fabricación o condiciones de pedido mayorista.',
    availabilityStatus: 'por_confirmar',
    availabilityLabel: 'Catálogo histórico · Vigencia por confirmar',
  },
  {
    id: 'te-negro-a-granel',
    lineId: 'te-negro',
    name: 'Té negro a granel',
    image: '/src/assets/images/peru_tea_warehouse_sacks_1796053839949.jpg',
    description:
      'Té negro peruano en formato en sacos a granel destinado a compradores mayoristas, industria alimentaria y envasadores.',
    characteristics: [
      'Suministro directo de Fábrica de Té MAR – PRODENPEX en sacos sin fraccionar',
      'Apto para evaluación de distribuidores nacionales e internacionales',
    ],
    presentations: ['Empaque en sacos a granel (especificaciones según requerimiento comercial)'],
    commercialInfo:
      'Ideal para consultas de té negro en sacos a granel. Disponibilidad vigente sujeta a confirmación.',
    availabilityStatus: 'por_confirmar',
    availabilityLabel: 'Catálogo histórico · Vigencia por confirmar',
  },
];
