import {HistoricalProduct, ProductLineMeta} from '../types';

export const PRODUCT_LINES: ProductLineMeta[] = [
  {
    id: 'te-verde',
    slug: 'te-verde',
    numberLabel: 'En sacos a granel, hoja sin oxidación',
    name: 'Línea de té verde',
    description:
      'Hoja sin oxidar fijada por vapor temprano en Huayopata, La Convención. Perfil fresco, vegetal y ligero en taza.',
  },
  {
    id: 'te-negro',
    slug: 'te-negro',
    numberLabel: 'En sacos a granel, oxidación completa',
    name: 'Línea de té negro',
    description:
      'Oxidación completa y enrollado tradicional en Huayopata, La Convención. Mayor cuerpo, intensidad y presencia en taza.',
  },
  {
    id: 'te-rojo',
    slug: 'te-rojo',
    numberLabel: 'En sacos a granel, oxidación parcial',
    name: 'Línea de té rojo',
    description:
      'Oxidación parcial controlada en Huayopata, La Convención. Tono rojizo y carácter equilibrado entre frescura y cuerpo.',
  },
];

export const HISTORICAL_PRODUCTS: HistoricalProduct[] = [
  {
    id: 'te-verde-a-granel',
    lineId: 'te-verde',
    name: 'Té verde Té MAR',
    image: '/assets/aistudio/image_f6085833.png',
    description:
      'Fijación térmica inmediata tras la recolección de brotes tiernos de Camellia sinensis Kuntze para conservar polifenoles y flavonoides con notas herbales limpias.',
    characteristics: [
      'Cultivo bajo sombra arbórea natural a 1,853 m s. n. m.',
      'Vaporizado temprano que preserva el color vivo y la frescura de la hoja.',
      'Tamizado uniforme en grado 20/40 para envasado e industria alimentaria y farmacéutica.',
    ],
    presentations: ['Sacos sellados desde planta · Lotes trazables'],
    commercialInfo:
      'Programación por lote o contrato anual directo de planta según volumen requerido.',
    availabilityLabel: 'Sin oxidación · Cosecha en altura',
  },
  {
    id: 'te-negro-a-granel',
    lineId: 'te-negro',
    name: 'Té negro Té MAR',
    image: '/assets/aistudio/image_8637c07b.png',
    description:
      'Marchitamiento en zarandas y fermentación controlada que desarrollan un licor oscuro, aroma cálido y carácter intenso en infusión.',
    characteristics: [
      'Deshidratación previa y enrulamiento mecánico tradicional en planta.',
      'Oxidación completa de la hoja para mayor astringencia y cuerpo firme.',
      'Clasificación en grado 20/40 de alto rendimiento por extracción.',
    ],
    presentations: ['Sacos cerrados de planta · Nacional y exportación'],
    commercialInfo:
      'Suministro continuo directo desde Sector Yanayaco Chico s/n, Huayopata.',
    availabilityLabel: 'Oxidación completa · Cuerpo firme',
  },
  {
    id: 'te-rojo-a-granel',
    lineId: 'te-rojo',
    name: 'Té rojo Té MAR',
    image: '/assets/aistudio/image_b8cd0e5f.png',
    description:
      'Oxidación parcial ajustada en planta para lograr una infusión cobriza de carácter balanceado entre ligereza aromática y cuerpo medio.',
    characteristics: [
      'Curva de oxidación intermedia detenida en su punto de equilibrio.',
      'Licor de tono rojizo limpio y suavidad persistente al paladar.',
      'Presentación en grado 20/40 lista para mezcla o envasado directo.',
    ],
    presentations: ['Sacos cerrados de planta · Pedidos bajo programación'],
    commercialInfo:
      'Coordinación directa de planta para distribuidores, hoteles, casas envasadoras e industria alimentaria y farmacéutica.',
    availabilityLabel: 'Oxidación intermedia · Tono rojizo',
  },
];
