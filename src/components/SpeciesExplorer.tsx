import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Filter, RotateCcw, Search } from 'lucide-react';
import type { GovernorateRecord, IucnStatus, SpeciesRecord } from '../types/atlas';
import {
  formatShortChapter,
  IUCN_META,
  IUCN_ORDER,
  speciesMatchesRegionFilter,
  THREATENED_STATUSES,
} from '../utils/atlasHelpers';
import { SpeciesModal } from './SpeciesModal';

interface SpeciesExplorerProps {
  species: SpeciesRecord[];
  governorates: GovernorateRecord[];
  ecoregions: string[];
  externalRegionFilter: string;
  onExternalRegionConsumed?: () => void;
}

const PAGE_SIZE = 24;

export function SpeciesExplorer({
  species,
  governorates,
  ecoregions,
  externalRegionFilter,
}: SpeciesExplorerProps) {
  const [query, setQuery] = useState('');
  const [selectedChapter, setSelectedChapter] = useState('ALL');
  const [selectedIucn, setSelectedIucn] = useState<'ALL' | 'THREATENED' | IucnStatus>('ALL');
  const [selectedRegion, setSelectedRegion] = useState('ALL');
  const [page, setPage] = useState(1);
  const [activeSpecies, setActiveSpecies] = useState<SpeciesRecord | null>(null);

  useEffect(() => {
    if (externalRegionFilter) {
      setSelectedRegion(externalRegionFilter);
      setPage(1);
    }
  }, [externalRegionFilter]);

  const chapters = useMemo(
    () => [...new Set(species.map((s) => s.chapter))],
    [species]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return species.filter((item) => {
      if (selectedChapter !== 'ALL' && item.chapter !== selectedChapter) return false;
      if (selectedIucn === 'THREATENED' && !THREATENED_STATUSES.has(item.iucnStatus)) return false;
      if (
        selectedIucn !== 'ALL' &&
        selectedIucn !== 'THREATENED' &&
        item.iucnStatus !== selectedIucn
      ) {
        return false;
      }
      if (!speciesMatchesRegionFilter(item, selectedRegion)) return false;

      if (!q) return true;
      return (
        item.vernacularNameEn.toLowerCase().includes(q) ||
        item.scientificName.toLowerCase().includes(q) ||
        item.localNamesArKu.toLowerCase().includes(q) ||
        item.family.toLowerCase().includes(q) ||
        item.distributionIraq.toLowerCase().includes(q) ||
        item.occurrenceID.toLowerCase().includes(q)
      );
    });
  }, [species, query, selectedChapter, selectedIucn, selectedRegion]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage]
  );

  const resetFilters = () => {
    setQuery('');
    setSelectedChapter('ALL');
    setSelectedIucn('ALL');
    setSelectedRegion('ALL');
    setPage(1);
  };

  const hasActiveFilters =
    query !== '' ||
    selectedChapter !== 'ALL' ||
    selectedIucn !== 'ALL' ||
    selectedRegion !== 'ALL';

  return (
    <section
      id="species-explorer"
      className="border-b border-[#1B4332]/15 py-12 sm:py-16 dark:border-emerald-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-code text-xs font-semibold tracking-wider text-[#1B4332] uppercase dark:text-emerald-400">
              Taxonomic &amp; Conservation Inventory
            </span>
            <h2 className="font-serif-display mt-1 text-3xl font-bold text-[#0F172A] sm:text-4xl dark:text-slate-50">
              512-Species Interactive Explorer
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Instant client-side search across English, Latin binomials, Arabic/Kurdish vernaculars,
              families, and Iraqi distribution records. Click any card for full conservation &amp; citation details.
            </p>
          </div>
          <div className="font-mono-code rounded-xl border border-[#1B4332]/20 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 dark:border-emerald-800/50 dark:bg-[#111E18] dark:text-slate-300">
            Showing {filtered.length} of {species.length} Species
          </div>
        </div>

        {/* Multi-filter bar */}
        <div className="rounded-2xl border border-[#1B4332]/20 bg-white p-4 shadow-xs sm:p-5 dark:border-emerald-800/50 dark:bg-[#111E18]">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <label htmlFor="species-search" className="sr-only">
                Search species
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="species-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search English, Latin, Arabic/Kurdish, family, or governorate..."
                className="w-full rounded-xl border border-slate-300 bg-[#F8F7F4] py-2.5 pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/20 focus:outline-none dark:border-emerald-800/60 dark:bg-[#0B1410] dark:text-slate-100 dark:focus:border-emerald-500"
              />
            </div>

            <div className="md:col-span-4">
              <label htmlFor="chapter-filter" className="sr-only">
                Taxonomic Chapter
              </label>
              <select
                id="chapter-filter"
                value={selectedChapter}
                onChange={(e) => {
                  setSelectedChapter(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-300 bg-[#F8F7F4] px-3 py-2.5 text-sm text-slate-900 focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/20 focus:outline-none dark:border-emerald-800/60 dark:bg-[#0B1410] dark:text-slate-100"
              >
                <option value="ALL">All 10 Taxonomic Chapters ({species.length})</option>
                {chapters.map((ch) => (
                  <option key={ch} value={ch}>
                    {formatShortChapter(ch)}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="region-filter" className="sr-only">
                Biogeographical Region or Governorate
              </label>
              <select
                id="region-filter"
                value={selectedRegion}
                onChange={(e) => {
                  setSelectedRegion(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-300 bg-[#F8F7F4] px-3 py-2.5 text-sm text-slate-900 focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/20 focus:outline-none dark:border-emerald-800/60 dark:bg-[#0B1410] dark:text-slate-100"
              >
                <option value="ALL">All Regions &amp; Governorates</option>
                <optgroup label="Biogeographical Ecoregions (4)">
                  {ecoregions.map((eco) => (
                    <option key={eco} value={`ECO:${eco}`}>
                      {eco}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Iraqi Governorates (18)">
                  {governorates.map((g) => (
                    <option key={g.governorate} value={g.governorate}>
                      {g.governorate}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3.5 dark:border-emerald-900/50">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by IUCN Red List Status">
              <span className="mr-1 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                IUCN:
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedIucn('ALL');
                  setPage(1);
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  selectedIucn === 'ALL'
                    ? 'bg-[#1B4332] text-white dark:bg-emerald-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#0B1410] dark:text-slate-300'
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedIucn('THREATENED');
                  setPage(1);
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  selectedIucn === 'THREATENED'
                    ? 'bg-red-700 text-white'
                    : 'bg-red-50 text-red-800 hover:bg-red-100 dark:bg-red-950/40 dark:text-red-300'
                }`}
              >
                Threatened (CR+EN+VU)
              </button>
              {IUCN_ORDER.map((code) => {
                const meta = IUCN_META[code];
                const active = selectedIucn === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setSelectedIucn(code);
                      setPage(1);
                    }}
                    title={meta.label}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                      active
                        ? meta.bgClass
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#0B1410] dark:text-slate-300'
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-emerald-800 dark:text-slate-300 dark:hover:bg-emerald-900/40"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Results Grid */}
        {pageItems.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white/60 p-10 text-center dark:border-emerald-800/60 dark:bg-[#111E18]/60">
            <p className="font-serif-display text-2xl font-semibold text-slate-800 dark:text-slate-200">
              No matching species records found
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Try clearing one of the taxonomic, IUCN status, or regional filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#1B4332] px-4 py-2 text-sm font-semibold text-white hover:bg-[#143326]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pageItems.map((item) => {
              const meta = IUCN_META[item.iucnStatus] ?? IUCN_META.NE;
              return (
                <button
                  key={item.occurrenceID}
                  type="button"
                  onClick={() => setActiveSpecies(item)}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#1B4332]/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:border-emerald-900/50 dark:bg-[#111E18] dark:hover:border-emerald-600/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-code text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {item.occurrenceID} · {item.family}
                      </span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${meta.bgClass}`}>
                        {item.iucnStatus}
                      </span>
                    </div>

                    <h3 className="font-serif-display mt-2.5 text-xl font-bold text-[#0F172A] group-hover:text-[#1B4332] dark:text-slate-50 dark:group-hover:text-emerald-300">
                      {item.vernacularNameEn}
                    </h3>
                    <p className="text-sm italic text-[#1B4332] dark:text-emerald-400">
                      {item.scientificName}
                    </p>

                    <p className="mt-2 line-clamp-1 text-xs text-slate-600 dark:text-slate-400" dir="auto">
                      {item.localNamesArKu}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3 dark:border-emerald-900/40">
                    <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.ecologyAndSignificance}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      <span className="truncate pr-2">{item.distributionIraq}</span>
                      <span className="shrink-0 font-semibold text-[#1B4332] group-hover:underline dark:text-emerald-400">
                        Details →
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-between gap-4">
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Page {safePage} of {totalPages} ({filtered.length} records)
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:pointer-events-none disabled:opacity-40 dark:border-emerald-800 dark:bg-[#111E18] dark:text-slate-200"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:pointer-events-none disabled:opacity-40 dark:border-emerald-800 dark:bg-[#111E18] dark:text-slate-200"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>

      <SpeciesModal species={activeSpecies} onClose={() => setActiveSpecies(null)} />
    </section>
  );
}
