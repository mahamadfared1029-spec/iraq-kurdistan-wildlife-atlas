import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileCode2,
  Map,
  MapPin,
  Search,
  ShieldAlert,
} from 'lucide-react';
import type { AtlasDataset } from '../types/atlas';
import { THREATENED_STATUSES } from '../utils/atlasHelpers';
import type { AtlasTab } from './Navbar';

interface HeroBenchmarksProps {
  dataset: AtlasDataset;
  onSelectTab: (tab: AtlasTab) => void;
}

export function HeroBenchmarks({ dataset, onSelectTab }: HeroBenchmarksProps) {
  const totalSpecies = dataset.species.length;
  const threatenedCount = dataset.species.filter((s) =>
    THREATENED_STATUSES.has(s.iucnStatus)
  ).length;
  const kbaCount = dataset.protectedAreasAndKBAs.length;
  const vertebrateBenchmark = dataset.nationalCoverageBenchmarks.terrestrialNonAvianVertebrates;

  const kpis = [
    {
      label: 'Deduplicated Species',
      value: totalSpecies.toLocaleString(),
      detail: `${dataset.summary.taxonomicChapters} Taxonomic Chapters · ${dataset.summary.governoratesCovered} Governorates`,
      icon: BookOpen,
      accent: 'border-[#1B4332]/25 bg-white dark:bg-[#111E18] dark:border-emerald-800/50',
    },
    {
      label: 'Terrestrial Non-Avian Vertebrates',
      value: '181 / 181',
      detail: `${vertebrateBenchmark} (74 Mammals · 97 Reptiles · 10 Amphibians)`,
      icon: CheckCircle2,
      accent: 'border-emerald-700/30 bg-emerald-50/60 dark:bg-emerald-950/30 dark:border-emerald-700/50',
    },
    {
      label: 'IUCN Threatened Taxa',
      value: threatenedCount.toLocaleString(),
      detail: `CR (${dataset.summary.iucnBreakdown.CR}) · EN (${dataset.summary.iucnBreakdown.EN}) · VU (${dataset.summary.iucnBreakdown.VU})`,
      icon: ShieldAlert,
      accent: 'border-amber-700/25 bg-amber-50/50 dark:bg-amber-950/20 dark:border-amber-800/50',
    },
    {
      label: 'Protected Areas & KBAs',
      value: kbaCount.toLocaleString(),
      detail: 'From Halgurd-Sakran (3,607 m) to Khawr Abdullah Gulf Mudflats',
      icon: MapPin,
      accent: 'border-teal-700/25 bg-teal-50/40 dark:bg-teal-950/20 dark:border-teal-800/50',
    },
  ];

  const quickActions: {
    tab: AtlasTab;
    title: string;
    subtitle: string;
    icon: typeof MapPin;
  }[] = [
    {
      tab: 'map',
      title: 'Open 14-KBA Interactive Map',
      subtitle: 'Topo, Satellite & Street layers with site details',
      icon: MapPin,
    },
    {
      tab: 'species',
      title: 'Browse 512 Species',
      subtitle: 'Filter by chapter, IUCN status & governorate',
      icon: Search,
    },
    {
      tab: 'governorates',
      title: 'Explore 18 Governorates',
      subtitle: 'Ecoregions, flagship flora & indicator insects',
      icon: Map,
    },
    {
      tab: 'research',
      title: 'Research & Citations',
      subtitle: 'Zenodo DOI, ORCID, Python notebook & APA 7th',
      icon: BookMarked,
    },
  ];

  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#1B4332]/20 bg-[#1B4332]/8 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#1B4332] uppercase dark:border-emerald-700/40 dark:bg-emerald-900/30 dark:text-emerald-300">
            <span>Open Scientific Monograph · CC BY 4.0</span>
            <span aria-hidden="true">·</span>
            <span>Published {dataset.publishedDate}</span>
          </div>

          <h1 className="font-serif-display text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl lg:text-6xl dark:text-slate-50">
            Iraq &amp; Kurdistan Wildlife &amp; Biodiversity Atlas{' '}
            <span className="text-[#1B4332] dark:text-emerald-400">(v6.0)</span>
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
            A standalone, publication-grade digital field guide and spatial biodiversity synthesis spanning
            all 18 Iraqi governorates, 4 major biogeographical ecoregions, and 14 Key Biodiversity Areas—featuring
            100% national checklist coverage of Iraq &amp; Kurdistan&apos;s terrestrial non-avian vertebrates.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="https://doi.org/10.5281/zenodo.25122390"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1B4332] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#143326] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:bg-emerald-700 dark:hover:bg-emerald-600"
            >
              <Award className="h-4 w-4" aria-hidden="true" />
              Zenodo DOI: 10.5281/zenodo.25122390
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>

            <a
              href="https://orcid.org/0009-0003-3003-5650"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-xs transition hover:border-[#1B4332]/40 hover:bg-[#1B4332]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:border-emerald-800/60 dark:bg-[#111E18] dark:text-slate-100 dark:hover:bg-emerald-900/40"
            >
              ORCID: 0009-0003-3003-5650
              <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </a>

            <a
              href="./notebooks/Iraq_Kurdistan_Biodiversity_Analytics_v6.ipynb"
              download="Iraq_Kurdistan_Biodiversity_Analytics_v6.ipynb"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-xs transition hover:border-[#1B4332]/40 hover:bg-[#1B4332]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:border-emerald-800/60 dark:bg-[#111E18] dark:text-slate-100 dark:hover:bg-emerald-900/40"
            >
              <FileCode2 className="h-4 w-4 text-[#1B4332] dark:text-emerald-400" aria-hidden="true" />
              Python Notebook (.ipynb)
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className={`rounded-2xl border p-5 shadow-xs transition hover:shadow-md ${kpi.accent}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
                    {kpi.label}
                  </span>
                  <Icon className="h-5 w-5 text-[#1B4332] dark:text-emerald-400" aria-hidden="true" />
                </div>
                <p className="font-serif-display mt-2 text-3xl font-bold text-[#0F172A] dark:text-slate-50">
                  {kpi.value}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {kpi.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* Quick Navigation Cards to Other App Tabs */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.tab}
                type="button"
                onClick={() => onSelectTab(action.tab)}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#1B4332]/20 bg-white p-4 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#1B4332] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:border-emerald-800/50 dark:bg-[#111E18] dark:hover:border-emerald-500"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1B4332]/10 text-[#1B4332] dark:bg-emerald-900/40 dark:text-emerald-300">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-sm font-bold text-[#0F172A] group-hover:text-[#1B4332] dark:text-slate-100 dark:group-hover:text-emerald-300">
                      {action.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-600 dark:text-slate-400">
                      {action.subtitle}
                    </span>
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#1B4332] dark:group-hover:text-emerald-300"
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
