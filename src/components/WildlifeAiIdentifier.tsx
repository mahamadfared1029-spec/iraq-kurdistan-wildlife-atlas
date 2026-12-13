import { useMemo, useRef, useState } from 'react';
import { ExternalLink, ImagePlus, Loader2, Sparkles, Upload } from 'lucide-react';
import type { SpeciesRecord } from '../types/atlas';
import { formatShortChapter, IUCN_META } from '../utils/atlasHelpers';
import { SpeciesModal } from './SpeciesModal';

interface WildlifeAiIdentifierProps {
  species: SpeciesRecord[];
}

interface PredictionResult {
  species: SpeciesRecord;
  score: number;
}

type ZeroShotClassifier = (
  image: string,
  candidateLabels: string[],
  options?: { topk?: number }
) => Promise<Array<{ label: string; score: number }>>;

const COLAB_BIOCLIP_URL =
  'https://colab.research.google.com/github/mahamadfared1029-spec/iraq-kurdistan-wildlife-atlas/blob/main/notebooks/Run_BioCLIP_Colab.ipynb';

export function WildlifeAiIdentifier({ species }: WildlifeAiIdentifierProps) {
  const chapters = useMemo(
    () => [...new Set(species.map((s) => s.chapter))],
    [species]
  );

  const [selectedChapter, setSelectedChapter] = useState<string>(chapters[0] ?? 'ALL');
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [results, setResults] = useState<PredictionResult[]>([]);
  const [activeSpecies, setActiveSpecies] = useState<SpeciesRecord | null>(null);

  const classifierRef = useRef<ZeroShotClassifier | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const candidates = useMemo(() => {
    if (selectedChapter === 'ALL') return species;
    return species.filter((s) => s.chapter === selectedChapter);
  }, [species, selectedChapter]);

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;
    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
    }
    const url = URL.createObjectURL(file);
    setImagePreviewUrl(url);
    setFileName(file.name);
    setResults([]);
    setErrorMessage('');
    setStatusMessage('');
  };

  const handleIdentify = async () => {
    if (!imagePreviewUrl) return;
    setIsLoading(true);
    setErrorMessage('');
    setResults([]);

    try {
      if (!classifierRef.current) {
        setStatusMessage('Lazy-loading in-browser CLIP model (Xenova/clip-vit-base-patch32)...');
        const { pipeline } = await import('@huggingface/transformers');
        const loaded = await pipeline(
          'zero-shot-image-classification',
          'Xenova/clip-vit-base-patch32'
        );
        classifierRef.current = loaded as unknown as ZeroShotClassifier;
      }

      setStatusMessage(`Scoring ${candidates.length} candidate species in your browser...`);

      const labelToSpecies = new Map<string, SpeciesRecord>();
      const labels: string[] = [];
      for (const sp of candidates) {
        const label = `${sp.vernacularNameEn} (${sp.scientificName})`;
        labelToSpecies.set(label, sp);
        labels.push(label);
      }

      const rawOutput = await classifierRef.current(imagePreviewUrl, labels, {
        topk: Math.min(5, labels.length),
      });

      const mapped: PredictionResult[] = [];
      for (const item of rawOutput) {
        const match = labelToSpecies.get(item.label);
        if (match) {
          mapped.push({ species: match, score: item.score });
        }
      }

      setResults(mapped.slice(0, 5));
      setStatusMessage('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to run in-browser CLIP inference.';
      setErrorMessage(msg);
      setStatusMessage('');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-code inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#1B4332] uppercase dark:text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Zero-Server Browser Inference · @huggingface/transformers
            </span>
            <h2 className="font-serif-display mt-1 text-3xl font-bold text-[#0F172A] sm:text-4xl dark:text-slate-50">
              Wildlife AI Identifier
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Upload a field photograph to run zero-shot CLIP identification directly in your browser
              against Iraq &amp; Kurdistan&apos;s 512-species checklist. Model weights load only when you click
              Identify Species.
            </p>
          </div>

          <a
            href={COLAB_BIOCLIP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#1B4332]/30 bg-white px-4 py-2.5 text-xs font-semibold text-[#1B4332] shadow-xs transition hover:border-[#1B4332] hover:bg-[#1B4332]/5 dark:border-emerald-700/60 dark:bg-[#111E18] dark:text-emerald-300 dark:hover:bg-emerald-900/30"
          >
            Run Full BioCLIP (TreeOfLife-10M) in Google Colab
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left column: Upload & Controls */}
          <div className="space-y-4 rounded-2xl border border-[#1B4332]/20 bg-white p-6 shadow-xs lg:col-span-5 dark:border-emerald-800/50 dark:bg-[#111E18]">
            <div>
              <label
                htmlFor="ai-chapter-select"
                className="block text-xs font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400"
              >
                Taxonomic Chapter Scope
              </label>
              <select
                id="ai-chapter-select"
                value={selectedChapter}
                onChange={(e) => setSelectedChapter(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8F7F4] px-3 py-2.5 text-sm text-slate-900 focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/20 focus:outline-none dark:border-emerald-800/60 dark:bg-[#0B1410] dark:text-slate-100"
              >
                {chapters.map((ch) => {
                  const count = species.filter((s) => s.chapter === ch).length;
                  return (
                    <option key={ch} value={ch}>
                      {formatShortChapter(ch)} ({count})
                    </option>
                  );
                })}
                <option value="ALL">All 512 Species (Slower in Browser)</option>
              </select>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Selecting a specific chapter (e.g., Mammals, Reptiles, Birds) keeps browser CLIP fast.
              </p>
            </div>

            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                aria-label="Upload wildlife photograph"
                className="hidden"
                onChange={(e) => handleFileChange(e.target.files?.[0])}
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#1B4332]/30 bg-[#F8F7F4] p-6 text-center transition hover:border-[#1B4332] hover:bg-[#1B4332]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:border-emerald-800/60 dark:bg-[#0B1410] dark:hover:border-emerald-500"
              >
                {imagePreviewUrl ? (
                  <div className="w-full space-y-3">
                    <img
                      src={imagePreviewUrl}
                      alt="Uploaded wildlife preview"
                      className="mx-auto max-h-56 rounded-xl object-contain shadow-xs"
                    />
                    <span className="font-mono-code block truncate text-xs text-slate-600 dark:text-slate-400">
                      {fileName} · Click to change image
                    </span>
                  </div>
                ) : (
                  <>
                    <ImagePlus className="h-9 w-9 text-[#1B4332] dark:text-emerald-400" aria-hidden="true" />
                    <span className="mt-2.5 text-sm font-semibold text-[#0F172A] dark:text-slate-100">
                      Upload Wildlife or Flora Photo
                    </span>
                    <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      JPG, PNG, or WebP · Runs locally in your browser
                    </span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              disabled={!imagePreviewUrl || isLoading}
              onClick={handleIdentify}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#143326] active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:bg-emerald-700 dark:hover:bg-emerald-600"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Identifying...
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  Identify Species ({candidates.length} Candidates)
                </>
              )}
            </button>

            {statusMessage && (
              <p className="font-mono-code rounded-xl bg-emerald-50 px-3 py-2 text-xs text-[#1B4332] dark:bg-emerald-950/40 dark:text-emerald-300">
                {statusMessage}
              </p>
            )}

            {errorMessage && (
              <p className="rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300">
                {errorMessage}
              </p>
            )}
          </div>

          {/* Right column: Top-5 Results */}
          <div className="rounded-2xl border border-[#1B4332]/20 bg-white p-6 shadow-xs lg:col-span-7 dark:border-emerald-800/50 dark:bg-[#111E18]">
            <h3 className="font-serif-display text-2xl font-bold text-[#0F172A] dark:text-slate-50">
              Top-5 Taxonomic Matches
            </h3>

            {results.length === 0 ? (
              <div className="mt-6 flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-[#F8F7F4]/70 p-8 text-center dark:border-emerald-900/50 dark:bg-[#0B1410]/60">
                <Sparkles className="h-8 w-8 text-[#1B4332]/60 dark:text-emerald-400/60" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  No identification run yet
                </p>
                <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Upload a photo on the left and click <strong>Identify Species</strong> to see the Top-5
                  predictions with IUCN status badges, Arabic/Kurdish names, and full field-guide profiles.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {results.map((res, idx) => {
                  const sp = res.species;
                  const meta = IUCN_META[sp.iucnStatus] ?? IUCN_META.NE;
                  const pct = Math.max(0, Math.min(100, res.score * 100));

                  return (
                    <button
                      key={sp.occurrenceID}
                      type="button"
                      onClick={() => setActiveSpecies(sp)}
                      className="w-full rounded-2xl border border-slate-200 bg-[#F8F7F4] p-4 text-left transition hover:border-[#1B4332]/50 hover:bg-white hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:border-emerald-900/50 dark:bg-[#0B1410] dark:hover:border-emerald-600"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-code inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1B4332] text-xs font-bold text-white dark:bg-emerald-700">
                            {idx + 1}
                          </span>
                          <span className="font-serif-display text-xl font-bold text-[#0F172A] dark:text-slate-50">
                            {sp.vernacularNameEn}
                          </span>
                          <span className="text-sm italic text-[#1B4332] dark:text-emerald-400">
                            {sp.scientificName}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${meta.bgClass}`}>
                            {sp.iucnStatus}
                          </span>
                          <span className="font-mono-code text-xs font-bold text-[#1B4332] dark:text-emerald-300">
                            {pct.toFixed(1)}%
                          </span>
                        </div>
                      </div>

                      <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-emerald-950">
                        <div
                          className="h-full rounded-full bg-[#1B4332] transition-all dark:bg-emerald-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                        <span dir="auto">{sp.localNamesArKu}</span>
                        <span className="font-semibold text-[#1B4332] dark:text-emerald-400">
                          Open Field Guide Card →
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <SpeciesModal species={activeSpecies} onClose={() => setActiveSpecies(null)} />
    </section>
  );
}
