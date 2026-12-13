import type { IucnStatus, ParsedKbaSite, ProtectedAreaRecord, SpeciesRecord } from '../types/atlas';

export interface IucnMeta {
  code: IucnStatus;
  label: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
  dotColor: string;
}

export const IUCN_ORDER: IucnStatus[] = ['CR', 'EN', 'VU', 'NT', 'LC', 'DD', 'NE'];

export const IUCN_META: Record<IucnStatus, IucnMeta> = {
  CR: {
    code: 'CR',
    label: 'Critically Endangered',
    bgClass: 'bg-red-700 text-white dark:bg-red-600',
    textClass: 'text-red-800 dark:text-red-300',
    borderClass: 'border-red-300 dark:border-red-800',
    dotColor: '#B91C1C',
  },
  EN: {
    code: 'EN',
    label: 'Endangered',
    bgClass: 'bg-orange-600 text-white dark:bg-orange-500',
    textClass: 'text-orange-800 dark:text-orange-300',
    borderClass: 'border-orange-300 dark:border-orange-800',
    dotColor: '#C2410C',
  },
  VU: {
    code: 'VU',
    label: 'Vulnerable',
    bgClass: 'bg-amber-600 text-white dark:bg-amber-500 dark:text-slate-950',
    textClass: 'text-amber-800 dark:text-amber-300',
    borderClass: 'border-amber-300 dark:border-amber-800',
    dotColor: '#D97706',
  },
  NT: {
    code: 'NT',
    label: 'Near Threatened',
    bgClass: 'bg-teal-700 text-white dark:bg-teal-600',
    textClass: 'text-teal-800 dark:text-teal-300',
    borderClass: 'border-teal-300 dark:border-teal-800',
    dotColor: '#0F766E',
  },
  LC: {
    code: 'LC',
    label: 'Least Concern',
    bgClass: 'bg-[#1B4332] text-white dark:bg-emerald-700',
    textClass: 'text-[#1B4332] dark:text-emerald-300',
    borderClass: 'border-emerald-300 dark:border-emerald-800',
    dotColor: '#1B4332',
  },
  DD: {
    code: 'DD',
    label: 'Data Deficient',
    bgClass: 'bg-slate-600 text-white dark:bg-slate-500',
    textClass: 'text-slate-700 dark:text-slate-300',
    borderClass: 'border-slate-300 dark:border-slate-700',
    dotColor: '#475569',
  },
  NE: {
    code: 'NE',
    label: 'Not Evaluated',
    bgClass: 'bg-stone-500 text-white dark:bg-stone-600',
    textClass: 'text-stone-700 dark:text-stone-300',
    borderClass: 'border-stone-300 dark:border-stone-700',
    dotColor: '#78716C',
  },
};

export const THREATENED_STATUSES = new Set<IucnStatus>(['CR', 'EN', 'VU']);

export function parseKbaSite(site: ProtectedAreaRecord, index: number): ParsedKbaSite {
  const coordRegex = /(\d+(?:\.\d+)?)°N,\s*(\d+(?:\.\d+)?)°E/g;
  const matches = [...site.coordinatesAndElevation.matchAll(coordRegex)];

  const lat = matches[0] ? parseFloat(matches[0][1]) : 33.31;
  const lng = matches[0] ? parseFloat(matches[0][2]) : 44.36;
  const secondaryLatLng: [number, number] | undefined = matches[1]
    ? [parseFloat(matches[1][1]), parseFloat(matches[1][2])]
    : undefined;

  const pipeParts = site.coordinatesAndElevation.split('|');
  const elevationOrTag =
    pipeParts.length > 1
      ? pipeParts[1].trim()
      : secondaryLatLng
        ? 'Twin Zagros Reservoirs'
        : 'Protected Area';

  const coordsLabel = matches
    .map((m) => `${m[1]}°N, ${m[2]}°E`)
    .join(' / ');

  return {
    ...site,
    id: `kba-${index + 1}`,
    lat,
    lng,
    secondaryLatLng,
    elevationOrTag,
    coordsLabel,
  };
}

const GOVERNORATE_KEYWORDS: Record<string, string[]> = {
  Duhok: ['duhok', 'dohuk', 'zagros', 'kurdistan', 'northern mountains', 'all governorates', 'nationwide'],
  Erbil: ['erbil', 'hawler', 'zagros', 'kurdistan', 'northern mountains', 'all governorates', 'nationwide'],
  Sulaymaniyah: ['sulaymaniyah', 'sulaimani', 'slemani', 'halabja', 'zagros', 'kurdistan', 'northern mountains', 'all governorates', 'nationwide'],
  Nineveh: ['nineveh', 'ninawa', 'mosul', 'sinjar', 'northern', 'all governorates', 'nationwide'],
  Kirkuk: ['kirkuk', 'foothills', 'northern', 'all governorates', 'nationwide'],
  Saladin: ['saladin', 'salah al-din', 'tikrit', 'samarra', 'central', 'tigris', 'all governorates', 'nationwide'],
  Diyala: ['diyala', 'baqubah', 'hamrin', 'central', 'all governorates', 'nationwide'],
  Baghdad: ['baghdad', 'central', 'tigris', 'all governorates', 'nationwide'],
  Babylon: ['babylon', 'babil', 'hillah', 'euphrates', 'central', 'all governorates', 'nationwide'],
  Karbala: ['karbala', 'razzaza', 'central', 'desert', 'all governorates', 'nationwide'],
  Wasit: ['wasit', 'kut', 'dalmaj', 'central', 'tigris', 'all governorates', 'nationwide'],
  'Al-Qadisiyyah': ['qadisiyyah', 'diwaniyah', 'dalmaj', 'central', 'all governorates', 'nationwide'],
  'Al-Anbar': ['anbar', 'western desert', 'badiya', 'euphrates', 'haditha', 'all governorates', 'nationwide'],
  'Al-Najaf': ['najaf', 'bahr al-najaf', 'western desert', 'badiya', 'all governorates', 'nationwide'],
  'Al-Muthanna': ['muthanna', 'sawa', 'samawah', 'western desert', 'badiya', 'all governorates', 'nationwide'],
  Maysan: ['maysan', 'hawizeh', 'marshes', 'southern', 'mesopotamian', 'all governorates', 'nationwide'],
  'Dhi Qar': ['dhi qar', 'nasiriyah', 'chibayish', 'marshes', 'hammar', 'southern', 'all governorates', 'nationwide'],
  Basra: ['basra', 'hammar', 'faw', 'shatt al-arab', 'gulf', 'marshes', 'southern', 'all governorates', 'nationwide'],
};

export function speciesMatchesGovernorate(species: SpeciesRecord, governorate: string): boolean {
  const dist = species.distributionIraq.toLowerCase();
  const keywords = GOVERNORATE_KEYWORDS[governorate] ?? [governorate.toLowerCase()];
  return keywords.some((kw) => dist.includes(kw));
}

export function speciesMatchesRegionFilter(species: SpeciesRecord, regionFilter: string): boolean {
  if (regionFilter === 'ALL') return true;
  if (regionFilter.startsWith('ECO:')) {
    const eco = regionFilter.slice(4);
    const dist = species.distributionIraq.toLowerCase();
    if (eco === 'Northern Mountains & Zagros') {
      return ['zagros', 'kurdistan', 'duhok', 'erbil', 'sulaymaniyah', 'halabja', 'mountain', 'northern', 'all governorates', 'nationwide'].some((k) => dist.includes(k));
    }
    if (eco === 'Central Plains & Orchards') {
      return ['baghdad', 'diyala', 'saladin', 'wasit', 'babylon', 'karbala', 'qadisiyyah', 'central', 'tigris', 'euphrates', 'orchard', 'all governorates', 'nationwide'].some((k) => dist.includes(k));
    }
    if (eco === 'Western Desert (Al-Badiya)') {
      return ['anbar', 'najaf', 'muthanna', 'desert', 'badiya', 'steppe', 'sawa', 'all governorates', 'nationwide'].some((k) => dist.includes(k));
    }
    if (eco === 'Southern Marshes & Gulf') {
      return ['marsh', 'basra', 'maysan', 'dhi qar', 'gulf', 'faw', 'shatt al-arab', 'hawizeh', 'hammar', 'southern', 'all governorates', 'nationwide'].some((k) => dist.includes(k));
    }
    return true;
  }
  return speciesMatchesGovernorate(species, regionFilter);
}

export function formatShortChapter(chapter: string): string {
  return chapter
    .replace(' — 100% Complete National Checklist', '')
    .replace(' — 100% Complete Checklist', '')
    .replace(' — IPM Layer', '');
}

export const APA_ATLAS_CITATION =
  'Yahya, M. F. (2026). Iraq & Kurdistan Wildlife & Biodiversity Atlas (v6.0 — 100% Terrestrial Vertebrates Edition) [Data set & Interactive Monograph]. Zenodo. https://doi.org/10.5281/zenodo.25122390';

export function formatSpeciesRecordCitation(species: SpeciesRecord): string {
  return `${species.vernacularNameEn} (${species.scientificName}; ${species.occurrenceID}, IUCN: ${species.iucnStatus}). In M. F. Yahya (2026), Iraq & Kurdistan Wildlife & Biodiversity Atlas (v6.0). Zenodo. https://doi.org/10.5281/zenodo.25122390`;
}
