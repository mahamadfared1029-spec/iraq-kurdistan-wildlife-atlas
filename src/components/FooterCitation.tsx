import { useState } from 'react';
import { BookMarked, Check, Copy, ExternalLink, FileCode2, Sparkles } from 'lucide-react';
import { APA_ATLAS_CITATION } from '../utils/atlasHelpers';

export function FooterCitation() {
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
    <footer id="citations" className="bg-[#1B4332] py-12 text-[#F8F7F4] sm:py-16 dark:bg-[#08100C]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-200">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Coming Soon: BioCLIP Wildlife AI Identifier
            </div>

            <h2 className="font-serif-display mt-4 text-3xl font-bold text-white">
              Reproducible Science &amp; Academic Citation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-emerald-100/90">
              Authored by <strong className="text-white">Mustafa Farid Yahya</strong> · Department of Biology,
              College of Education, Salahaddin University-Erbil, Kurdistan Region, Iraq.
            </p>

            <div className="mt-5 rounded-2xl border border-white/15 bg-black/20 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-code flex items-center gap-1.5 text-xs font-semibold text-emerald-200 uppercase">
                  <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                  APA 7th Edition Citation
                </span>
                <button
                  type="button"
                  onClick={handleCopyApa}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/25 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
              <p className="font-mono-code mt-2.5 text-xs leading-relaxed text-emerald-50/90">
                {APA_ATLAS_CITATION}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-mono-code text-xs font-semibold tracking-wider text-emerald-200 uppercase">
              Verified Archival &amp; Code Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://orcid.org/0009-0003-3003-5650"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-emerald-50 transition hover:bg-white/15"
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
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-emerald-50 transition hover:bg-white/15"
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
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-emerald-50 transition hover:bg-white/15"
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
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-emerald-50 transition hover:bg-white/15"
                >
                  <span>GitHub: mahamadfared1029-spec</span>
                  <ExternalLink className="h-4 w-4 opacity-75" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="./notebooks/Iraq_Kurdistan_Biodiversity_Analytics_v6.ipynb"
                  download="Iraq_Kurdistan_Biodiversity_Analytics_v6.ipynb"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-emerald-50 transition hover:bg-white/15"
                >
                  <span>Download Python Analytics Notebook (.ipynb)</span>
                  <FileCode2 className="h-4 w-4 opacity-75" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-emerald-200/80 sm:flex-row sm:items-center">
          <p>
            Iraq &amp; Kurdistan Wildlife &amp; Biodiversity Atlas (v6.0) · Open Data Licensed under CC BY 4.0.
          </p>
          <p className="font-mono-code">
            512 Species · 181/181 Terrestrial Non-Avian Vertebrates · 18 Governorates · 14 KBAs
          </p>
        </div>
      </div>
    </footer>
  );
}
