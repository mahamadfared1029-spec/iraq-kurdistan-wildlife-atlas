export type IucnStatus = 'CR' | 'EN' | 'VU' | 'NT' | 'LC' | 'DD' | 'NE';

export interface SpeciesRecord {
  occurrenceID: string;
  vernacularNameEn: string;
  localNamesArKu: string;
  scientificName: string;
  family: string;
  iucnStatus: IucnStatus;
  atlasLayer: string;
  chapter: string;
  distributionIraq: string;
  ecologyAndSignificance: string;
  conservationAndManagement: string;
}

export interface GovernorateRecord {
  governorate: string;
  ecoregion: string;
  dominantInsects: string;
  keyWildlifeAndFlora: string;
}

export interface ProtectedAreaRecord {
  siteName: string;
  governorate: string;
  coordinatesAndElevation: string;
  designation: string;
  flagshipTaxa: string;
  primaryThreats: string;
}

export interface ParsedKbaSite extends ProtectedAreaRecord {
  id: string;
  lat: number;
  lng: number;
  secondaryLatLng?: [number, number];
  elevationOrTag: string;
  coordsLabel: string;
}

export interface AtlasDataset {
  datasetTitle: string;
  version: string;
  publishedDate: string;
  license: string;
  nationalCoverageBenchmarks: {
    amphibians: string;
    mammals: string;
    reptiles: string;
    terrestrialNonAvianVertebrates: string;
  };
  summary: {
    totalUniqueSpecies: number;
    governoratesCovered: number;
    protectedAreasAndKBAs: number;
    ecoregionsCovered: number;
    taxonomicChapters: number;
    realPhotographsIncluded: number;
    iucnBreakdown: Record<IucnStatus, number>;
    layerBreakdown: Record<string, number>;
    ecoregionOccurrenceCounts: Record<string, number>;
  };
  governorates: GovernorateRecord[];
  protectedAreasAndKBAs: ProtectedAreaRecord[];
  species: SpeciesRecord[];
}
