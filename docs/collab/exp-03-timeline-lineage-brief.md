# EXP-03 — Brief: Timeline Density, Branching Lineages & Model Dossier Lead

Date: 2026-12-13  
Author: Controller (approved by owner)  
Target branch: `exp/exp-03-timeline-lineage` (branch from `main` after `v0.6.0`)  
Goal: Research edge cases and deliver a clean, test-covered implementation for the final structural UX blockers before expanding Edda with Batch 2 (~30 historical models).

## Context

**EXP-01** (`v0.5.0`, Generation Diff) and **EXP-02** (`v0.6.0`, four-view home, compact Catalog, Changes index, explicit URL intent) are integrated and live on `edda.blinkneuron.eu`.

Before importing ~30 additional Batch 2 models, three structural problems identified in EXP-00 and EXP-01 remain:
1. **Timeline crowding (`src/ui/timeline.ts`):** 35 intersecting label pairs at 1440 px (34 at 390 px), 19 wrapping focus chips above the chart, full SVG teardown losing keyboard focus and horizontal scroll on node click, and heavy H2 2026 clustering (`2026-09` has 10 models; OpenAI and Anthropic have 14 each).
2. **False linear edges in branching lineages (`src/core/evolution.ts`, `src/ui/cardVisuals.ts`):** Five parent models branch into parallel tiers (`llama-3-1-405b-instruct`, `gemini-2-5-pro`, `gpt-5-6-sol`, `gemini-4-carbon`, `qwen3-235b-a22b`). On 12 model pages, `renderLineageStrip()` displays at least one adjacent pair without a real parent-child link, making sibling tiers look like sequential upgrades.
3. **Repetitive model-page top fold (`src/modelPage.ts`):** Every `/models/<id>/` page opens with `ContextScaleSvg` and `ModalityFlowSvg` above the lineage and evidence, even though most 2025–2026 cards share nearly identical context and modality shapes, while `deltaFromPredecessor`, `limitations`, and primary source links sit far down the page.

## Required Scope (Implement Completely & Cleanly)

Deliver these three pieces on `exp/exp-03-timeline-lineage`:

### 1. Legible Timeline at 65–100+ Models (`src/ui/timeline.ts`, `src/styles/main.css`)
- **Replace the 19 wrapping focus chips** with a clean **Family `<select>`** (matching Catalog/Diff control styling).
- **Eliminate label collisions** while keeping a truthful linear time axis:
  - Aggregate dense lab-months (or dense clusters) into interactive count badges/nodes (or clean non-overlapping anchors + active release label), where selecting a cluster opens a keyboard-accessible release picker or populates the inspector cleanly.
  - Keep both Swimlanes and Unified axis working cleanly (or justify any simplification clearly if Unified axis needs an upgraded layout).
- **Preserve focus and horizontal scroll position** when selecting a model node or cluster (do not destroy and rebuild the entire SVG container on every click).
- **Target invariant:** Zero intersecting `.tl-node-label` bounding boxes across all 65 models at `1440 px`, `390 px`, and `360 px` in default Swimlanes mode (measure and verify in Chromium).

### 2. True Branching Lineage on Model Pages (`src/core/evolution.ts`, `src/ui/cardVisuals.ts`, `src/styles/main.css`)
- Draw **only real `predecessorId` edges** — zero false sibling-to-sibling edges across all 65 model pages.
- On each `/models/<id>/` page, clearly present:
  - The real **ancestor path** (direct parent chain leading to this model, with accurate elapsed spans from each actual parent).
  - **Siblings** (other models sharing the same `predecessorId`, when present, clearly labelled as parallel branch/tier rather than predecessor/successor).
  - **Direct children / successors** branching out from this model (for example `Gemini 4 Carbon` branching to both `Gemini 4 Hydrogen` and `Gemini 4 Neon`, or `GPT-5.6 Sol` branching to `GPT-6 Astra` and `GPT-6 Sol`), with each elapsed span computed from its actual parent.
- Keep keyboard navigation and mobile readability clean at `360`, `390`, and `1440 px`.
- Add unit tests verifying zero false adjacent edges across all 65 models.

### 3. Evidence-First Model Dossier Layout (`src/modelPage.ts`, `src/styles/main.css`)
- Move the highest-signal official evidence near the top of `/models/<id>/` right after the hero/lifecycle callout:
  - **What changed from predecessor** (`deltaFromPredecessor`, when `predecessorId` exists) beside **Key vendor-stated limitations** (`safety.limitations`) and quick primary source proof/jump link.
- Keep `renderContextScaleSvg` and `renderModalityFlowSvg` beside the **Technical dossier (`Architecture, parameters & training`)** section where they add direct spec context instead of pushing evidence down.
- Leave `#model-showcase-slot` hidden/empty until a specific interaction earns it.
- Keep all existing anchor IDs (`#availability-heading`, `#specs-heading`, `#cap-heading`, `#safety-heading`, `#bench-heading`, `#sources-heading`) working so links from Generation Diff (`#sources-heading`) and elsewhere never break.

## Optional Delegation (Dual-Agent §4)

For heavy mechanical checks, test writing, or multi-file refactors during EXP-03, you may delegate sub-tasks to **Claude Opus 5.5 (`medium`)** via Paseo (`paseo run --no-wait --provider claude --model claude-opus-5-5 --thinking medium --mode auto "<brief>"`), verify the result, and archive the worker.

## Guardrails & Verification Checklist

1. Respect all 5 guardrails in `docs/collab/BOARD.md` (zero `unsafe-inline` CSP, zero `innerHTML`, zero `element.style.*`, vanilla TS, relative paths at `/` and `/dev/edda/`, BlinkNeuron sibling bar & semantic colors).
2. Add or update unit tests in `tests/` covering:
   - True lineage tree/branch helpers (zero false parent-child pairs across all 65 models; sibling branches like Hydrogen/Neon and Astra/Sol).
   - Timeline aggregation / cluster helper logic.
3. Run all five required repo checks (`npm test`, `npm run validate:data`, `npm run build`, `npm run check:links`, `npm run render:nginx`) plus `scripts/check-screens.mjs` in local Chromium (360, 390, 1440 px, light and dark themes).
4. Measure and report `.tl-node-label` intersection count on the new Timeline (target: 0) and inspect at least two branching model pages (`gemini-4-carbon`, `gpt-5-6-sol` or `gpt-6-3-astra`).
5. Save key screenshots (`docs/collab/exp-03-*.png`), write your report and Controller review checklist in `docs/collab/exp-03-timeline-lineage.md`, update `docs/collab/BOARD.md`, and append a `PROPOSAL EXP-03` entry to `docs/collab/LOG.md`.
