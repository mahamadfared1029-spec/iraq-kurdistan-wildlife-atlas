import html
import json
import os
import urllib.request
from typing import Dict, List, Tuple

import gradio as gr
import open_clip
import torch
from PIL import Image

DATASET_URL = (
    "https://raw.githubusercontent.com/mahamadfared1029-spec/"
    "iraq-kurdistan-wildlife-atlas/main/iraq_kurdistan_wildlife_atlas_v6.json"
)
LOCAL_FALLBACK = "iraq_kurdistan_wildlife_atlas_v6.json"

IUCN_COLORS: Dict[str, Tuple[str, str]] = {
    "CR": ("#B91C1C", "Critically Endangered"),
    "EN": ("#C2410C", "Endangered"),
    "VU": ("#D97706", "Vulnerable"),
    "NT": ("#0F766E", "Near Threatened"),
    "LC": ("#1B4332", "Least Concern"),
    "DD": ("#475569", "Data Deficient"),
    "NE": ("#78716C", "Not Evaluated"),
}


def load_species_dataset() -> List[dict]:
    """Load the 512-species v6.0 dataset from GitHub raw URL with local fallback."""
    if os.path.exists(LOCAL_FALLBACK):
        with open(LOCAL_FALLBACK, "r", encoding="utf-8") as f:
            return json.load(f)["species"]

    req = urllib.request.Request(
        DATASET_URL, headers={"User-Agent": "Iraq-Kurdistan-BioCLIP-Space/1.0"}
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = json.loads(resp.read().decode("utf-8"))
        return data["species"]


SPECIES: List[dict] = load_species_dataset()
CHAPTERS: List[str] = ["All 512 Species"] + sorted(
    {s["chapter"] for s in SPECIES}
)

DEVICE = "cuda" if torch.cuda.is_available() else "cpu"
MODEL, _, PREPROCESS = open_clip.create_model_and_transforms(
    "hf-hub:imageomics/bioclip", device=DEVICE
)
MODEL.eval()
TOKENIZER = open_clip.get_tokenizer("hf-hub:imageomics/bioclip")


def precompute_text_embeddings(species_list: List[dict], batch_size: int = 64) -> torch.Tensor:
    """Precompute normalized BioCLIP text embeddings for all species in batches of 64."""
    prompts = [
        f"a photo of {s['scientificName']}, {s['vernacularNameEn']}, family {s['family']}"
        for s in species_list
    ]
    chunks: List[torch.Tensor] = []
    with torch.no_grad():
        for i in range(0, len(prompts), batch_size):
            tokens = TOKENIZER(prompts[i : i + batch_size]).to(DEVICE)
            feats = MODEL.encode_text(tokens)
            feats = feats / feats.norm(dim=-1, keepdim=True)
            chunks.append(feats.cpu())
    return torch.cat(chunks, dim=0)


TEXT_FEATURES = precompute_text_embeddings(SPECIES, batch_size=64)


def render_species_card(species: dict, confidence: float) -> str:
    """Render a styled HTML field-guide card for the top predicted species."""
    iucn_code = species.get("iucnStatus", "NE")
    badge_bg, badge_label = IUCN_COLORS.get(iucn_code, ("#78716C", "Not Evaluated"))

    sci = html.escape(species.get("scientificName", ""))
    eng = html.escape(species.get("vernacularNameEn", ""))
    local = html.escape(species.get("localNamesArKu", ""))
    family = html.escape(species.get("family", ""))
    occ_id = html.escape(species.get("occurrenceID", ""))
    chapter = html.escape(species.get("chapter", ""))
    dist = html.escape(species.get("distributionIraq", ""))
    eco = html.escape(species.get("ecologyAndSignificance", ""))
    cons = html.escape(species.get("conservationAndManagement", ""))

    return f"""
    <div style="font-family: system-ui, -apple-system, sans-serif; border: 1px solid rgba(27,67,50,0.22); border-radius: 16px; padding: 20px; background: #F8F7F4; color: #0F172A;">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px;">
        <span style="font-family: monospace; font-size: 12px; background: #E2E8F0; color: #1E293B; padding: 3px 8px; border-radius: 6px;">{occ_id} · {family}</span>
        <span style="font-size: 12px; font-weight: 700; background: {badge_bg}; color: #FFFFFF; padding: 4px 10px; border-radius: 999px;">IUCN {iucn_code} · {badge_label}</span>
      </div>
      <h2 style="margin: 0; font-size: 24px; color: #0F172A;">{eng}</h2>
      <p style="margin: 4px 0 8px 0; font-size: 16px; font-style: italic; color: #1B4332; font-weight: 600;">{sci} <span style="font-style:normal; font-size:13px; color:#475569;">({confidence*100:.1f}% match)</span></p>
      <p dir="auto" style="margin: 0 0 12px 0; font-size: 13px; color: #334155; background: #FFFFFF; padding: 8px 12px; border-radius: 10px; border: 1px solid #E2E8F0;">{local}</p>
      <div style="font-size: 13px; line-height: 1.55; color: #1E293B;">
        <p style="margin: 6px 0;"><strong>Chapter:</strong> {chapter}</p>
        <p style="margin: 6px 0;"><strong>Distribution in Iraq &amp; Kurdistan:</strong> {dist}</p>
        <p style="margin: 6px 0;"><strong>Ecology &amp; Significance:</strong> {eco}</p>
        <p style="margin: 6px 0; background: #ECFDF5; border: 1px solid #A7F3D0; padding: 10px 12px; border-radius: 10px;"><strong>Conservation &amp; Management:</strong> {cons}</p>
      </div>
      <div style="margin-top: 14px; padding-top: 12px; border-top: 1px solid #CBD5E1; font-size: 12px; display: flex; flex-wrap: wrap; gap: 12px;">
        <a href="https://mahamadfared1029-spec.github.io/iraq-kurdistan-wildlife-atlas/" target="_blank" style="color:#1B4332; font-weight:600; text-decoration:none;">Interactive Wildlife Atlas (v6.0) ↗</a>
        <a href="https://doi.org/10.5281/zenodo.25122390" target="_blank" style="color:#1B4332; font-weight:600; text-decoration:none;">Zenodo DOI ↗</a>
        <a href="https://orcid.org/0009-0003-3003-5650" target="_blank" style="color:#1B4332; font-weight:600; text-decoration:none;">ORCID: Mustafa Farid Yahya ↗</a>
      </div>
    </div>
    """


def identify_species(image: Image.Image, chapter_filter: str):
    """Run zero-shot BioCLIP classification against the filtered species embeddings."""
    if image is None:
        return {}, "<p style='color:#64748B;'>Upload a wildlife, plant, or insect photograph to run BioCLIP identification.</p>"

    if chapter_filter == "All 512 Species":
        candidate_indices = list(range(len(SPECIES)))
    else:
        candidate_indices = [
            idx for idx, s in enumerate(SPECIES) if s["chapter"] == chapter_filter
        ]

    if not candidate_indices:
        return {}, "<p>No species found for the selected taxonomic chapter.</p>"

    image_tensor = PREPROCESS(image.convert("RGB")).unsqueeze(0).to(DEVICE)
    with torch.no_grad():
        img_feat = MODEL.encode_image(image_tensor)
        img_feat = img_feat / img_feat.norm(dim=-1, keepdim=True)
        img_feat_cpu = img_feat.cpu()

    subset_text = TEXT_FEATURES[candidate_indices]
    logits = (100.0 * img_feat_cpu @ subset_text.T).squeeze(0)
    probs = logits.softmax(dim=-1)

    top_k = min(5, len(candidate_indices))
    top_probs, top_rel_indices = torch.topk(probs, k=top_k)

    predictions: Dict[str, float] = {}
    top_species = SPECIES[candidate_indices[int(top_rel_indices[0])]]
    top_conf = float(top_probs[0])

    for p, rel_idx in zip(top_probs.tolist(), top_rel_indices.tolist()):
        sp = SPECIES[candidate_indices[rel_idx]]
        label = f"{sp['vernacularNameEn']} ({sp['scientificName']})"
        predictions[label] = float(p)

    card_html = render_species_card(top_species, top_conf)
    return predictions, card_html


with gr.Blocks(title="Iraq & Kurdistan Wildlife AI Identifier (BioCLIP)") as demo:
    gr.Markdown(
        """
        # 🦅 Iraq & Kurdistan Wildlife AI Identifier (BioCLIP)
        Zero-shot taxonomic identification powered by **Imageomics BioCLIP** (`hf-hub:imageomics/bioclip`)
        against all **512 deduplicated species** in the **Iraq & Kurdistan Wildlife & Biodiversity Atlas (v6.0)**.

        *Created by **Mustafa Farid Yahya** · [Interactive Atlas](https://mahamadfared1029-spec.github.io/iraq-kurdistan-wildlife-atlas/) · [Zenodo DOI](https://doi.org/10.5281/zenodo.25122390) · [ORCID](https://orcid.org/0009-0003-3003-5650)*
        """
    )

    with gr.Row():
        with gr.Column(scale=5):
            image_input = gr.Image(type="pil", label="Upload Wildlife / Flora Photograph")
            chapter_dropdown = gr.Dropdown(
                choices=CHAPTERS,
                value="All 512 Species",
                label="Taxonomic Chapter Filter",
            )
            submit_btn = gr.Button("Identify Species with BioCLIP", variant="primary")

        with gr.Column(scale=7):
            top5_output = gr.Label(num_top_classes=5, label="Top-5 BioCLIP Predictions")
            card_output = gr.HTML(label="Field Guide Species Profile")

    submit_btn.click(
        fn=identify_species,
        inputs=[image_input, chapter_dropdown],
        outputs=[top5_output, card_output],
    )
    image_input.change(
        fn=identify_species,
        inputs=[image_input, chapter_dropdown],
        outputs=[top5_output, card_output],
    )


if __name__ == "__main__":
    demo.launch()
