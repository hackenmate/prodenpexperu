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
  activity: 'Procesamiento, fabricación y envasado de productos derivados del té.',
  historicalRuc: {
    value: '20400222011',
    note: 'RUC histórico publicado',
    verificationStatus: 'pending_confirmation' as const,
  },
  legalEntityNote:
    'Denominación societaria legal sujeta a verificación documental antes de su fijación definitiva.',
  location: {
    placeName: 'Fabrica De TÉ YANAYACO',
    address: 'Sector Yanayaco Chico s/n, distrito de Huayopata, provincia de La Convención, Cusco, Perú',
    shortAddress: 'Sector Yanayaco Chico s/n, Huayopata, La Convención, Cusco, Perú',
    district: 'Huayopata',
    province: 'La Convención',
    region: 'Cusco',
    country: 'Perú',
    googleMapsUrl:
      'https://www.google.com/maps/place/Fabrica+De+T%C3%89+YANAYACO/@-12.9995261,-72.5361638,16z/data=!4m15!1m8!3m7!1s0x916d863baf4e0e13:0x3562fa27eec66faf!2sHuayopata!3b1!8m2!3d-13.0056949!4d-72.5521364!16s%2Fm%2F043p1qr!3m5!1s0x916d863ad04663a1:0x7f3adfea512117be!8m2!3d-12.9982925!4d-72.5328635!16s%2Fg%2F11c6fb7qn2!10m2!1e3!2e10?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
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
      'Actividad industrial situada en Huayopata, provincia de La Convención, Cusco.',
      'Desarrollo de productos de té verde, té negro e infusiones a partir del procesamiento de hojas de té.',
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
        detail: 'Puntos especializados en productos botánicos, té verde e infusiones naturales.',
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

export const PRODUCTION_AREAS = [
  {
    number: '01',
    id: 'origen-cultivo',
    title: 'Origen y cultivo del té',
    description:
      'Las hojas provienen del entorno agrícola de Huayopata, en La Convención, Cusco, donde históricamente se han cultivado plantaciones propias descritas como tipo jardín.',
    photoSlotLabel: 'Plantaciones de té en Huayopata, Cusco',
    image: '/assets/optimized/hero_peru_tea_plantation.webp',
  },
  {
    number: '02',
    id: 'materia-prima',
    title: 'Materia prima',
    description:
      'Recepción y selección de hojas frescas de té recolectadas para iniciar las distintas líneas de elaboración industrial de la planta.',
    photoSlotLabel: 'Selección de hoja fresca en planta',
    image: '/assets/optimized/green_tea_leaves_macro.webp',
  },
  {
    number: '03',
    id: 'procesamiento',
    title: 'Procesamiento',
    description:
      'Transformación industrial de la hoja de té en nuestras instalaciones de Sector Yanayaco Chico s/n, Huayopata, siguiendo flujos diferenciados por variedad.',
    photoSlotLabel: 'Área de procesamiento en planta industrial',
    image: '/assets/optimized/tea_factory_conveyor.webp',
  },
  {
    number: '04',
    id: 'elaboracion-te-verde',
    title: 'Elaboración de té verde',
    description:
      'Línea enfocada en preservar el carácter vegetal de la hoja verde, utilizada tanto para formatos puros y mezclados con botánicos como para presentaciones a granel o en esencia.',
    photoSlotLabel: 'Proceso de té verde peruano',
    image: '/assets/optimized/green_tea_leaves_macro.webp',
  },
  {
    number: '05',
    id: 'elaboracion-te-negro',
    title: 'Elaboración de té negro',
    description:
      'Proceso tradicional orientado al desarrollo de té negro puro, combinaciones especiadas con canela y clavo, y suministro en formato a granel.',
    photoSlotLabel: 'Proceso de té negro peruano',
    image: '/assets/optimized/black_tea_leaves_macro.webp',
  },
  {
    number: '06',
    id: 'envasado',
    title: 'Envasado',
    description:
      'Acondicionamiento y empaque de productos derivados del té y líneas de infusiones adaptadas a requerimientos comerciales y de distribución.',
    photoSlotLabel: 'Zona de envasado y empaque',
    image: '/assets/optimized/export_tea_logistics.webp',
  },
  {
    number: '07',
    id: 'productos-terminados',
    title: 'Productos terminados',
    description:
      'Lotes preparados para despacho comercial en presentaciones minoristas, institucionales o a granel, según disponibilidad vigente confirmada.',
    photoSlotLabel: 'Productos terminados listos para distribución',
    image: '/assets/optimized/blog_peru_tea_cup.webp',
  },
];
