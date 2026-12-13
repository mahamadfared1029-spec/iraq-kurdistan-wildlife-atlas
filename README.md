# Iraq & Kurdistan Wildlife & Biodiversity Atlas (v6.0)

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25122390-1B4332?style=flat-square)](https://doi.org/10.5281/zenodo.25122390)
[![ORCID](https://img.shields.io/badge/ORCID-0009--0003--3003--5650-A6CE39?style=flat-square)](https://orcid.org/0009-0003-3003-5650)
[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg?style=flat-square)](https://creativecommons.org/licenses/by/4.0/)
[![Species](https://img.shields.io/badge/Species-512%20Unique%20Taxa-1B4332?style=flat-square)](#key-benchmarks)
[![Python Notebook](https://img.shields.io/badge/Python-Analytics%20Notebook-3776AB?style=flat-square)](./notebooks/Iraq_Kurdistan_Biodiversity_Analytics_v6.ipynb)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mahamadfared1029-spec/iraq-kurdistan-wildlife-atlas/blob/main/notebooks/Run_BioCLIP_Colab.ipynb)

A standalone, publication-grade web atlas and interactive field guide for **Iraq & Kurdistan's wildlife, flora, and ecosystems**, powered strictly by the verified [`iraq_kurdistan_wildlife_atlas_v6.json`](./iraq_kurdistan_wildlife_atlas_v6.json) dataset.

---

## Key Benchmarks

- **512 Deduplicated Species** across **10 Taxonomic Chapters**
- **100% Terrestrial Non-Avian Vertebrates (181 / 181)**:
  - **74 / 74** Mammals (100% national checklist)
  - **97 / 97** Reptiles (100% national checklist)
  - **10 / 10** Amphibians (100% national checklist)
- **35 IUCN Threatened Taxa**: Critically Endangered (`2`), Endangered (`10`), Vulnerable (`23`)
- **18 Iraqi Governorates** & **4 Biogeographical Ecoregions**
- **14 Protected Areas & Key Biodiversity Areas (KBAs)** mapped with verified coordinates (`29.97°N–37.01°N, 43.14°E–48.46°E`)

---

## Architecture & Tech Stack

- **Frontend:** Vite + React + TypeScript + Tailwind CSS
- **Cartography:** Leaflet.js (`leaflet`) with Esri Topo, Esri Satellite & OpenStreetMap layers
- **Zero-Server AI Identifier:** In-browser CLIP (`@huggingface/transformers`, `Xenova/clip-vit-base-patch32`) + Full **BioCLIP (`hf-hub:imageomics/bioclip`)** via [`notebooks/Run_BioCLIP_Colab.ipynb`](./notebooks/Run_BioCLIP_Colab.ipynb)
- **Icons:** Lucide React (`lucide-react`)
- **Reproducible Analytics:** [`notebooks/Iraq_Kurdistan_Biodiversity_Analytics_v6.ipynb`](./notebooks/Iraq_Kurdistan_Biodiversity_Analytics_v6.ipynb)

---

## Local Development

```bash
npm install
npm run dev
```

To build for production / GitHub Pages:

```bash
npm run build
```

---

## Citation (APA 7th Edition)

> Yahya, M. F. (2026). *Iraq & Kurdistan Wildlife & Biodiversity Atlas (v6.0 — 100% Terrestrial Vertebrates Edition)* [Data set & Interactive Monograph]. Zenodo. https://doi.org/10.5281/zenodo.25122390

---

## Author & Archival Links

- **Author:** Mustafa Farid Yahya — Department of Biology, College of Education, Salahaddin University-Erbil, Kurdistan Region, Iraq
- **ORCID:** [https://orcid.org/0009-0003-3003-5650](https://orcid.org/0009-0003-3003-5650)
- **Zenodo v6.0 Monograph & Dataset:** [https://doi.org/10.5281/zenodo.25122390](https://doi.org/10.5281/zenodo.25122390)
- **Zenodo Citizen-Science Report:** [https://doi.org/10.5281/zenodo.25117005](https://doi.org/10.5281/zenodo.25117005)
- **GitHub:** [https://github.com/mahamadfared1029-spec](https://github.com/mahamadfared1029-spec)
