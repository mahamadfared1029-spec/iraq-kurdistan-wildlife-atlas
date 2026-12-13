import { BookMarked, Compass, LayoutGrid, Map, MapPin, Moon, Search, Sparkles, Sun } from 'lucide-react';

export type AtlasTab = 'overview' | 'map' | 'species' | 'governorates' | 'research';

interface NavbarProps {
  activeTab: AtlasTab;
  onSelectTab: (tab: AtlasTab) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

const TABS: { id: AtlasTab; label: string; mobileLabel: string; icon: typeof LayoutGrid }[] = [
  { id: 'overview', label: 'Overview', mobileLabel: 'Overview', icon: LayoutGrid },
  { id: 'map', label: 'KBA Map', mobileLabel: 'Map', icon: MapPin },
  { id: 'species', label: 'Species (512)', mobileLabel: 'Species', icon: Search },
  { id: 'governorates', label: 'Governorates', mobileLabel: 'Regions', icon: Map },
  { id: 'research', label: 'Research', mobileLabel: 'Research', icon: BookMarked },
];

export function Navbar({ activeTab, onSelectTab, darkMode, onToggleDarkMode }: NavbarProps) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#1B4332]/15 bg-[#F8F7F4]/90 backdrop-blur-md dark:border-emerald-900/40 dark:bg-[#0B1410]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onSelectTab('overview')}
            className="flex items-center gap-3 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B4332] text-[#F8F7F4] shadow-sm dark:bg-emerald-700">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <span className="font-serif-display block text-base font-bold tracking-tight text-[#0F172A] dark:text-slate-100 sm:text-lg">
                Iraq &amp; Kurdistan Wildlife Atlas
              </span>
              <span className="font-mono-code block text-[10px] font-medium tracking-wider text-[#1B4332] uppercase dark:text-emerald-400">
                Edition v6.0 · Field Guide
              </span>
            </div>
          </button>

          <nav aria-label="Primary sections" className="hidden items-center gap-1 rounded-xl border border-[#1B4332]/15 bg-white/70 p-1 md:flex dark:border-emerald-800/40 dark:bg-[#111E18]/80">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                    isActive
                      ? 'bg-[#1B4332] text-white shadow-xs dark:bg-emerald-700'
                      : 'text-slate-700 hover:bg-[#1B4332]/10 hover:text-[#1B4332] dark:text-slate-300 dark:hover:bg-emerald-800/30 dark:hover:text-emerald-300'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-amber-600/30 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-900 xl:inline-flex dark:border-amber-500/30 dark:bg-amber-950/40 dark:text-amber-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              BioCLIP AI Soon
            </span>
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light parchment mode' : 'Switch to dark museum mode'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/80 bg-white/80 text-slate-700 shadow-xs transition hover:border-[#1B4332]/40 hover:bg-[#1B4332]/5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:border-emerald-800/60 dark:bg-[#13221B] dark:text-slate-200 dark:hover:bg-emerald-900/40"
            >
              {darkMode ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fixed Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile sections"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#1B4332]/20 bg-[#F8F7F4]/95 px-2 py-1.5 backdrop-blur-md md:hidden dark:border-emerald-900/60 dark:bg-[#0B1410]/95"
      >
        <div className="grid grid-cols-5 gap-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold transition ${
                  isActive
                    ? 'bg-[#1B4332] text-white dark:bg-emerald-700'
                    : 'text-slate-600 hover:bg-[#1B4332]/10 dark:text-slate-400'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.mobileLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
