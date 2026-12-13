import { useEffect, useState } from 'react';
import { Check, Copy, MapPin, Shield, Sprout, X } from 'lucide-react';
import type { SpeciesRecord } from '../types/atlas';
import { formatShortChapter, formatSpeciesRecordCitation, IUCN_META } from '../utils/atlasHelpers';

interface SpeciesModalProps {
  species: SpeciesRecord | null;
  onClose: () => void;
}

export function SpeciesModal({ species, onClose }: SpeciesModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    if (!species) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [species, onClose]);

  if (!species) return null;

  const meta = IUCN_META[species.iucnStatus] ?? IUCN_META.NE;

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(formatSpeciesRecordCitation(species));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="species-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#1B4332]/25 bg-[#F8F7F4] p-6 shadow-2xl dark:border-emerald-800/60 dark:bg-[#0F1D17]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-emerald-900/50">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-code rounded-md bg-slate-200/80 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-emerald-950 dark:text-emerald-300">
                {species.occurrenceID}
              </span>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${meta.bgClass}`}>
                {meta.code} · {meta.label}
              </span>
              <span className="rounded-full border border-slate-300 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:border-emerald-800 dark:text-slate-300">
                {species.atlasLayer.replace(/_/g, ' ')}
              </span>
            </div>

            <h3
              id="species-modal-title"
              className="font-serif-display mt-3 text-3xl font-bold text-[#0F172A] dark:text-slate-50"
            >
              {species.vernacularNameEn}
            </h3>
            <p className="mt-0.5 text-base italic text-[#1B4332] dark:text-emerald-400">
              {species.scientificName}{' '}
              <span className="not-italic text-slate-500 dark:text-slate-400">
                · Family {species.family}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close species details"
            className="rounded-xl border border-slate-300 bg-white p-2 text-slate-600 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:border-emerald-800 dark:bg-[#13221B] dark:text-slate-300 dark:hover:bg-emerald-900/40"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-emerald-900/50 dark:bg-[#111E18]">
            <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Local Names (Arabic &amp; Kurdish)
            </span>
            <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200" dir="auto">
              {species.localNamesArKu}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-emerald-900/50 dark:bg-[#111E18]">
            <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Taxonomic Chapter
            </span>
            <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
              {formatShortChapter(species.chapter)}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-emerald-900/50 dark:bg-[#111E18]">
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#1B4332] uppercase dark:text-emerald-400">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Distribution in Iraq &amp; Kurdistan
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {species.distributionIraq}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-emerald-900/50 dark:bg-[#111E18]">
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#1B4332] uppercase dark:text-emerald-400">
              <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
              Ecology &amp; Significance
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {species.ecologyAndSignificance}
            </p>
          </div>

          <div className="rounded-xl border border-emerald-700/20 bg-emerald-50/70 p-4 dark:border-emerald-800/50 dark:bg-emerald-950/30">
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#1B4332] uppercase dark:text-emerald-300">
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              Conservation &amp; Management
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {species.conservationAndManagement}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-emerald-900/50">
          <p className="font-mono-code text-[11px] text-slate-500 dark:text-slate-400">
            Cite this record · CC BY 4.0 · Zenodo v6.0
          </p>
          <button
            type="button"
            onClick={handleCopyCitation}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#143326] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:bg-emerald-700 dark:hover:bg-emerald-600"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Copied Record Citation
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copy Record Citation
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
