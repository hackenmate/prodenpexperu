/**
 * Configuración centralizada de identidad empresarial, trayectoria, origen y contacto de PRODENPEX.
 *
 * NOTA INTERNA DE VERIFICACIÓN (no publicar como hechos confirmados sin respaldo documental):
 * - Razón social legal actual: pendiente de confirmación (archivo histórico figura como PRODENPEX EIRL y existen registros posteriores con denominación distinta).
 * - Trayectoria familiar de "más de 80 años": referencia histórica familiar pendiente de confirmación; NO equivale a antigüedad legal societaria.
 * - Altitud de 1,853 m s. n. m.: dato mencionado en web histórica; mantener como pendiente de verificación.
 * - Teléfonos y correos históricos publicados: verificar vigencia operativa antes de publicación definitiva.
 * - Mercados históricos (Europa, EE. UU., Sudamérica) y canales nacionales: distinguir alcance histórico de operaciones vigentes confirmadas.
 */

export const COMPANY_CONFIG = {
  tradeName: 'PRODENPEX',
  brandMarkName: 'Té Mar®',
  factoryName: 'Fábrica de Té MAR – PRODENPEX',
  activity: 'Procesamiento, fabricación y envasado de té verde y té negro peruano.',
  historicalRuc: {
    value: '20400222011',
    note: 'RUC histórico publicado',
    verificationStatus: 'pending_confirmation' as const,
  },
  legalEntityNote:
    'Denominación societaria legal sujeta a verificación documental antes de su fijación definitiva.',
  location: {
    placeName: 'Fábrica de Té MAR – PRODENPEX',
    address: 'Sector Yanayaco Chico s/n, distrito de Huayopata, provincia de La Convención, Cusco, Perú',
    shortAddress: 'Sector Yanayaco Chico s/n, Huayopata, La Convención, Cusco, Perú',
    district: 'Huayopata',
    province: 'La Convención',
    region: 'Cusco',
    country: 'Perú',
    googleMapsPlaceId: 'ChIJ45PzAQCHbZERvr9fVJl-iRU',
    googleMapsUrl:
      'https://www.google.com/maps/place/Prodenpexperu/@-12.999724,-72.5331059,18z/data=!4m6!3m5!1s0x916d870001f393e3:0x15897e99545fbfbe!8m2!3d-12.9995332!4d-72.5318479!16s%2Fg%2F11_0npwy4c?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
    historicalAltitudeMsnm: {
      value: '1,853 m s. n. m.',
      label: 'Altitud referencial mencionada históricamente (pendiente de verificación)',
      verificationStatus: 'pending_confirmation' as const,
    },
  },
  history: {
    familyTraditionHeadline: 'Tradición familiar vinculada a la fabricación de té',
    familyYearsReference: {
      label: 'Más de 80 años de trayectoria familiar',
      disclaimer:
        'Referencia histórica de tradición familiar en la actividad tealera (pendiente de confirmación documental; no representa antigüedad legal de la sociedad).',
      verificationStatus: 'pending_confirmation' as const,
    },
    pillars: [
      'Tradición familiar vinculada a la elaboración e industria del té en el sur del Perú.',
      'Planta Fábrica de Té MAR – PRODENPEX ubicada en Sector Yanayaco Chico s/n, Huayopata, La Convención, Cusco.',
      'Desarrollo de productos de té verde y té negro a partir del procesamiento de hojas de té.',
      'Plantaciones propias descritas históricamente como tipo jardín.',
    ],
  },
  contact: {
    phones: [
      {
        number: '+51 984 272 761',
        verificationStatus: 'pending_confirmation' as const,
      },
      {
        number: '+51 989 911 414',
        whatsappHref:
          'https://wa.me/51989911414?text=' +
          encodeURIComponent(
            'Hola PRODENPEX, deseo solicitar atención e información comercial sobre sus productos de té.'
          ),
        verificationStatus: 'pending_confirmation' as const,
      },
    ],
    emails: [
      {
        address: 'ventas@prodenpexperu.com',
        area: 'Ventas y cotizaciones',
        verificationStatus: 'pending_confirmation' as const,
      },
      {
        address: 'gerencia@prodenpexperu.com',
        area: 'Gerencia',
        verificationStatus: 'pending_confirmation' as const,
      },
      {
        address: 'info@prodenpexperu.com',
        area: 'Información general',
        verificationStatus: 'pending_confirmation' as const,
      },
    ],
    publicVerificationNotice:
      'Datos de contacto y registros históricos tomados del archivo institucional de PRODENPEX; vigencia operativa sujeta a confirmación comercial directa.',
  },
  markets: {
    nationalChannelsHistorical: [
      {
        name: 'Autoservicios',
        detail: 'Canal de consumo masivo y supermercados atendido en la trayectoria comercial histórica.',
      },
      {
        name: 'Tiendas naturistas',
        detail: 'Puntos especializados en té verde peruano y productos naturales de hoja de té.',
      },
      {
        name: 'Hoteles',
        detail: 'Suministro institucional y de hospitalidad para servicios de alimentación.',
      },
      {
        name: 'Venta horizontal',
        detail: 'Distribución tradicional en comercios minoristas y puntos de venta regionales.',
      },
    ],
    internationalMarketsHistorical: [
      {
        name: 'Europa',
        statusNote: 'Mercado mencionado en registros históricos (disponibilidad de despacho actual por confirmar).',
      },
      {
        name: 'Estados Unidos',
        statusNote: 'Mercado mencionado en registros históricos (alcance operativo vigente por confirmar).',
      },
      {
        name: 'Sudamérica',
        statusNote: 'Mercado regional mencionado en registros históricos (condiciones actuales sujetas a consulta).',
      },
    ],
  },
};

export interface ProductionArea {
  number: string;
  id: string;
  title: string;
  description: string;
  photoSlotLabel: string;
  image: string;
  isPortrait?: boolean;
  objectPositionClass?: string;
}

export const PRODUCTION_AREAS: ProductionArea[] = [
  {
    number: '01',
    id: 'origen-cultivo',
    title: 'Origen y cultivo del té',
    description:
      'Las hojas provienen del entorno agrícola de Huayopata, en La Convención, Cusco, donde históricamente se han cultivado plantaciones propias descritas como tipo jardín bajo sombra arbórea.',
    photoSlotLabel: 'Cultivo y selección manual bajo sombra en Huayopata',
    image: '/assets/aistudio/image_ea75e9c7.png',
    isPortrait: true,
    objectPositionClass: 'object-top',
  },
  {
    number: '02',
    id: 'materia-prima',
    title: 'Materia prima',
    description:
      'Recepción y selección de hojas y brotes frescos de Camellia sinensis recolectados manualmente para iniciar las líneas de té verde y té negro de Fábrica de Té MAR – PRODENPEX.',
    photoSlotLabel: 'Cosecha manual de brotes frescos en campo',
    image: '/assets/aistudio/image_66493ee5.png',
    objectPositionClass: 'object-[center_28%]',
  },
  {
    number: '03',
    id: 'procesamiento',
    title: 'Procesamiento',
    description:
      'Transformación industrial de la hoja de té en Fábrica de Té MAR – PRODENPEX, ubicada en Sector Yanayaco Chico s/n, Huayopata, siguiendo flujos diferenciados por variedad.',
    photoSlotLabel: 'Área de procesamiento en planta industrial',
    image: '/assets/optimized/tea_factory_conveyor.webp',
  },
  {
    number: '04',
    id: 'elaboracion-te-verde',
    title: 'Elaboración de té verde',
    description:
      'Línea enfocada en preservar el carácter vegetal de la hoja verde, utilizada tanto para formatos puros y aromáticos como para presentaciones en sacos a granel o en esencia.',
    photoSlotLabel: 'Proceso de té verde peruano',
    image: '/src/assets/images/peru_green_tea_huayopata_1796053835723.jpg',
  },
  {
    number: '05',
    id: 'elaboracion-te-negro',
    title: 'Elaboración de té negro',
    description:
      'Proceso tradicional orientado al desarrollo de té negro puro, combinaciones especiadas con canela y clavo, y suministro en sacos a granel.',
    photoSlotLabel: 'Proceso de té negro peruano',
    image: '/src/assets/images/peru_black_tea_huayopata_1796053836868.jpg',
  },
  {
    number: '06',
    id: 'envasado',
    title: 'Envasado',
    description:
      'Acondicionamiento y empaque de productos de té verde y té negro en formatos comerciales y sacos a granel adaptados a requerimientos de distribución.',
    photoSlotLabel: 'Zona de envasado y sacos a granel',
    image: '/src/assets/images/peru_tea_warehouse_sacks_1796053839949.jpg',
  },
  {
    number: '07',
    id: 'productos-terminados',
    title: 'Productos terminados',
    description:
      'Lotes preparados para despacho comercial en presentaciones minoristas, institucionales o en sacos a granel, según disponibilidad vigente confirmada.',
    photoSlotLabel: 'Productos terminados listos para distribución',
    image: '/src/assets/images/peru_tea_cup_cusco_1796053838546.jpg',
  },
];
