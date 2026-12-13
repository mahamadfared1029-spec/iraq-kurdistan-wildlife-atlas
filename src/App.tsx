import { useEffect, useMemo, useState } from 'react';
import rawAtlasData from '../iraq_kurdistan_wildlife_atlas_v6.json';
import type { AtlasDataset } from './types/atlas';
import { Navbar, type AtlasTab } from './components/Navbar';
import { HeroBenchmarks } from './components/HeroBenchmarks';
import { KbaMapSection } from './components/KbaMapSection';
import { SpeciesExplorer } from './components/SpeciesExplorer';
import { GovernorateExplorer } from './components/GovernorateExplorer';
import { WildlifeAiIdentifier } from './components/WildlifeAiIdentifier';
import { FooterCitation } from './components/FooterCitation';

const dataset = rawAtlasData as AtlasDataset;

export function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<AtlasTab>('overview');
  const [externalRegionFilter, setExternalRegionFilter] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const ecoregions = useMemo(
    () => Object.keys(dataset.summary.ecoregionOccurrenceCounts),
    []
  );

  const handleSelectTab = (tab: AtlasTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToSpeciesByRegion = (gov: string) => {
    setExternalRegionFilter(gov);
    setActiveTab('species');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8F7F4] text-[#0F172A] dark:bg-[#0B1410] dark:text-slate-100">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
      />

      <main className="pb-20 lg:pb-8">
        {activeTab === 'overview' && (
          <HeroBenchmarks dataset={dataset} onSelectTab={handleSelectTab} />
        )}

        {activeTab === 'map' && (
          <KbaMapSection
            kbas={dataset.protectedAreasAndKBAs}
            isActive={activeTab === 'map'}
            onFilterByGovernorate={handleJumpToSpeciesByRegion}
          />
        )}

        {activeTab === 'species' && (
          <SpeciesExplorer
            species={dataset.species}
            governorates={dataset.governorates}
            ecoregions={ecoregions}
            externalRegionFilter={externalRegionFilter}
          />
        )}

        {activeTab === 'governorates' && (
          <GovernorateExplorer
            governorates={dataset.governorates}
            species={dataset.species}
            onSelectGovernorateForSpecies={handleJumpToSpeciesByRegion}
          />
        )}

        {activeTab === 'ai' && (
          <WildlifeAiIdentifier species={dataset.species} />
        )}

        {activeTab === 'research' && (
          <FooterCitation onSelectTab={handleSelectTab} />
        )}
      </main>
    </div>
  );
}

export default App;
