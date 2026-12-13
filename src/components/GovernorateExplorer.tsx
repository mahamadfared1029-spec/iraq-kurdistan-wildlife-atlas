import { useMemo, useState } from 'react';
import { ArrowRight, Bug, Leaf, Map } from 'lucide-react';
import type { GovernorateRecord, SpeciesRecord } from '../types/atlas';
import { speciesMatchesGovernorate } from '../utils/atlasHelpers';

interface GovernorateExplorerProps {
  governorates: GovernorateRecord[];
  species: SpeciesRecord[];
  onSelectGovernorateForSpecies: (governorate: string) => void;
}

export function GovernorateExplorer({
  governorates,
  species,
  onSelectGovernorateForSpecies,
}: GovernorateExplorerProps) {
  const [selectedName, setSelectedName] = useState(governorates[0]?.governorate ?? '');

  const governorateCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const gov of governorates) {
      counts[gov.governorate] = species.filter((s) =>
        speciesMatchesGovernorate(s, gov.governorate)
      ).length;
    }
    return counts;
  }, [governorates, species]);

  const activeGov =
    governorates.find((g) => g.governorate === selectedName) ?? governorates[0];

  return (
    <section
      id="governorates"
      className="border-b border-[#1B4332]/15 py-12 sm:py-16 dark:border-emerald-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-code text-xs font-semibold tracking-wider text-[#1B4332] uppercase dark:text-emerald-400">
              Provincial Biogeography
            </span>
            <h2 className="font-serif-display mt-1 text-3xl font-bold text-[#0F172A] sm:text-4xl dark:text-slate-50">
              Governorate Biodiversity Explorer (18 Governorates)
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Select any of Iraq &amp; Kurdistan&apos;s 18 governorates to inspect its dominant ecoregion,
              indicator insects, flagship wildlife &amp; flora, and associated species records.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-7">
            {governorates.map((gov) => {
              const active = gov.governorate === activeGov?.governorate;
              const count = governorateCounts[gov.governorate] ?? 0;
              return (
                <button
                  key={gov.governorate}
                  type="button"
                  onClick={() => setSelectedName(gov.governorate)}
                  className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                    active
                      ? 'border-[#1B4332] bg-[#1B4332] text-white shadow-sm dark:border-emerald-500 dark:bg-emerald-700'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-[#1B4332]/40 hover:bg-[#1B4332]/5 dark:border-emerald-900/50 dark:bg-[#111E18] dark:text-slate-200 dark:hover:bg-emerald-900/30'
                  }`}
                >
                  <div>
                    <span className="font-serif-display block text-lg font-bold">
                      {gov.governorate}
                    </span>
                    <span
                      className={`mt-0.5 block text-[11px] leading-snug ${
                        active ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {gov.ecoregion}
                    </span>
                  </div>
                  <span
                    className={`font-mono-code mt-2.5 inline-block text-[11px] font-semibold ${
                      active ? 'text-amber-200' : 'text-[#1B4332] dark:text-emerald-400'
                    }`}
                  >
                    {count} matched species
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            {activeGov && (
              <article className="flex h-full flex-col justify-between rounded-2xl border border-[#1B4332]/20 bg-white p-6 shadow-sm dark:border-emerald-800/50 dark:bg-[#111E18]">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1B4332]/10 px-3 py-1 text-xs font-semibold text-[#1B4332] dark:bg-emerald-900/50 dark:text-emerald-300">
                    <Map className="h-3.5 w-3.5" aria-hidden="true" />
                    {activeGov.ecoregion}
                  </div>

                  <h3 className="font-serif-display mt-4 text-3xl font-bold text-[#0F172A] dark:text-slate-50">
                    {activeGov.governorate} Governorate
                  </h3>
                  <p className="font-mono-code mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {governorateCounts[activeGov.governorate] ?? 0} species records linked via regional &amp; national distribution
                  </p>

                  <div className="mt-6 space-y-4">
                    <div className="rounded-xl bg-[#F8F7F4] p-4 dark:bg-[#0B1410]">
                      <h4 className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#1B4332] uppercase dark:text-emerald-400">
                        <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                        Key Wildlife &amp; Native Flora
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {activeGov.keyWildlifeAndFlora}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#F8F7F4] p-4 dark:bg-[#0B1410]">
                      <h4 className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#1B4332] uppercase dark:text-emerald-400">
                        <Bug className="h-3.5 w-3.5" aria-hidden="true" />
                        Dominant Insects &amp; Pollinators
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {activeGov.dominantInsects}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-4 dark:border-emerald-900/50">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectGovernorateForSpecies(activeGov.governorate);
                      document.getElementById('species-explorer')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#143326] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:bg-emerald-700 dark:hover:bg-emerald-600"
                  >
                    Explore {activeGov.governorate} Species in Atlas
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
