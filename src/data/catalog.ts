import {HistoricalProduct, ProductLineMeta} from '../types';

export const PRODUCT_LINES: ProductLineMeta[] = [
  {
    id: 'te-verde',
    slug: 'te-verde',
    numberLabel: '01 / LÍNEA HISTÓRICA',
    name: 'Línea de té verde',
    subtitle: 'Variedades puras, combinaciones aromáticas, formato a granel y esencia.',
    description:
      'El desarrollo de productos de té verde forma parte central de la trayectoria industrial de PRODENPEX en Huayopata, Cusco. La vigencia comercial actual de cada presentación se confirma al momento de la consulta.',
    coverImage: '/assets/optimized/green_tea_leaves_macro.webp',
  },
  {
    id: 'te-negro',
    slug: 'te-negro',
    numberLabel: '02 / LÍNEA HISTÓRICA',
    name: 'Línea de té negro',
    subtitle: 'Té negro clásico puro, mezcla especiada con canela y clavo, y venta a granel.',
    description:
      'Elaboración tradicional de té negro peruano orientado a canales mayoristas, hotelería y distribución comercial. La disponibilidad de lotes vigentes se valida por pedido.',
    coverImage: '/assets/optimized/black_tea_leaves_macro.webp',
  },
  {
    id: 'infusiones',
    slug: 'infusiones',
    numberLabel: '03 / LÍNEA HISTÓRICA',
    name: 'Línea de infusiones',
    subtitle: 'Infusiones herbales tradicionales registradas en el catálogo histórico.',
    description:
      'Complemento botánico del portafolio histórico de PRODENPEX con manzanilla y anís fresco. Su producción y stock actual están sujetos a confirmación comercial.',
    coverImage: '/assets/optimized/blog_peru_tea_cup.webp',
  },
];

export const HISTORICAL_PRODUCTS: HistoricalProduct[] = [
  // LÍNEA DE TÉ VERDE
  {
    id: 'te-verde-puro',
    lineId: 'te-verde',
    name: 'Té verde puro',
    image: '/assets/optimized/green_tea_leaves_macro.webp',
    description:
      'Producto histórico elaborado a partir de hojas de té verde procesadas en Huayopata, sin adición de saborizantes.',
    characteristics: [
      'Perfil vegetal limpio de hoja de té verde peruano',
      'Procesamiento orientado a conservar el color y aroma natural de la hoja',
      'Base del portafolio de té verde de PRODENPEX',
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
    image: '/assets/optimized/blog_peru_tea_cup.webp',
    description:
      'Combinación registrada en el catálogo histórico que integra té verde con notas frutales de durazno.',
    characteristics: [
      'Mezcla aromática de té verde con perfil frutal',
      'Diseñada históricamente para consumo en infusión y canales minoristas',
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
    image: '/assets/optimized/green_tea_leaves_macro.webp',
    description:
      'Variedad histórica de té verde aromatizada con notas cítricas de mandarina.',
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
    image: '/assets/optimized/blog_peru_tea_cup.webp',
    description:
      'Mezcla histórica peruana de té verde con hierba luisa, valorada por su aroma herbal cítrico.',
    characteristics: [
      'Integración de hoja de té verde con hierba luisa tradicional',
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
    image: '/assets/optimized/export_tea_logistics.webp',
    description:
      'Suministro mayorista de té verde peruano sin fraccionamiento minorista, orientado a envasadores y distribuidores.',
    characteristics: [
      'Formato industrial para reenvasado, mezclas o uso institucional',
      'Procesado en la planta de Huayopata, La Convención, Cusco',
    ],
    presentations: ['Formato a granel (pesos y empaques por confirmar según pedido)'],
    commercialInfo:
      'Orientado a proveedores de té a granel, hoteles y distribuidores mayoristas. Disponibilidad sujeta a consulta.',
    availabilityStatus: 'por_confirmar',
    availabilityLabel: 'Catálogo histórico · Vigencia por confirmar',
  },
  {
    id: 'te-verde-en-esencia',
    lineId: 'te-verde',
    name: 'Té verde en esencia',
    image: '/assets/optimized/green_tea_leaves_macro.webp',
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
    image: '/assets/optimized/black_tea_leaves_macro.webp',
    description:
      'Té negro peruano clásico elaborado mediante el procesamiento tradicional de hojas de té en Cusco.',
    characteristics: [
      'Infusión tradicional de té negro sin mezclas añadidas',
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
    image: '/assets/optimized/black_tea_leaves_macro.webp',
    description:
      'Mezcla especiada histórica que combina té negro peruano con aromas tradicionales de canela y clavo.',
    characteristics: [
      'Perfil especiado de alta aceptación en consumo tradicional',
      'Registrado en el catálogo histórico de PRODENPEX',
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
    image: '/assets/optimized/export_tea_logistics.webp',
    description:
      'Té negro peruano en formato a granel destinado a compradores mayoristas, industria alimentaria y envasadores.',
    characteristics: [
      'Suministro directo de fábrica en formato no fraccionado',
      'Apto para evaluación de distribuidores nacionales e internacionales',
    ],
    presentations: ['Empaque a granel (especificaciones según requerimiento comercial)'],
    commercialInfo:
      'Ideal para consultas de proveedores de té a granel. Disponibilidad vigente sujeta a confirmación.',
    availabilityStatus: 'por_confirmar',
    availabilityLabel: 'Catálogo histórico · Vigencia por confirmar',
  },

  // LÍNEA DE INFUSIONES
  {
    id: 'te-de-manzanilla',
    lineId: 'infusiones',
    name: 'Té de manzanilla',
    image: '/assets/optimized/blog_peru_tea_cup.webp',
    description:
      'Infusión herbal tradicional de manzanilla incluida en la línea histórica de infusiones de PRODENPEX.',
    characteristics: [
      'Infusión herbal clásica libre de teína',
      'Orientada históricamente a canales de consumo masivo y hotelería',
    ],
    presentations: ['Presentación sujeta a verificación de catálogo vigente'],
    commercialInfo:
      'Registro histórico de la línea de infusiones. Consulta disponibilidad actual.',
    availabilityStatus: 'por_confirmar',
    availabilityLabel: 'Catálogo histórico · Vigencia por confirmar',
  },
  {
    id: 'te-de-anis-fresco',
    lineId: 'infusiones',
    name: 'Té de anís fresco',
    image: '/assets/optimized/blog_peru_tea_cup.webp',
    description:
      'Infusión aromática de anís fresco registrada dentro de la línea histórica de infusiones.',
    characteristics: [
      'Infusión digestiva tradicional peruana',
      'Presente en los registros históricos de distribución comercial',
    ],
    presentations: ['Presentación comercial por confirmar'],
    commercialInfo:
      'Artículo histórico de la línea de infusiones. Vigencia actual pendiente de confirmación.',
    availabilityStatus: 'por_confirmar',
    availabilityLabel: 'Catálogo histórico · Vigencia por confirmar',
  },
];
