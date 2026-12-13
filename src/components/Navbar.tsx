import { Compass, Moon, Sun, Sparkles } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

const NAV_LINKS = [
  { href: '#benchmarks', label: 'Benchmarks' },
  { href: '#kba-map', label: 'KBA Map' },
  { href: '#species-explorer', label: '512 Species' },
  { href: '#governorates', label: 'Governorates' },
  { href: '#citations', label: 'Citations' },
];

export function Navbar({ darkMode, onToggleDarkMode }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#1B4332]/15 bg-[#F8F7F4]/85 backdrop-blur-md dark:border-emerald-900/40 dark:bg-[#0B1410]/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B4332] text-[#F8F7F4] shadow-sm dark:bg-emerald-700">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <span className="font-serif-display block text-lg font-bold tracking-tight text-[#0F172A] dark:text-slate-100 sm:text-xl">
              Iraq &amp; Kurdistan Wildlife Atlas
            </span>
            <span className="font-mono-code block text-[11px] font-medium tracking-wider text-[#1B4332] uppercase dark:text-emerald-400">
              Edition v6.0 · Scientific Field Guide
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-[#1B4332]/10 hover:text-[#1B4332] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:text-slate-300 dark:hover:bg-emerald-800/30 dark:hover:text-emerald-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border border-amber-600/30 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/40 dark:text-amber-300 lg:inline-flex">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Coming Soon: BioCLIP AI
          </span>
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Switch to light parchment mode' : 'Switch to dark museum mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300/80 bg-white/80 text-slate-700 shadow-xs transition hover:border-[#1B4332]/40 hover:bg-[#1B4332]/5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:border-emerald-800/60 dark:bg-[#13221B] dark:text-slate-200 dark:hover:bg-emerald-900/40"
          >
            {darkMode ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
