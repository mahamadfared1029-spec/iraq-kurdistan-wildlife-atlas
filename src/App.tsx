import { useEffect, useMemo, useState } from 'react';
import rawAtlasData from '../iraq_kurdistan_wildlife_atlas_v6.json';
import type { AtlasDataset } from './types/atlas';
import { Navbar } from './components/Navbar';
import { HeroBenchmarks } from './components/HeroBenchmarks';
import { KbaMapSection } from './components/KbaMapSection';
import { SpeciesExplorer } from './components/SpeciesExplorer';
import { GovernorateExplorer } from './components/GovernorateExplorer';
import { FooterCitation } from './components/FooterCitation';

const dataset = rawAtlasData as AtlasDataset;

export function App() {
  const [darkMode, setDarkMode] = useState(false);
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

  return (
    <div id="top" className="min-h-screen bg-[#F8F7F4] text-[#0F172A] dark:bg-[#0B1410] dark:text-slate-100">
      <Navbar darkMode={darkMode} onToggleDarkMode={() => setDarkMode((prev) => !prev)} />

      <main>
        <HeroBenchmarks dataset={dataset} />

        <KbaMapSection
          kbas={dataset.protectedAreasAndKBAs}
          darkMode={darkMode}
          onFilterByGovernorate={(gov) => setExternalRegionFilter(gov)}
        />

        <SpeciesExplorer
          species={dataset.species}
          governorates={dataset.governorates}
          ecoregions={ecoregions}
          externalRegionFilter={externalRegionFilter}
        />

        <GovernorateExplorer
          governorates={dataset.governorates}
          species={dataset.species}
          onSelectGovernorateForSpecies={(gov) => setExternalRegionFilter(gov)}
        />
      </main>

      <FooterCitation />
    </div>
  );
}

export default App;
