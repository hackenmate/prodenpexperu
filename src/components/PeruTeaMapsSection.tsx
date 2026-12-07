import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {ExternalLink, MapPin, Navigation, Search} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {COMPANY_CONFIG} from '../data/companyConfig';
import {isStaticHosting} from '../seo';
import {SLIDE_EASE, SlideReveal} from './MotionPrimitives';

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface ResolvedPlaceNode {
  id: string;
  label: string;
  role: string;
  query: string;
  displayName: string;
  formattedAddress: string;
  position: LatLngLiteral;
  googleMapsURI?: string;
}

const HUAYOPATA_PRESETS = [
  {
    id: 'huayopata-plant',
    label: 'Prodenpexperu · Fábrica de Té MAR',
    role: 'Sector Yanayaco Chico s/n, distrito de Huayopata, La Convención, Cusco',
    placeId: COMPANY_CONFIG.location.googleMapsPlaceId,
    query: 'Prodenpexperu, Sector Yanayaco Chico s/n, Huayopata, Cusco, Perú',
    fallbackQuery: 'Sector Yanayaco Chico, Huayopata, La Convención, Cusco, Perú',
  },
  {
    id: 'quillabamba-hub',
    label: 'Quillabamba · La Convención',
    role: 'Capital provincial en el corredor agrícola de La Convención, Cusco',
    query: 'Quillabamba, La Convención, Cusco, Perú',
  },
  {
    id: 'cusco-region',
    label: 'Cusco · Conexión Regional',
    role: 'Centro regional de enlace para distribución nacional y despacho',
    query: 'Cusco, Perú',
  },
];

const CUSCO_VIEWPORT_CENTER: LatLngLiteral = {
  lat: COMPANY_CONFIG.location.googleMapsCoords.lat,
  lng: COMPANY_CONFIG.location.googleMapsCoords.lng,
};

const EMBED_MAP_URL = `https://maps.google.com/maps?q=${COMPANY_CONFIG.location.googleMapsCoords.lat},${COMPANY_CONFIG.location.googleMapsCoords.lng}+(${encodeURIComponent(
  COMPANY_CONFIG.location.placeName
)})&ll=${COMPANY_CONFIG.location.googleMapsCoords.lat},${COMPANY_CONFIG.location.googleMapsCoords.lng}&hl=es&z=16&output=embed`;

const InteractiveHuayopataMap: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [selectedNode, setSelectedNode] = useState<ResolvedPlaceNode | null>(null);
  const [activePresetId, setActivePresetId] = useState<string>('huayopata-plant');
  const [searchText, setSearchText] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);

  const runPlacesSearch = useCallback(
    async (
      query: string,
      presetId: string,
      label: string,
      role: string,
      fallbackQuery?: string,
      placeId?: string
    ) => {
      if (!placesLib) return;
      setIsSearching(true);
      setSearchError(null);
      setActivePresetId(presetId);

      try {
        type PlacesSearchPlace = Awaited<
          ReturnType<typeof placesLib.Place.searchByText>
        >['places'][number];
        let place: PlacesSearchPlace | undefined;

        if (placeId) {
          const directPlace = new placesLib.Place({
            id: placeId,
            requestedLanguage: 'es',
          });
          const res = await directPlace.fetchFields({
            fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          });
          place = res.place;
        }

        if (!place || !place.location) {
          let {places} = await placesLib.Place.searchByText({
            textQuery: query,
            fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
            maxResultCount: 1,
            language: 'es',
          });

          place = places?.[0];
          if ((!place || !place.location) && fallbackQuery) {
            const retry = await placesLib.Place.searchByText({
              textQuery: fallbackQuery,
              fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
              maxResultCount: 1,
              language: 'es',
            });
            places = retry.places;
            place = places?.[0];
          }
        }

        if (!place || !place.location) {
          setSearchError('No se encontraron resultados en Google Maps para esa consulta.');
          return;
        }

        const position: LatLngLiteral = {
          lat: place.location.lat(),
          lng: place.location.lng(),
        };

        const resolved: ResolvedPlaceNode = {
          id: place.id || presetId,
          label,
          role,
          query,
          displayName:
            presetId === 'huayopata-plant'
              ? `${place.displayName || 'Prodenpexperu'} · ${COMPANY_CONFIG.location.placeName}`
              : place.displayName || label,
          formattedAddress: place.formattedAddress || query,
          position,
          googleMapsURI:
            presetId === 'huayopata-plant'
              ? COMPANY_CONFIG.location.googleMapsUrl
              : place.googleMapsURI || undefined,
        };

        setSelectedNode(resolved);
        setInfoOpen(true);

        if (map) {
          map.panTo(position);
          map.setZoom(presetId === 'huayopata-plant' ? 17 : 11);
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('Quota')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setSearchError('No se pudo consultar la ubicación en Google Maps. Intenta nuevamente.');
      } finally {
        setIsSearching(false);
      }
    },
    [placesLib, map]
  );

  const hasAttemptedInitialRef = useRef(false);

  useEffect(() => {
    if (placesLib && !hasAttemptedInitialRef.current) {
      hasAttemptedInitialRef.current = true;
      const initial = HUAYOPATA_PRESETS[0];
      runPlacesSearch(
        initial.query,
        initial.id,
        initial.label,
        initial.role,
        'fallbackQuery' in initial ? initial.fallbackQuery : undefined,
        'placeId' in initial ? initial.placeId : undefined
      );
    }
  }, [placesLib, runPlacesSearch]);

  const handleCustomSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = searchText.trim();
    if (!cleaned) return;
    runPlacesSearch(cleaned, 'custom', cleaned, 'Destino de distribución o consulta');
  };

  const directPlantHref =
    activePresetId === 'huayopata-plant'
      ? COMPANY_CONFIG.location.googleMapsUrl
      : selectedNode?.googleMapsURI || COMPANY_CONFIG.location.googleMapsUrl;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
      <SlideReveal
        direction="left"
        className="lg:col-span-5 flex flex-col justify-between bg-[#FAF7EB] text-[#174B14] p-6 sm:p-8 rounded-3xl border border-[#174B14]/10 shadow-xl"
      >
        <div>
          <p className="text-xs sm:text-[13px] font-bold tracking-widest uppercase text-[#246E12]">
            Planta Industrial · Huayopata, Cusco
          </p>
          <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight mt-1.5 text-balance">
            Fábrica de Té MAR – PRODENPEX{' '}
            <span className="normal-case font-sans text-lg font-semibold tracking-normal">
              s.a.c.
            </span>
          </h3>
          <p className="text-sm text-[#174B14]/85 mt-1">
            {COMPANY_CONFIG.location.address}
          </p>

          <div className="mt-5 space-y-2.5">
            {HUAYOPATA_PRESETS.map((preset) => {
              const isSelected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    runPlacesSearch(
                      preset.query,
                      preset.id,
                      preset.label,
                      preset.role,
                      'fallbackQuery' in preset ? preset.fallbackQuery : undefined,
                      'placeId' in preset ? preset.placeId : undefined
                    )
                  }
                  className={`w-full text-left min-h-[56px] p-4 rounded-2xl border transition-all duration-200 flex items-start justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-[#174B14] border-[#174B14] text-white shadow-sm'
                      : 'bg-white border-[#174B14]/12 text-[#174B14] hover:border-[#174B14]/40'
                  }`}
                >
                  <div>
                    <span className="block font-bold text-sm">{preset.label}</span>
                    <span
                      className={`block text-xs mt-0.5 ${
                        isSelected ? 'text-white/85' : 'text-[#174B14]/75'
                      }`}
                    >
                      {preset.role}
                    </span>
                  </div>
                  <MapPin
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isSelected ? 'text-[#EAC100]' : 'text-[#246E12]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <form onSubmit={handleCustomSearch} className="mt-6">
            <label
              htmlFor="gmp-destination-search"
              className="block text-xs font-bold uppercase tracking-wider text-[#174B14] mb-2"
            >
              Buscar ciudad o punto de distribución
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                id="gmp-destination-search"
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Ej. Arequipa, Lima, Cusco..."
                className="flex-1 min-h-[44px] rounded-xl bg-white border border-[#174B14]/20 px-4 py-2.5 text-base text-[#174B14] placeholder:text-[#174B14]/50 focus:outline-none focus:ring-2 focus:ring-[#246E12]/25 focus:border-[#246E12]"
              />
              <button
                type="submit"
                disabled={isSearching || !placesLib}
                className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#174B14] text-[#EAC100] font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#246E12] hover:text-white disabled:opacity-60 transition-all whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>{isSearching ? 'Buscando...' : 'Ubicar'}</span>
              </button>
            </div>
          </form>

          {searchError && (
            <div className="mt-3 space-y-2" role="alert">
              <p className="text-sm text-red-700 font-medium">{searchError}</p>
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedNode?.id || 'default-node'}
            initial={prefersReducedMotion ? false : {opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            exit={prefersReducedMotion ? undefined : {opacity: 0, y: -6}}
            transition={{duration: 0.2, ease: SLIDE_EASE}}
            className="mt-6 pt-5 border-t border-[#174B14]/12 space-y-4"
          >
            {selectedNode && (
              <div>
                <p className="text-xs text-[#246E12] font-bold uppercase tracking-wider">
                  Ubicación en Google Maps
                </p>
                <p className="font-bold text-base text-[#174B14] mt-1">
                  {selectedNode.displayName}
                </p>
                <p className="text-sm text-[#174B14]/85 mt-0.5">{selectedNode.formattedAddress}</p>
                <p className="text-xs text-[#174B14]/75 mt-1 tabular-nums">
                  GPS: {selectedNode.position.lat.toFixed(5)}, {selectedNode.position.lng.toFixed(5)}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
              <a
                href={COMPANY_CONFIG.location.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full bg-[#EAC100] text-[#174B14] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-sm hover:bg-[#f6cf1a] hover:-translate-y-0.5 transition-all whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Cómo llegar</span>
              </a>

              <a
                href={directPlantHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-full bg-[#174B14] text-white text-xs sm:text-sm font-semibold hover:bg-[#246E12] transition-all whitespace-nowrap"
              >
                <span>Ver en Google Maps</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </SlideReveal>

      <SlideReveal
        direction="right"
        className="lg:col-span-7 relative min-h-[340px] sm:min-h-[420px] lg:min-h-[560px] lg:h-auto rounded-3xl overflow-hidden border border-white/15 bg-[#e8eadb] shadow-xl"
      >
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={CUSCO_VIEWPORT_CENTER}
          defaultZoom={16}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{width: '100%', height: '100%'}}
        >
          {map && selectedNode && (
            <>
              <AdvancedMarker
                ref={markerRef}
                position={selectedNode.position}
                title={selectedNode.displayName}
                onClick={() => setInfoOpen((prev) => !prev)}
              >
                <Pin background="#174B14" borderColor="#EAC100" glyphColor="#EAC100" scale={1.2} />
              </AdvancedMarker>

              {infoOpen && marker && (
                <InfoWindow
                  anchor={marker}
                  maxWidth={270}
                  onCloseClick={() => setInfoOpen(false)}
                >
                  <div className="p-1 text-[#174B14]">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#246E12]">
                      {selectedNode.role}
                    </p>
                    <p className="font-bold text-sm mt-0.5">{selectedNode.displayName}</p>
                    <p className="text-xs text-neutral-700 mt-1">
                      {selectedNode.formattedAddress}
                    </p>
                  </div>
                </InfoWindow>
              )}
            </>
          )}
        </GoogleMap>
      </SlideReveal>
    </div>
  );
};

const isLikelyGoogleMapsKey = (key: string) => /^AIza[0-9A-Za-z_-]{25,}$/.test(key);

export const PeruTeaMapsSection: React.FC = () => {
  const cleanedInitial = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '')
    .trim()
    .replace(/^['"]|['"]$/g, '');
  const initialKey = isLikelyGoogleMapsKey(cleanedInitial) ? cleanedInitial : '';
  const [apiKey, setApiKey] = useState<string>(initialKey);
  const [loadingKey, setLoadingKey] = useState<boolean>(!initialKey && !isStaticHosting());
  const [mapsConfigError, setMapsConfigError] = useState<boolean>(false);

  useEffect(() => {
    const onConfigError = () => setMapsConfigError(true);
    window.addEventListener('gmp-maps-config-error', onConfigError);
    return () => window.removeEventListener('gmp-maps-config-error', onConfigError);
  }, []);

  useEffect(() => {
    if (apiKey || isStaticHosting()) {
      setLoadingKey(false);
      return;
    }
    let mounted = true;
    fetch('/api/maps-config')
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        if (!res.ok || !ct.includes('application/json')) return null;
        return res.json();
      })
      .then((data) => {
        const serverKey = typeof data?.apiKey === 'string' ? data.apiKey.trim() : '';
        if (mounted && isLikelyGoogleMapsKey(serverKey)) {
          setApiKey(serverKey);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setLoadingKey(false);
      });
    return () => {
      mounted = false;
    };
  }, [apiKey]);

  return (
    <section
      id="mapa-huayopata"
      data-scroll-section="mapa-huayopata"
      aria-labelledby="mapa-heading"
      className="bg-[#174B14] text-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <SlideReveal
          direction="left"
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div>
            <p className="text-xs sm:text-[13px] font-bold uppercase tracking-widest text-[#EAC100]">
              Google Maps · Planta Industrial en Cusco
            </p>
            <h2
              id="mapa-heading"
              className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-[0.95] mt-2 text-balance"
            >
              UBICACIÓN EN
              <br />
              <span className="text-[#EAC100]">HUAYOPATA, CUSCO.</span>
            </h2>
          </div>
          <p className="max-w-md text-base text-white/90 font-normal">
            {COMPANY_CONFIG.location.placeName} · {COMPANY_CONFIG.location.shortAddress}
          </p>
        </SlideReveal>

        {loadingKey ? (
          <div className="h-[400px] rounded-3xl flex items-center justify-center bg-[#10360E] border border-white/15 text-base text-white/90">
            Cargando mapa de Huayopata, Cusco...
          </div>
        ) : apiKey && !mapsConfigError ? (
          <APIProvider apiKey={apiKey} libraries={['places', 'marker']} language="es" region="PE">
            <InteractiveHuayopataMap />
          </APIProvider>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <SlideReveal
              direction="left"
              className="lg:col-span-5 bg-[#FAF7EB] text-[#174B14] p-6 sm:p-8 rounded-3xl flex flex-col justify-between gap-6 shadow-xl"
            >
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold uppercase tracking-widest text-[#246E12]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Ubicación GPS verificada</span>
                </div>
                <h3 className="font-display text-3xl font-extrabold uppercase leading-tight text-[#174B14]">
                  Fábrica de Té MAR – PRODENPEX{' '}
                  <span className="normal-case font-sans text-lg font-semibold tracking-normal">
                    s.a.c.
                  </span>
                </h3>
                <p className="text-base text-[#174B14]/90 leading-relaxed">
                  {COMPANY_CONFIG.location.address}
                </p>
                <p className="text-sm text-[#174B14]/75 tabular-nums">
                  Coordenadas: {COMPANY_CONFIG.location.googleMapsCoords.lat},{' '}
                  {COMPANY_CONFIG.location.googleMapsCoords.lng}
                </p>
              </div>

              <div className="pt-5 border-t border-[#174B14]/12 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                <a
                  href={COMPANY_CONFIG.location.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full bg-[#EAC100] text-[#174B14] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-sm hover:bg-[#f6cf1a] hover:-translate-y-0.5 transition-all whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Cómo llegar</span>
                </a>

                <a
                  href={COMPANY_CONFIG.location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full bg-[#174B14] text-white text-xs sm:text-sm font-semibold hover:bg-[#246E12] transition-all whitespace-nowrap"
                >
                  <span>Abrir en Maps</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </SlideReveal>

            <SlideReveal
              direction="right"
              className="lg:col-span-7 min-h-[340px] sm:min-h-[420px] lg:min-h-[540px] lg:h-auto rounded-3xl border border-white/15 bg-[#10360E] overflow-hidden shadow-xl"
            >
              <iframe
                title="Mapa de ubicación Fábrica de Té MAR – PRODENPEX s.a.c. en Huayopata, Cusco"
                src={EMBED_MAP_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </SlideReveal>
          </div>
        )}
      </div>
    </section>
  );
};
