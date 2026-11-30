import {HistoricalProduct, ProductLineMeta} from '../types';

export const PRODUCT_LINES: ProductLineMeta[] = [
  {
    id: 'te-verde',
    slug: 'te-verde',
    numberLabel: '01 / LÍNEA A GRANEL',
    name: 'Línea de té verde',
    description:
      'PRODENPEX elabora y comercializa té verde peruano marca Té MAR exclusivamente a granel en sacos desde Fábrica de Té MAR en Huayopata, La Convención, Cusco.',
  },
  {
    id: 'te-negro',
    slug: 'te-negro',
    numberLabel: '02 / LÍNEA A GRANEL',
    name: 'Línea de té negro',
    description:
      'Elaboración tradicional de té negro peruano marca Té MAR en Fábrica de Té MAR – PRODENPEX, suministrado íntegramente a granel en sacos sin subproductos.',
  },
];

export const HISTORICAL_PRODUCTS: HistoricalProduct[] = [
  {
    id: 'te-verde-a-granel',
    lineId: 'te-verde',
    name: 'Té verde a granel en sacos',
    image: '/assets/optimized/peru_green_tea_huayopata.webp',
    description:
      'Té verde peruano puro de Huayopata comercializado exclusivamente a granel en sacos, sin mezclas, subproductos ni fraccionamiento en infusiones.',
    characteristics: [
      'Hoja de té verde peruano de La Convención procesada sin oxidación prolongada',
      'Comercialización exclusiva a granel en sacos para envasadores, distribuidores e industria',
      'Procesado en Fábrica de Té MAR – PRODENPEX, Sector Yanayaco Chico s/n, Huayopata',
    ],
    presentations: ['Exclusivamente a granel en sacos para despacho mayorista e industrial'],
    commercialInfo:
      'Suministro directo desde planta en sacos a granel. Solicita cotización por lote o volumen anual.',
    availabilityLabel: 'Venta exclusiva a granel en sacos · Despacho mayorista',
  },
  {
    id: 'te-negro-a-granel',
    lineId: 'te-negro',
    name: 'Té negro a granel en sacos',
    image: '/assets/optimized/peru_black_tea_huayopata.webp',
    description:
      'Té negro peruano puro elaborado en Huayopata y comercializado únicamente a granel en sacos, sin subproductos ni mezclas aromatizadas.',
    characteristics: [
      'Hoja de té negro tradicional de La Convención con oxidación controlada',
      'Suministro exclusivo directo de fábrica en sacos a granel',
      'Ideal para compradores mayoristas, industria alimentaria y envasadores',
    ],
    presentations: ['Exclusivamente a granel en sacos según especificación de pedido'],
    commercialInfo:
      'Despacho directo de planta en sacos a granel para mercado nacional e internacional.',
    availabilityLabel: 'Venta exclusiva a granel en sacos · Despacho mayorista',
  },
];
