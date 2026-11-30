import {HistoricalProduct, ProductLineMeta} from '../types';

export const PRODUCT_LINES: ProductLineMeta[] = [
  {
    id: 'te-verde',
    slug: 'te-verde',
    numberLabel: '01 / LÍNEA A GRANEL',
    name: 'Línea de té verde',
    subtitle: 'Venta exclusiva a granel en sacos, sin subproductos ni infusiones.',
    description:
      'Fábrica de Té MAR – PRODENPEX elabora y comercializa té verde peruano exclusivamente a granel en sacos desde Huayopata, La Convención, Cusco, sin líneas de subproductos ni presentaciones minoristas.',
    coverImage: '/src/assets/images/peru_green_tea_huayopata_1796053835723.jpg',
  },
  {
    id: 'te-negro',
    slug: 'te-negro',
    numberLabel: '02 / LÍNEA A GRANEL',
    name: 'Línea de té negro',
    subtitle: 'Venta exclusiva a granel en sacos para abastecimiento mayorista e industrial.',
    description:
      'Elaboración tradicional de té negro peruano en Fábrica de Té MAR – PRODENPEX, comercializado íntegramente a granel en sacos sin subproductos ni infusiones.',
    coverImage: '/src/assets/images/peru_black_tea_huayopata_1796053836868.jpg',
  },
];

export const HISTORICAL_PRODUCTS: HistoricalProduct[] = [
  {
    id: 'te-verde-a-granel',
    lineId: 'te-verde',
    name: 'Té verde a granel en sacos',
    image: '/src/assets/images/peru_tea_warehouse_sacks_1796053839949.jpg',
    description:
      'Té verde peruano puro de Huayopata comercializado exclusivamente a granel en sacos, sin mezclas, subproductos ni fraccionamiento en infusiones.',
    characteristics: [
      'Hoja de té verde peruano de La Convención procesada en su estado natural',
      'Comercialización exclusiva a granel en sacos para envasadores, distribuidores e industria',
      'Procesado en Fábrica de Té MAR – PRODENPEX, Sector Yanayaco Chico s/n, Huayopata',
    ],
    presentations: ['Exclusivamente a granel en sacos (pesos y lotes por confirmar según pedido)'],
    commercialInfo:
      'Toda la venta de esta línea se realiza únicamente a granel en sacos. Consulta por disponibilidad de lotes y volúmenes.',
    availabilityStatus: 'por_confirmar',
    availabilityLabel: 'Venta exclusiva a granel en sacos · Vigencia por confirmar',
  },
  {
    id: 'te-negro-a-granel',
    lineId: 'te-negro',
    name: 'Té negro a granel en sacos',
    image: '/src/assets/images/peru_tea_warehouse_sacks_1796053839949.jpg',
    description:
      'Té negro peruano puro elaborado en Huayopata y comercializado únicamente a granel en sacos, sin subproductos ni mezclas aromatizadas.',
    characteristics: [
      'Hoja de té negro tradicional de La Convención procesada sin añadidos',
      'Suministro exclusivo directo de fábrica en sacos a granel',
      'Destinado a compradores mayoristas, industria alimentaria y envasadores',
    ],
    presentations: ['Exclusivamente a granel en sacos (especificaciones según requerimiento comercial)'],
    commercialInfo:
      'Toda la venta de esta línea se realiza únicamente a granel en sacos. Disponibilidad sujeta a confirmación comercial.',
    availabilityStatus: 'por_confirmar',
    availabilityLabel: 'Venta exclusiva a granel en sacos · Vigencia por confirmar',
  },
];
