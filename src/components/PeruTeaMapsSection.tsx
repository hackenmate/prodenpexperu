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
import {Compass, ExternalLink, MapPin, Search} from 'lucide-react';
import {COMPANY_CONFIG} from '../data/companyConfig';
import {isStaticHosting, navigateToSeoRoute} from '../seo';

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
    label: 'Yanayaco Chico · Planta Industrial',
    role: 'Sector Yanayaco Chico s/n, distrito de Huayopata, La Convención, Cusco',
    query: 'Yanayaco Chico, Huayopata, La Convención, Cusco, Perú',
    fallbackQuery: 'Huayopata, La Convención, Cusco, Perú',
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
    role: 'Centro regional de enlace para distribución nacional y consultas comerciales',
    query: 'Cusco, Perú',
  },
];

// General Cusco / La Convención viewport before Places API resolves coordinates
const CUSCO_VIEWPORT_CENTER: LatLngLiteral = {lat: -13.01, lng: -72.55};

interface MapWorkspaceProps {
  onSelectLocationForQuote?: (locationLabel: string) => void;
}

const InteractiveHuayopataMap: React.FC<MapWorkspaceProps> = ({onSelectLocationForQuote}) => {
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
      fallbackQuery?: string
    ) => {
      if (!placesLib) return;
      setIsSearching(true);
      setSearchError(null);
      setActivePresetId(presetId);

      try {
        let {places} = await placesLib.Place.searchByText({
          textQuery: query,
          fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          maxResultCount: 1,
          language: 'es',
        });

        let place = places?.[0];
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
          displayName: place.displayName || label,
          formattedAddress: place.formattedAddress || query,
          position,
          googleMapsURI: place.googleMapsURI || undefined,
        };

        setSelectedNode(resolved);
        setInfoOpen(true);

        if (map) {
          map.panTo(position);
          map.setZoom(presetId === 'huayopata-plant' ? 14 : 11);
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

  // Focus initially on Huayopata, La Convención, Cusco via Places API (New)
  useEffect(() => {
    if (placesLib && !hasAttemptedInitialRef.current) {
      hasAttemptedInitialRef.current = true;
      const initial = HUAYOPATA_PRESETS[0];
      runPlacesSearch(
        initial.query,
        initial.id,
        initial.label,
        initial.role,
        'fallbackQuery' in initial ? initial.fallbackQuery : undefined
      );
    }
  }, [placesLib, runPlacesSearch]);

  const handleCustomSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = searchText.trim();
    if (!cleaned) return;
    runPlacesSearch(cleaned, 'custom', cleaned, 'Destino de distribución o consulta');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left Column: Huayopata Presets & Search */}
      <div className="lg:col-span-5 flex flex-col justify-between bg-[#092808] text-white p-6 md:p-8">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-[#EAC100]">
            Ubicación de Planta · Huayopata, Cusco
          </p>
          <h3 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-tight mt-2 text-balance">
            Sector Yanayaco Chico s/n
          </h3>
          <p className="text-sm text-white/80 mt-3 leading-relaxed">
            Explora en Google Maps el distrito de Huayopata, la provincia de La Convención y la
            región Cusco, o busca tu ciudad de destino para consultas de distribución.
          </p>

          <div className="mt-6 space-y-2.5">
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
                      'fallbackQuery' in preset ? preset.fallbackQuery : undefined
                    )
                  }
                  className={`w-full text-left p-4 border transition-colors duration-150 flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#1E5D0C] border-[#EAC100] text-white'
                      : 'bg-white/5 border-white/15 text-white/85 hover:border-[#EAC100]/60'
                  }`}
                >
                  <div>
                    <span className="block font-semibold text-sm">{preset.label}</span>
                    <span className="block text-xs text-white/70 mt-0.5">{preset.role}</span>
                  </div>
                  <MapPin
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isSelected ? 'text-[#EAC100]' : 'text-white/50'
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
              className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2"
            >
              Buscar ciudad o punto de distribución
            </label>
            <div className="flex gap-2">
              <input
                id="gmp-destination-search"
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Ej. Arequipa, Lima, Cusco, Miami..."
                className="flex-1 bg-white/10 border border-white/20 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#EAC100]"
              />
              <button
                type="submit"
                disabled={isSearching || !placesLib}
                className="px-4 py-2.5 bg-[#EAC100] text-[#092808] font-semibold text-sm hover:bg-[#f5cf1b] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>{isSearching ? 'Buscando...' : 'Ubicar'}</span>
              </button>
            </div>
          </form>

          {searchError && (
            <div className="mt-3 space-y-2" role="alert">
              <p className="text-xs text-amber-300">{searchError}</p>
              <a
                href={COMPANY_CONFIG.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EAC100] underline hover:text-white"
              >
                <span>Ubicar Sector Yanayaco Chico en Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* Active Place Summary returned by Google Maps Places API (New) */}
        {selectedNode && (
          <div className="mt-6 pt-5 border-t border-white/15">
            <p className="text-xs text-[#EAC100] font-semibold uppercase tracking-wider">
              Ubicación consultada en Google Maps
            </p>
            <p className="font-semibold text-base text-white mt-1">{selectedNode.displayName}</p>
            <p className="text-xs text-white/75 mt-0.5">{selectedNode.formattedAddress}</p>
            <p className="text-xs text-white/60 mt-1 tabular-nums">
              Coordenadas: {selectedNode.position.lat.toFixed(4)},{' '}
              {selectedNode.position.lng.toFixed(4)}
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              {onSelectLocationForQuote && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectLocationForQuote(selectedNode.displayName);
                    navigateToSeoRoute('/contacto', 'contacto');
                  }}
                  className="px-3.5 py-2 text-xs font-semibold bg-white text-[#092808] hover:bg-[#EAC100] transition-colors whitespace-nowrap"
                >
                  Consultar distribución aquí
                </button>
              )}
              {selectedNode.googleMapsURI && (
                <a
                  href={selectedNode.googleMapsURI}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-white/30 text-white hover:border-[#EAC100] hover:text-[#EAC100] transition-colors whitespace-nowrap"
                >
                  <span>Abrir en Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Right Column: Interactive Google Map */}
      <div className="lg:col-span-7 relative min-h-[460px] h-[460px] lg:h-auto border border-[#0B2909]/15 bg-[#e8eadb]">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={CUSCO_VIEWPORT_CENTER}
          defaultZoom={9}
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
                <Pin background="#092808" borderColor="#EAC100" glyphColor="#EAC100" scale={1.2} />
              </AdvancedMarker>

              {infoOpen && marker && (
                <InfoWindow
                  anchor={marker}
                  maxWidth={270}
                  onCloseClick={() => setInfoOpen(false)}
                >
                  <div className="p-1 text-[#0B2909]">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1E5D0C]">
                      {selectedNode.role}
                    </p>
                    <p className="font-bold text-sm mt-0.5">{selectedNode.displayName}</p>
                    <p className="text-xs text-neutral-600 mt-1">
                      {selectedNode.formattedAddress}
                    </p>
                  </div>
                </InfoWindow>
              )}
            </>
          )}
        </GoogleMap>
      </div>
    </div>
  );
};

interface PeruTeaMapsSectionProps {
  onSelectLocationForQuote?: (locationLabel: string) => void;
}

const isLikelyGoogleMapsKey = (key: string) => /^AIza[0-9A-Za-z_-]{25,}$/.test(key);

export const PeruTeaMapsSection: React.FC<PeruTeaMapsSectionProps> = ({
  onSelectLocationForQuote,
}) => {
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
      aria-labelledby="mapa-heading"
      className="bg-[#FAF7EB] py-20 md:py-24 px-6 md:px-10 border-t border-[#0B2909]/10"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1E5D0C]">
              Google Maps · Planta Industrial en Cusco
            </p>
            <h2
              id="mapa-heading"
              className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-[#0B2909] leading-[0.95] mt-2 text-balance"
            >
              UBICACIÓN EN
              <br />
              <span className="text-[#1E5D0C]">HUAYOPATA, CUSCO.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base text-[#0B2909]/75 leading-relaxed">
            {COMPANY_CONFIG.location.address}. Consulta nuestra ubicación territorial en La
            Convención, Cusco, o ubica ciudades de destino para distribución.
          </p>
        </div>

        {loadingKey ? (
          <div className="h-[460px] flex items-center justify-center bg-[#092808]/5 border border-[#0B2909]/15 text-sm text-[#0B2909]/70">
            Cargando mapa interactivo de Huayopata, Cusco...
          </div>
        ) : apiKey && !mapsConfigError ? (
          <APIProvider apiKey={apiKey} libraries={['places', 'marker']} language="es" region="PE">
            <InteractiveHuayopataMap onSelectLocationForQuote={onSelectLocationForQuote} />
          </APIProvider>
        ) : (
          <div className="bg-[#092808] text-white p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <Compass className="w-8 h-8 text-[#EAC100] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="font-display text-2xl font-bold uppercase">
                  Planta Industrial en Huayopata, La Convención, Cusco
                </h3>
                <p className="text-sm text-white/80 mt-1 max-w-xl">
                  {COMPANY_CONFIG.location.address}. Consulta directamente nuestra ubicación
                  geográfica en Google Maps.
                </p>
              </div>
            </div>
            <a
              href={COMPANY_CONFIG.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#EAC100] text-[#092808] text-xs font-bold uppercase tracking-wider hover:bg-[#f6cf1a] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Ubicar Sector Yanayaco Chico en Google Maps</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
