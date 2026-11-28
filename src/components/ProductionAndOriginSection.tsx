import React, {useState} from 'react';
import {ArrowUpRight, Camera, Factory, Globe2, MapPin, Mountain, Store} from 'lucide-react';
import {COMPANY_CONFIG, PRODUCTION_AREAS} from '../data/companyConfig';
import {assetUrl, navigateToSeoRoute, withBasePath} from '../seo';
import {InquiryPurpose} from '../types';

interface ProductionAndOriginSectionProps {
  onCommercialAction: (purpose: InquiryPurpose, productHint?: string) => void;
}

export const ProductionAndOriginSection: React.FC<ProductionAndOriginSectionProps> = ({
  onCommercialAction,
}) => {
  const [selectedAreaId, setSelectedAreaId] = useState<string>(PRODUCTION_AREAS[0].id);
  const activeArea =
    PRODUCTION_AREAS.find((area) => area.id === selectedAreaId) || PRODUCTION_AREAS[0];

  return (
    <>
      {/* 1. NOSOTROS — HISTORIA Y TRAYECTORIA (Split Section preserving Screenshot 3) */}
      <section id="nosotros" aria-labelledby="nosotros-heading" className="bg-[#092808] text-white">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-stretch">
          {/* Left 50%: Factory Conveyor Photo */}
          <div className="relative min-h-[380px] lg:min-h-[580px] overflow-hidden">
            <img
              src={assetUrl('/assets/optimized/tea_factory_conveyor.webp')}
              alt="Procesamiento de hojas de té en la planta industrial de PRODENPEX en Huayopata, Cusco"
              width={1200}
              height={896}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#061C05]/85 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-7 left-7 right-7">
              <p className="font-display text-xl md:text-2xl font-bold uppercase tracking-wide text-white">
                EL TÉ ES NUESTRO OFICIO.
              </p>
              <p className="text-xs text-white/75 mt-1">
                {COMPANY_CONFIG.location.shortAddress}
              </p>
            </div>
          </div>

          {/* Right 50%: Institutional Narrative */}
          <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAC100]">
              Nosotros · Identidad e Historia
            </p>
            <h2
              id="nosotros-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight leading-[0.94] mt-3 text-balance"
            >
              TRADICIÓN FAMILIAR
              <br />
              EN <span className="text-[#EAC100]">HUAYOPATA.</span>
            </h2>

            <p className="mt-6 text-sm md:text-base text-white/85 leading-relaxed max-w-lg">
              PRODENPEX es una fábrica de té en Perú dedicada al procesamiento, fabricación y
              envasado de productos derivados del té desde el sector Yanayaco Chico s/n, en el
              distrito de Huayopata, provincia de La Convención, Cusco. Su trayectoria se vincula
              con una tradición familiar dedicada al cultivo en plantaciones propias tipo jardín y
              al desarrollo de té verde peruano y té negro peruano.
            </p>

            <ul className="mt-5 space-y-2 text-xs md:text-sm text-white/80 list-disc list-inside max-w-lg">
              {COMPANY_CONFIG.history.pillars.map((pillar, idx) => (
                <li key={idx}>{pillar}</li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
              <div>
                <span className="font-display text-5xl font-extrabold text-[#EAC100] tabular-nums leading-none">
                  80+
                </span>
                <p className="text-xs font-semibold text-white mt-2">
                  Años de experiencia familiar (referencia histórica)
                </p>
                <p className="text-[11px] text-white/65 mt-1 leading-snug">
                  Trayectoria familiar pendiente de confirmación documental; no representa
                  antigüedad legal societaria.
                </p>
              </div>

              <div className="border-t sm:border-t-0 sm:border-l border-white/15 pt-4 sm:pt-0 sm:pl-6">
                <p className="text-[11px] uppercase tracking-wider text-[#EAC100] font-semibold">
                  RUC histórico publicado
                </p>
                <p className="font-display text-3xl font-bold text-white tabular-nums mt-1">
                  {COMPANY_CONFIG.historicalRuc.value}
                </p>
                <p className="text-[11px] text-white/65 mt-1 leading-snug">
                  Identificación histórica publicada. Razón social legal actual sujeta a
                  verificación documental.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={withBasePath('/origen-huayopata')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSeoRoute('/origen-huayopata', 'origen-huayopata');
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b border-white/60 pb-1.5 hover:text-[#EAC100] hover:border-[#EAC100] transition-colors"
              >
                <span>Explorar origen en Huayopata, Cusco</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ORIGEN: HUAYOPATA, CUSCO (Golden Yellow Band preserving Screenshot 5 visual impact) */}
      <section
        id="origen-huayopata"
        aria-labelledby="origen-heading"
        className="bg-[#EAC100] text-[#092808] py-16 md:py-24 px-6 md:px-10"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center justify-between gap-4 pb-8 border-b border-[#092808]/20">
            <p className="text-xs font-bold uppercase tracking-[0.16em]">
              Origen geográfico e identidad territorial
            </p>
            <Mountain className="w-7 h-7 text-[#092808]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start py-8">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#1E5D0C]">
                Provincia de La Convención · Región Cusco
              </p>
              <h2
                id="origen-heading"
                className="font-display font-extrabold uppercase leading-[0.88] tracking-tight text-[#092808] text-5xl sm:text-7xl md:text-8xl mt-2 text-balance"
              >
                HUAYOPATA,
                <br />
                <span className="text-[#1E5D0C]">CUSCO.</span>
              </h2>
              <p className="mt-6 text-sm md:text-base text-[#092808]/90 max-w-lg leading-relaxed">
                En el distrito de Huayopata —Sector Yanayaco Chico s/n— se desarrolla la actividad
                productiva de PRODENPEX, conectando el entorno agrícola de ceja de selva cusqueña
                con el procesamiento industrial del té peruano.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#092808] text-white p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#EAC100]">
                  Ubicación de planta
                </p>
                <p className="font-bold text-sm mt-1.5 leading-snug">
                  {COMPANY_CONFIG.location.address}
                </p>
              </div>

              <div className="bg-white/65 border border-[#092808]/15 p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1E5D0C]">
                  Plantaciones de té
                </p>
                <p className="text-xs text-[#092808]/85 mt-1.5 leading-relaxed">
                  Plantaciones propias descritas históricamente como tipo jardín, integradas al
                  entorno agrícola de La Convención.
                </p>
              </div>

              <div className="bg-white/65 border border-[#092808]/15 p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1E5D0C]">
                  Entorno e identidad territorial
                </p>
                <p className="text-xs text-[#092808]/85 mt-1.5 leading-relaxed">
                  La producción de té de Huayopata responde a la vocación agrícola histórica de los
                  valles de La Convención, Cusco.
                </p>
              </div>

              <div className="bg-white/65 border border-[#092808]/15 p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1E5D0C]">
                  Altitud referencial
                </p>
                <p className="font-display text-3xl font-extrabold text-[#092808] tabular-nums mt-1">
                  {COMPANY_CONFIG.location.historicalAltitudeMsnm.value}
                </p>
                <p className="text-[11px] text-[#092808]/75 mt-1">
                  Mencionada en registros históricos; dato pendiente de verificación técnica.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-[#092808]/20 flex flex-wrap items-center justify-between gap-4 text-xs font-bold uppercase tracking-wider">
            <span>Productores de té en Cusco · Té de Huayopata</span>
            <a
              href={withBasePath('/ubicacion-huayopata')}
              onClick={(e) => {
                e.preventDefault();
                navigateToSeoRoute('/ubicacion-huayopata', 'mapa-huayopata');
              }}
              className="inline-flex items-center gap-1.5 underline hover:text-[#1E5D0C]"
            >
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ver Huayopata en el mapa</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. PRODUCCIÓN E INDUSTRIA (7 Areas with Authentic Photo Slots & Zero Fabricated Specs) */}
      <section
        id="produccion"
        aria-labelledby="produccion-heading"
        className="bg-white py-20 md:py-24 px-6 md:px-10 border-t border-[#0B2909]/10"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1E5D0C]">
                Actividad Industrial · Procesamiento de Té en Perú
              </p>
              <h2
                id="produccion-heading"
                className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-[#0B2909] leading-[0.95] mt-2 text-balance"
              >
                PRODUCCIÓN E
                <br />
                <span className="text-[#1E5D0C]">INDUSTRIA.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm md:text-base text-[#0B2909]/75 leading-relaxed">
              Conoce las siete áreas que articulan la actividad de procesamiento, fabricación y
              envasado de productos derivados del té en nuestra planta de Huayopata.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left 6 cols: Interactive 7-stage process list */}
            <div className="lg:col-span-6 space-y-2.5">
              {PRODUCTION_AREAS.map((area) => {
                const isSelected = area.id === activeArea.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setSelectedAreaId(area.id)}
                    className={`w-full text-left p-4 border transition-colors flex items-start gap-4 ${
                      isSelected
                        ? 'bg-[#092808] text-white border-[#092808]'
                        : 'bg-[#FAF7EB]/60 text-[#0B2909] border-[#0B2909]/12 hover:border-[#1E5D0C]'
                    }`}
                  >
                    <span
                      className={`font-display text-2xl font-extrabold tabular-nums leading-none mt-0.5 ${
                        isSelected ? 'text-[#EAC100]' : 'text-[#1E5D0C]'
                      }`}
                    >
                      {area.number}
                    </span>
                    <div>
                      <h3 className="font-bold text-sm md:text-base">{area.title}</h3>
                      <p
                        className={`text-xs mt-1 leading-relaxed ${
                          isSelected ? 'text-white/80' : 'text-[#0B2909]/70'
                        }`}
                      >
                        {area.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right 6 cols: Authentic Plant / Process Visual Slot */}
            <div className="lg:col-span-6 flex flex-col justify-between bg-[#FAF7EB] border border-[#0B2909]/12 overflow-hidden">
              <div className="relative flex-1 min-h-[340px]">
                <img
                  src={assetUrl(activeArea.image)}
                  alt={activeArea.photoSlotLabel}
                  width={1200}
                  height={896}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#061C05]/85 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#EAC100]">
                    <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{activeArea.photoSlotLabel}</span>
                  </div>
                  <h4 className="font-display text-3xl font-extrabold uppercase mt-1">
                    {activeArea.number}. {activeArea.title}
                  </h4>
                </div>
              </div>

              <div className="p-6 bg-white border-t border-[#0B2909]/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-xs text-[#0B2909]/75">
                  <Factory className="w-4 h-4 text-[#1E5D0C] shrink-0" aria-hidden="true" />
                  <span>
                    Sección preparada para incorporar fotografías auténticas de instalaciones,
                    equipos, plantaciones y trabajadores de planta en Huayopata.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MERCADO NACIONAL E INTERNACIONAL (Leaf Green Band preserving Screenshot 4) */}
      <section
        id="mercados"
        aria-labelledby="mercados-heading"
        className="bg-[#1E5D0C] text-white py-20 md:py-24 px-6 md:px-10"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAC100]">
                Proyección Comercial · Nacional e Internacional
              </p>
              <h2
                id="mercados-heading"
                className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase leading-[0.94] tracking-tight mt-3 text-balance"
              >
                CANALES Y
                <br />
                MERCADOS EN <span className="text-[#EAC100]">EXPANSIÓN.</span>
              </h2>
              <p className="mt-5 text-sm md:text-base text-white/90 leading-relaxed">
                Presentamos los canales nacionales e internacionales registrados en la historia
                comercial de PRODENPEX, diferenciando los antecedentes históricos de la
                disponibilidad operativa actual sujeta a consulta directa.
              </p>

              {/* 4 explicit Commercial CTAs */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onCommercialAction('Solicitar cotización')}
                  className="px-4 py-3 bg-[#EAC100] text-[#092808] font-bold text-xs uppercase tracking-wider hover:bg-[#f6cf1a] transition-colors inline-flex items-center justify-between gap-2"
                >
                  <span>Solicitar cotización</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onCommercialAction('Consultar por ventas mayoristas', 'Té a granel / Mayorista')
                  }
                  className="px-4 py-3 bg-[#092808] text-white font-semibold text-xs uppercase tracking-wider border border-white/25 hover:border-[#EAC100] hover:text-[#EAC100] transition-colors inline-flex items-center justify-between gap-2"
                >
                  <span>Ventas mayoristas</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onCommercialAction('Consultar por distribución')}
                  className="px-4 py-3 bg-[#092808] text-white font-semibold text-xs uppercase tracking-wider border border-white/25 hover:border-[#EAC100] hover:text-[#EAC100] transition-colors inline-flex items-center justify-between gap-2"
                >
                  <span>Distribución</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onCommercialAction('Contacto comercial')}
                  className="px-4 py-3 bg-white/10 text-white font-semibold text-xs uppercase tracking-wider border border-white/25 hover:bg-white hover:text-[#092808] transition-colors inline-flex items-center justify-between gap-2"
                >
                  <span>Contacto comercial</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* National Channels */}
              <div className="bg-[#092808]/60 border border-white/15 p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EAC100] pb-4 border-b border-white/15">
                  <Store className="w-4 h-4" aria-hidden="true" />
                  <span>Canales nacionales (registro histórico)</span>
                </div>
                <ul className="mt-4 space-y-4">
                  {COMPANY_CONFIG.markets.nationalChannelsHistorical.map((ch) => (
                    <li key={ch.name}>
                      <p className="font-bold text-sm text-white">{ch.name}</p>
                      <p className="text-xs text-white/75 mt-0.5 leading-relaxed">{ch.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* International Markets */}
              <div className="bg-[#092808]/60 border border-white/15 p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EAC100] pb-4 border-b border-white/15">
                  <Globe2 className="w-4 h-4" aria-hidden="true" />
                  <span>Mercados internacionales (registro histórico)</span>
                </div>
                <ul className="mt-4 space-y-4">
                  {COMPANY_CONFIG.markets.internationalMarketsHistorical.map((mkt) => (
                    <li key={mkt.name}>
                      <p className="font-bold text-sm text-white">{mkt.name}</p>
                      <p className="text-xs text-white/75 mt-0.5 leading-relaxed">
                        {mkt.statusNote}
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 pt-4 border-t border-white/15 text-[11px] text-[#EAC100]/90 leading-relaxed">
                  Los destinos listados corresponden a referencias históricas de la empresa. Para
                  despachos internacionales vigentes (Bulk tea supplier Peru), solicita
                  confirmación comercial directa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
