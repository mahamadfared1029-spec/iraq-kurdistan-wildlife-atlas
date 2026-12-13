import { useState } from 'react';
import { Award, BookMarked, Check, Copy, ExternalLink, FileCode2, Sparkles, UserCheck } from 'lucide-react';
import { APA_ATLAS_CITATION } from '../utils/atlasHelpers';
import type { AtlasTab } from './Navbar';

interface FooterCitationProps {
  onSelectTab: (tab: AtlasTab) => void;
}

export function FooterCitation({ onSelectTab }: FooterCitationProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyApa = async () => {
    try {
      await navigator.clipboard.writeText(APA_ATLAS_CITATION);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono-code text-xs font-semibold tracking-wider text-[#1B4332] uppercase dark:text-emerald-400">
              Open Science &amp; Attribution
            </span>
            <h2 className="font-serif-display mt-1 text-3xl font-bold text-[#0F172A] sm:text-4xl dark:text-slate-50">
              Reproducible Science &amp; Academic Citation
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onSelectTab('ai')}
            className="inline-flex items-center gap-2 rounded-full border border-[#1B4332]/30 bg-[#1B4332] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#143326] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:border-emerald-700/60 dark:bg-emerald-700 dark:hover:bg-emerald-600"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Launch BioCLIP Wildlife AI Identifier
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="rounded-2xl border border-[#1B4332]/20 bg-white p-6 shadow-xs dark:border-emerald-800/50 dark:bg-[#111E18]">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#1B4332] uppercase dark:text-emerald-400">
                <UserCheck className="h-4 w-4" aria-hidden="true" />
                Author &amp; Institutional Affiliation
              </div>
              <p className="font-serif-display mt-2 text-2xl font-bold text-[#0F172A] dark:text-slate-50">
                Mustafa Farid Yahya
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                Department of Biology, College of Education, Salahaddin University-Erbil, Kurdistan Region, Iraq.
              </p>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                Dataset &amp; Monograph License: Creative Commons Attribution 4.0 International (CC BY 4.0).
              </p>
            </div>

            <div className="rounded-2xl border border-[#1B4332]/25 bg-[#1B4332] p-6 text-[#F8F7F4] shadow-sm dark:border-emerald-800/60 dark:bg-[#0F241B]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-code flex items-center gap-1.5 text-xs font-semibold text-emerald-200 uppercase">
                  <BookMarked className="h-4 w-4" aria-hidden="true" />
                  APA 7th Edition Citation
                </span>
                <button
                  type="button"
                  onClick={handleCopyApa}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/25 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                      Copied APA Citation
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy APA 7th Citation
                    </>
                  )}
                </button>
              </div>
              <p className="font-mono-code mt-3 text-xs leading-relaxed text-emerald-50/95 sm:text-sm">
                {APA_ATLAS_CITATION}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#1B4332]/20 bg-white p-6 shadow-xs lg:col-span-5 dark:border-emerald-800/50 dark:bg-[#111E18]">
            <h3 className="font-mono-code flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#1B4332] uppercase dark:text-emerald-400">
              <Award className="h-4 w-4" aria-hidden="true" />
              Verified Archival &amp; Reproducibility Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://orcid.org/0009-0003-3003-5650"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8F7F4] px-4 py-3 font-medium text-slate-800 transition hover:border-[#1B4332]/40 hover:bg-[#1B4332]/5 dark:border-emerald-900/50 dark:bg-[#0B1410] dark:text-slate-200 dark:hover:bg-emerald-900/30"
                >
                  <span>ORCID: 0009-0003-3003-5650</span>
                  <ExternalLink className="h-4 w-4 opacity-75" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://doi.org/10.5281/zenodo.25122390"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8F7F4] px-4 py-3 font-medium text-slate-800 transition hover:border-[#1B4332]/40 hover:bg-[#1B4332]/5 dark:border-emerald-900/50 dark:bg-[#0B1410] dark:text-slate-200 dark:hover:bg-emerald-900/30"
                >
                  <span>Zenodo v6.0 Monograph &amp; Dataset</span>
                  <ExternalLink className="h-4 w-4 opacity-75" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://doi.org/10.5281/zenodo.25117005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8F7F4] px-4 py-3 font-medium text-slate-800 transition hover:border-[#1B4332]/40 hover:bg-[#1B4332]/5 dark:border-emerald-900/50 dark:bg-[#0B1410] dark:text-slate-200 dark:hover:bg-emerald-900/30"
                >
                  <span>Zenodo Citizen-Science Report</span>
                  <ExternalLink className="h-4 w-4 opacity-75" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/mahamadfared1029-spec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8F7F4] px-4 py-3 font-medium text-slate-800 transition hover:border-[#1B4332]/40 hover:bg-[#1B4332]/5 dark:border-emerald-900/50 dark:bg-[#0B1410] dark:text-slate-200 dark:hover:bg-emerald-900/30"
                >
                  <span>GitHub: mahamadfared1029-spec</span>
                  <ExternalLink className="h-4 w-4 opacity-75" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="./notebooks/Iraq_Kurdistan_Biodiversity_Analytics_v6.ipynb"
                  download="Iraq_Kurdistan_Biodiversity_Analytics_v6.ipynb"
                  className="flex items-center justify-between rounded-xl border border-[#1B4332]/30 bg-[#1B4332]/8 px-4 py-3 font-semibold text-[#1B4332] transition hover:bg-[#1B4332]/15 dark:border-emerald-700/50 dark:bg-emerald-900/30 dark:text-emerald-300"
                >
                  <span>Download Python Analytics Notebook (.ipynb)</span>
                  <FileCode2 className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
