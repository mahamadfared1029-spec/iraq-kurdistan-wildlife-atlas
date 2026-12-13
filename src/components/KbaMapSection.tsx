import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { AlertTriangle, Compass, Layers, MapPin, Mountain, ShieldCheck, ArrowRight } from 'lucide-react';
import type { ParsedKbaSite, ProtectedAreaRecord } from '../types/atlas';
import { parseKbaSite } from '../utils/atlasHelpers';

type BasemapMode = 'topo' | 'satellite' | 'street';

const BASEMAPS: Record<BasemapMode, { label: string; url: string; attribution: string }> = {
  topo: {
    label: 'Topo',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
  },
  satellite: {
    label: 'Satellite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
  },
  street: {
    label: 'Street',
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
  },
};

interface KbaMapSectionProps {
  kbas: ProtectedAreaRecord[];
  isActive: boolean;
  onFilterByGovernorate: (governorateHint: string) => void;
}

function extractPrimaryGovernorate(govLabel: string): string {
  const candidates = [
    'Erbil',
    'Sulaymaniyah',
    'Duhok',
    'Maysan',
    'Dhi Qar',
    'Basra',
    'Wasit',
    'Al-Qadisiyyah',
    'Al-Muthanna',
  ];
  for (const name of candidates) {
    if (govLabel.toLowerCase().includes(name.toLowerCase())) {
      return name;
    }
  }
  return 'ALL';
}

export function KbaMapSection({ kbas, isActive, onFilterByGovernorate }: KbaMapSectionProps) {
  const parsedSites = useMemo<ParsedKbaSite[]>(
    () => kbas.map((site, idx) => parseKbaSite(site, idx)),
    [kbas]
  );

  const [selectedId, setSelectedId] = useState<string>(parsedSites[0]?.id ?? '');
  const [basemap, setBasemap] = useState<BasemapMode>('topo');

  const selectedSite = useMemo(
    () => parsedSites.find((s) => s.id === selectedId) ?? parsedSites[0],
    [parsedSites, selectedId]
  );

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<Map<string, L.CircleMarker[]>>(new Map());

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [33.4, 45.2],
      zoom: 6,
      minZoom: 5,
      maxZoom: 15,
      scrollWheelZoom: false,
    });

    mapInstanceRef.current = map;

    const layerGroup = L.layerGroup().addTo(map);
    const markerMap = new Map<string, L.CircleMarker[]>();

    parsedSites.forEach((site) => {
      const points: [number, number][] = [[site.lat, site.lng]];
      if (site.secondaryLatLng) {
        points.push(site.secondaryLatLng);
      }

      const siteMarkers: L.CircleMarker[] = [];
      points.forEach((pt, idx) => {
        const marker = L.circleMarker(pt, {
          radius: 8,
          fillColor: '#1B4332',
          color: '#F8F7F4',
          weight: 2.5,
          opacity: 1,
          fillOpacity: 0.92,
        });

        marker.bindTooltip(
          `${site.siteName}${points.length > 1 ? ` (${idx === 0 ? 'Dokan' : 'Darbandikhan'})` : ''}`,
          { direction: 'top', offset: [0, -8] }
        );

        marker.on('click', () => {
          setSelectedId(site.id);
        });

        marker.addTo(layerGroup);
        siteMarkers.push(marker);
      });

      markerMap.set(site.id, siteMarkers);
    });

    markersRef.current = markerMap;

    const bounds = L.latLngBounds(parsedSites.map((s) => [s.lat, s.lng] as [number, number]));
    map.fitBounds(bounds, { padding: [36, 36] });

    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 60);

    return () => {
      window.clearTimeout(timer);
      map.remove();
      mapInstanceRef.current = null;
      tileLayerRef.current = null;
      markersRef.current.clear();
    };
  }, [parsedSites]);

  useEffect(() => {
    if (!isActive || !mapInstanceRef.current) return;
    const timer = window.setTimeout(() => {
      mapInstanceRef.current?.invalidateSize();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [isActive]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const cfg = BASEMAPS[basemap];
    const tiles = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: 18,
    });
    tiles.addTo(map);
    tileLayerRef.current = tiles;
  }, [basemap]);

  useEffect(() => {
    markersRef.current.forEach((markers, id) => {
      const isSelected = id === selectedId;
      markers.forEach((m) => {
        m.setStyle({
          radius: isSelected ? 11 : 8,
          fillColor: isSelected ? '#D97706' : '#1B4332',
          color: isSelected ? '#FFFFFF' : '#F8F7F4',
          weight: isSelected ? 3 : 2,
          fillOpacity: isSelected ? 1 : 0.9,
        });
        if (isSelected) {
          m.bringToFront();
        }
      });
    });
  }, [selectedId]);

  const handleSelectSite = (site: ParsedKbaSite) => {
    setSelectedId(site.id);
    mapInstanceRef.current?.panTo([site.lat, site.lng], { animate: true });
  };

  return (
    <section className="py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-code text-xs font-semibold tracking-wider text-[#1B4332] uppercase dark:text-emerald-400">
              Spatial Conservation Network
            </span>
            <h2 className="font-serif-display mt-1 text-3xl font-bold text-[#0F172A] sm:text-4xl dark:text-slate-50">
              14 Protected Areas &amp; Key Biodiversity Areas (KBAs)
            </h2>
          </div>
          <div className="font-mono-code self-start rounded-xl border border-[#1B4332]/20 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 sm:self-auto dark:border-emerald-800/50 dark:bg-[#111E18] dark:text-slate-300">
            {parsedSites.length} / 14 Verified Sites · 29.97°N–37.01°N
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-slate-300/80 bg-white shadow-sm dark:border-emerald-800/50 dark:bg-[#111E18]">
              {/* In-map Basemap Layer Toggle */}
              <div
                className="absolute top-3 right-3 z-[400] flex items-center gap-1 rounded-xl border border-slate-300/90 bg-white/95 p-1 shadow-md backdrop-blur-sm dark:border-emerald-800/70 dark:bg-[#0F1D17]/95"
                role="group"
                aria-label="Map basemap layer"
              >
                <Layers className="mx-1.5 h-3.5 w-3.5 text-[#1B4332] dark:text-emerald-400" aria-hidden="true" />
                {(['topo', 'satellite', 'street'] as BasemapMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setBasemap(mode)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1B4332] ${
                      basemap === mode
                        ? 'bg-[#1B4332] text-white dark:bg-emerald-600'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-emerald-900/40'
                    }`}
                  >
                    {BASEMAPS[mode].label}
                  </button>
                ))}
              </div>

              <div
                ref={mapContainerRef}
                aria-label="Interactive map of 14 Protected Areas and Key Biodiversity Areas in Iraq and Kurdistan"
                className="h-[380px] w-full sm:h-[460px]"
              />
            </div>

            {/* Single-row horizontal scrollable pill strip */}
            <div
              className="mt-3 flex items-center gap-2 overflow-x-auto pb-2"
              role="list"
              aria-label="Quick site selector"
            >
              {parsedSites.map((site, i) => {
                const active = site.id === selectedSite?.id;
                return (
                  <button
                    key={site.id}
                    type="button"
                    onClick={() => handleSelectSite(site)}
                    className={`shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                      active
                        ? 'bg-[#1B4332] text-white shadow-xs dark:bg-emerald-600'
                        : 'border border-slate-300/80 bg-white text-slate-700 hover:border-[#1B4332]/40 hover:bg-[#1B4332]/5 dark:border-emerald-800/50 dark:bg-[#111E18] dark:text-slate-300 dark:hover:bg-emerald-900/40'
                    }`}
                  >
                    {i + 1}. {site.siteName.replace(' National Park', '').replace(' KBA', '')}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            {selectedSite && (
              <article className="flex h-full flex-col justify-between rounded-2xl border border-[#1B4332]/20 bg-white p-6 shadow-sm dark:border-emerald-800/50 dark:bg-[#111E18]">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B4332]/10 px-3 py-1 text-xs font-semibold text-[#1B4332] dark:bg-emerald-900/50 dark:text-emerald-300">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      {selectedSite.designation}
                    </span>
                    <span className="font-mono-code text-xs text-slate-500 dark:text-slate-400">
                      {selectedSite.coordsLabel}
                    </span>
                  </div>

                  <h3 className="font-serif-display mt-4 text-2xl font-bold text-[#0F172A] dark:text-slate-50">
                    {selectedSite.siteName}
                  </h3>

                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div className="rounded-xl bg-[#F8F7F4] p-3 dark:bg-[#0B1410]">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                        <MapPin className="h-3.5 w-3.5 text-[#1B4332] dark:text-emerald-400" aria-hidden="true" />
                        Governorate
                      </div>
                      <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
                        {selectedSite.governorate}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#F8F7F4] p-3 dark:bg-[#0B1410]">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                        <Mountain className="h-3.5 w-3.5 text-[#1B4332] dark:text-emerald-400" aria-hidden="true" />
                        Elevation / Context
                      </div>
                      <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
                        {selectedSite.elevationOrTag}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div>
                      <h4 className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#1B4332] uppercase dark:text-emerald-400">
                        <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                        Flagship Taxa
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {selectedSite.flagshipTaxa}
                      </p>
                    </div>

                    <div className="rounded-xl border border-amber-700/20 bg-amber-50/70 p-3.5 dark:border-amber-800/40 dark:bg-amber-950/25">
                      <h4 className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-amber-900 uppercase dark:text-amber-300">
                        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                        Primary Threats
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-amber-950/90 dark:text-amber-200/90">
                        {selectedSite.primaryThreats}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-4 dark:border-emerald-900/50">
                  <button
                    type="button"
                    onClick={() => onFilterByGovernorate(extractPrimaryGovernorate(selectedSite.governorate))}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#143326] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:bg-emerald-700 dark:hover:bg-emerald-600"
                  >
                    Explore {extractPrimaryGovernorate(selectedSite.governorate)} Species
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
