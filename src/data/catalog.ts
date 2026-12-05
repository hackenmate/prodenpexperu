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
    image: '/assets/aistudio/image_f6085833.png',
    description:
      'Té verde peruano puro de Huayopata sin mezclas, subproductos ni fraccionamiento en infusiones.',
    characteristics: [
      'Hoja de té verde de La Convención procesada mediante fijación temprana para conservar polifenoles',
      'Dirigido a envasadores, distribuidores mayoristas e industria alimentaria',
      'Procesado en Fábrica de Té MAR – PRODENPEX, Sector Yanayaco Chico s/n, Huayopata',
    ],
    presentations: ['Exclusivamente a granel en sacos para despacho mayorista e industrial'],
    commercialInfo:
      'Suministro directo desde planta por lote o programación anual según volumen requerido.',
    availabilityLabel: 'Venta exclusiva a granel en sacos · Despacho mayorista',
  },
  {
    id: 'te-negro-a-granel',
    lineId: 'te-negro',
    name: 'Té negro a granel en sacos',
    image: '/assets/aistudio/image_25299e3e.png',
    description:
      'Té negro peruano puro elaborado en Huayopata con oxidación controlada, sin subproductos ni mezclas aromatizadas.',
    characteristics: [
      'Hoja de té negro tradicional de La Convención con aroma cálido, cuerpo firme y color ámbar',
      'Suministro directo de fábrica para compradores mayoristas, industria y envasadores',
      'Trazabilidad desde plantaciones tipo jardín en ceja de selva cusqueña',
    ],
    presentations: ['Exclusivamente a granel en sacos según especificación de pedido'],
    commercialInfo:
      'Despacho directo desde planta para mercado nacional y exportación internacional.',
    availabilityLabel: 'Venta exclusiva a granel en sacos · Despacho mayorista',
  },
];
