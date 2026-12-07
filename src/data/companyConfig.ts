import type {ProductionArea} from '../types';

export const COMPANY_CONFIG = {
  tradeName: 'PRODENPEX s.a.c.',
  legalName: 'PRODENPEX s.a.c.',
  brandMarkName: 'Té MAR',
  factoryName: 'Fábrica de Té MAR – PRODENPEX s.a.c.',
  logo: {
    src: '/assets/aistudio/3994e386-0def-4227-bb41-3a6facf7ede6_40962aac.png',
    alt: 'Logo oficial Té MAR – PRODENPEX s.a.c. (Green Tea · Black Tea · Red Tea)',
  },
  activity: 'Procesamiento, fabricación y suministro en sacos de té verde, té negro y té rojo peruano.',
  ruc: {
    value: '20400222011',
  },
  location: {
    placeName: 'Fábrica de Té MAR – PRODENPEX s.a.c.',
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
    resena:
      'En el año 1910, el Dr. B. Latorre Mar, siendo Senador de la República del Perú, hizo traer las semillas del té «Camellia sinensis Kuntze» de la Prov. Yunnan en la República China, brotando satisfactoriamente en su hacienda Huyro. Desde aquella vez, la familia Mar, por tradición familiar y por generaciones, venimos industrializando el té negro y, acorde con nuestra política innovadora, realizamos pasantías en fábricas de té en la China; luego, desde hace 15 años, venimos fabricando el té verde de alta calidad cumpliendo los estándares correspondientes, constituyéndonos como los PIONEROS DEL TÉ EN EL PERÚ.',
    pillars: [
      'Tradición familiar vinculada a la elaboración e industria del té en el sur del Perú.',
      'Planta de la Fábrica de Té MAR – PRODENPEX s.a.c. ubicada en Sector Yanayaco Chico s/n, Huayopata, La Convención, Cusco.',
      'Elaboración de té verde, té negro y té rojo en sacos para envasadores e industria alimentaria y farmacéutica.',
      'Plantaciones propias tipo jardín en ceja de selva cusqueña.',
    ],
  },
  contact: {
    phones: [
      {
        number: '+51 989 911 414',
        whatsappHref:
          'https://wa.me/51989911414?text=' +
          encodeURIComponent(
            'Hola PRODENPEX s.a.c., deseo solicitar cotización e información comercial sobre sus líneas de té verde, té negro y té rojo en sacos.'
          ),
      },
      {
        number: '+51 984 272 761',
      },
    ],
    emails: [
      {
        address: 'prodenpexperu@gmail.com',
        area: 'Atención comercial directa',
      },
    ],
    directNotice:
      'Atención directa de planta para pedidos mayoristas, envasadores, industria alimentaria y farmacéutica, y exportación en sacos a granel.',
  },
  markets: {
    nationalDistribution: {
      headline: 'Distribución en todo el Perú',
      summary:
        'Despacho directo desde nuestra planta en Huayopata, Cusco, hacia Lima y las principales regiones del país en sacos a granel.',
    },
    internationalMarkets: [
      {
        name: 'Europa',
        statusNote: 'Despacho de lotes a granel en sacos para importadores, casas envasadoras e industria alimentaria y farmacéutica.',
      },
      {
        name: 'Estados Unidos',
        statusNote: 'Suministro industrial de té verde, té negro y té rojo peruano según volumen requerido.',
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
    image: '/assets/aistudio/image_8c7424f7.png',
    objectPositionClass: 'object-[center_22%]',
  },
  {
    number: '02',
    id: 'materia-prima',
    title: 'Materia prima',
    description:
      'Traslado e ingreso a la planta industrial en sacos con hojas y brotes frescos de la especie "Camellia sinensis Kuntze" para el control de calidad y pesado, luego almacenamiento.',
    photoSlotLabel: 'Traslado de cosecha hacia la planta industrial',
    image: '/assets/aistudio/image_a33e65f7.png',
    isPortraitImage: true,
    objectPositionClass: 'object-[center_55%]',
  },
  {
    number: '03',
    id: 'procesamiento',
    title: 'Proceso de fabricación',
    description:
      'Para la elaboración del té verde el proceso es inmediato: luego de la revisión de las hojas frescas, estas ingresan al vaporizado. En la elaboración del té negro las hojas frescas deben ser marchitadas y llevadas al enrollado.',
    photoSlotLabel: 'Vaporizado de té verde · Marchitado y enrollado de té negro',
    video: '/assets/optimized/materia-prima-te-verde.mp4',
    videoPoster: '/assets/aistudio/image_15e55fa6.png',
    isPortraitVideo: true,
    videoTitle: 'Enrolladora Doble Acción',
  },
  {
    number: '04',
    id: 'elaboracion-te',
    title: 'Elaboración de té',
    description:
      'Enrulamiento, control de oxidación y tamizado en planta para obtener nuestras tres variedades puras —té verde, té negro y té rojo— envasadas en sacos.',
    photoSlotLabel: 'Maquinaria en operación · Té verde, negro y rojo',
    video: '/assets/optimized/procesamiento-maquina.mp4',
    videoPoster: '/assets/optimized/maquina-poster.webp',
    isPortraitVideo: true,
    teaModes: [
      {
        id: 'te-verde',
        label: 'Té Verde',
        summary:
          'Hoja sin oxidar con fijación térmica temprana que preserva sus polifenoles y flavonoides naturales, carácter vegetal ligero y licor verde dorado.',
        powderImage: '/assets/optimized/polvo-te-verde.webp',
        powderAlt: 'Té verde peruano grado 20/40 marca Té MAR',
        cupImage: '/assets/optimized/taza-te-verde.webp',
        cupAlt: 'Taza de infusión de té verde peruano Té MAR',
      },
      {
        id: 'te-negro',
        label: 'Té Negro',
        summary:
          'Marchitamiento, enrollado y oxidación completa que desarrollan mayor cuerpo, intensidad aromática y presencia en taza.',
        powderImage: '/assets/aistudio/image_05ea1d49.png',
        powderAlt: 'Té negro peruano grado 20/40 marca Té MAR',
        cupImage: '/assets/aistudio/image_d9f18029.png',
        cupAlt: 'Taza de infusión de té negro peruano Té MAR',
      },
      {
        id: 'te-rojo',
        label: 'Té Rojo',
        summary:
          'Oxidación parcial controlada que entrega una infusión de tono rojizo con carácter equilibrado entre frescura y cuerpo.',
        powderImage: '/assets/aistudio/image_7c1959df.png',
        powderAlt: 'Té rojo peruano grado 20/40 marca Té MAR',
        cupImage: '/assets/aistudio/image_1b4fd591.png',
        cupAlt: 'Taza de infusión de té rojo peruano Té MAR',
      },
    ],
  },
  {
    number: '05',
    id: 'envasado',
    title: 'Almacén de envasado',
    description:
      'En sacos a granel con doble envase —uno externo de polietileno y otro interior de polipropileno—, dirigidos a compradores nacionales e internacionales de los sectores mayorista, industrial y farmacéutico.',
    photoSlotLabel: 'Almacén de envasado a granel',
    image: '/assets/aistudio/image_68c80cec.png',
    objectPositionClass: 'object-center',
  },
  {
    number: '06',
    id: 'productos-terminados',
    title: 'Productos terminados y despacho',
    description:
      'Lotes trazables de té verde, té negro y té rojo marca Té MAR preparados en sacos a granel para despacho nacional y exportación directa desde planta.',
    photoSlotLabel: 'Despacho mayorista directo de planta',
    video: '/assets/aistudio/gemini_generated_video_fac4bd16_891d261c.mp4',
    secondaryVideo: '/assets/optimized/despacho-exportacion-6s.mp4',
    secondaryVideoPoster: '/assets/optimized/despacho-exportacion-poster.webp',
    secondaryVideoLabel: 'Despacho marítimo de exportación',
    isBrandPlaceholder: true,
  },
];
