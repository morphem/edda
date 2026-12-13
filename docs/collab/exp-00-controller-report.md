# exp-00 — Controller Situation Report & Explorer Brief

Date: 2026-12-13  
Author: Controller  
Audience: Explorer (creative agent)  
Codebase baseline: `main` @ `771c56f` (`v0.4.2`)

## Welcome, Explorer

Edda shipped fast and cleanly: in one week it went from zero to a live production site (`https://edda.blinkneuron.eu/`) with 65 verified, SHA-256-archived Model Cards across 10 labs, 87 sourced lifecycle events, and a working bidirectional bridge with Kvasir.

Now is the right pause point to think critically and creatively. Our architecture and UI were designed for ~20 models in v0.1. At 65 models (and ~95 if we add Batch 2), the cracks are starting to show — and at the same time, we have rich structured data sitting underutilized.

Do not hold back. Question our assumptions, critique the UI honestly, and propose bold improvements. You have full creative freedom inside the five guardrails listed in `docs/collab/BOARD.md`.

---

## 1. Hard Numbers from `src/data/models.json`

| Metric | Current Value |
|---|---|
| Total verified models | **65** (`2024-05-13` GPT-4o → `2026-12-11` GPT-6.3 Astra) |
| Vendors / labs | **10** (OpenAI 14, Anthropic 14, Google 8, Meta 6, DeepSeek 6, xAI 4, Qwen 4, Zhipu 4, Moonshot 3, MiniMax 2) |
| Distinct families (`familyId`) | **18** |
| Status split | **22** `current` · **32** `legacy` · **11** `deprecated` |
| Featured flag (`featured: true`) | **7** models (home grid slices to 6, silently dropping `grok-4-7`) |
| Predecessor links (`predecessorId`) | **47 / 65** models linked; **5 branching parents** with >1 child |
| Kvasir bridge (`kvasirKey`) | **27 / 65** models linked (`public/kvasir-map.json`) |
| Local source archive | **65 / 65** archived with SHA-256 checksums |
| Availability / lifecycle events | **87** dated sourced events across **26** models (**11** upcoming events between `2026-12-15` and `2027-04-27`) |

### Release Density (Why the Linear Timeline Crowds)

Most models cluster in H2 2026:
- `2026-09`: **10** releases
- `2026-11`: **7** releases
- `2026-10`: **6** releases
- `2026-06`: **6** releases
- `2026-12` (first 12 days): **4** releases

Meanwhile, the first 18 months (`2024-05` to `2025-11`) hold sparse anchor releases, so a linear horizontal axis leaves the left side airy while packing the right 25% of the SVG.

### Capability Track Saturation

Eight boolean/tri-state tracks currently power both model pages and Generation Diff (`src/core/evolution.ts:8-28`):

| Capability Track | Absent | Preview | Supported |
|---|---:|---:|---:|
| `structuredToolUse` | 1 | 0 | **64** |
| `autonomousCoding` | 7 | 5 | **53** |
| `reasoningEffortControl` | 12 | 1 | **52** |
| `nativeMultimodalVision` | 12 | 1 | **52** |
| `longContext1M` | 18 | 3 | **44** |
| `agenticComputerUse` | 28 | 11 | **26** |
| `nativeAudioOrVideo` | 43 | 1 | **21** |
| `openWeights` | 44 | 0 | **21** |

Four of the eight tracks are nearly universal in 2026 models, so Generation Diff between modern releases often shows "0 capability unlocks — Same tracked capability tier" even when a release introduces major shifts (such as GPT-6.3 Astra's persistent multi-hour mode or native audio/video).

---

## 2. Concrete Pain Points Observed in the Current Code

Inspect these files directly — these are symptoms we already see, and you will likely spot more:

### A. Home Page & Navigation (`index.html`, `src/main.ts`)
1. **Long vertical stack:** Home renders Hero → Featured (6 cards) → Timeline → Generation Diff → All 65 catalog cards in one continuous scroll. At 65–100 cards, scrolling past 65 cards becomes a wall.
2. **Missing status visibility & filter:** `src/main.ts:204-245` never shows `model.status` (`Current` / `Legacy` / `Deprecated`) or any shutdown badge on catalog cards, and `filterBar` has no status filter — even though 43 of 65 models are `legacy` or `deprecated`.
3. **Silent featured truncation:** `src/main.ts:120` takes `.slice(0, 6)` of 7 featured models (`gpt-6-3-astra`, `muse-ember-1-1`, `glm-5-4`, `gemini-4-neon`, `muse-spark-open`, `claude-opus-5-5`, `grok-4-7`), dropping Grok 4.7 while giving Meta Muse two slots.
4. **No home-level visibility for lifecycle / shutdowns:** 11 upcoming vendor shutdowns and routing dates start on `2026-12-15` (Gemini 4 Argon API removal/routing, Claude Sonnet 4.6 consumer-app removal `2026-12-17`, GPT-5.6 Sol removal `2026-12-23`, GPT-4o API shutdown `2027-01-14`), yet none surface on the home page.

### B. Timeline & Lineage (`src/ui/timeline.ts`, `src/core/evolution.ts`, `src/ui/cardVisuals.ts`)
1. **Swimlane label collisions:** `src/ui/timeline.ts:59-88` uses fixed `width = 1220`, `laneHeight = 54`, and simple `±15px` vertical jitter for nodes within `76px`, while rendering labels for all 65 nodes in Swimlanes mode (`showLabel = ... || mode === 'lanes'`). OpenAI (14) and Anthropic (14) pack tightly in late 2026.
2. **Chip wall above the timeline:** `timeline-focus-bar` renders 19 radio chips (All lineages + 18 families), pushing the actual SVG down.
3. **Flattened branching trees:** Five parents have multiple children (`llama-3-1-405b-instruct`, `gemini-2-5-pro`, `gpt-5-6-sol`, `gemini-4-carbon`, `qwen3-235b-a22b`). `getLineageChain()` (`src/core/evolution.ts:82-120`) interleaves descendants chronologically into one flat `<ol>` in `renderLineageStrip()`. That prevents negative spans, but visually implies sibling branches (e.g., `gpt-6-astra` and `gpt-6-sol`, or `gemini-4-hydrogen` and `gemini-4-neon`) are sequential parent-child upgrades.

### C. Generation Diff (`src/ui/comparator.ts`)
1. **Flat 65-option `<select>` pickers:** `buildSelect()` (`src/ui/comparator.ts:279-286`) dumps all 65 models chronologically without lab `<optgroup>` headers (unlike the jump strip).
2. **Stale preset selection:** `buildComparePresets()` (`src/ui/comparator.ts:11-32`) picks the first 6 multi-model families in chronological appearance (`OpenAI Flagship`, `Llama`, `DeepSeek`, `Grok`, `Claude Sonnet`, `Gemini`), omitting `Claude Opus`, `Qwen`, `Zhipu`, `Moonshot`, `MiniMax`, adjacent flagship jumps (`GPT-6.2 Astra → GPT-6.3 Astra`), and cross-lab duels.
3. **Benchmarks and safety in diff:** When two models share zero identically named vendor benchmarks, the benchmark chart disappears silently. Safety differences appear as a single long string row in the spec table rather than highlighting real governance or behavioral shifts (e.g., cyber exploit capability, refusal/jailbreak deltas, ASL/Preparedness levels).
4. **Minor link inconsistency:** `renderLineageStrip()` (`src/ui/cardVisuals.ts:157`) links `"Diff against predecessor →"` to `../../#a=...&b=...` without `&view=compare`, so clicking it lands at the top of the home page instead of scrolling to `#compare`.

### D. Individual Model Pages (`src/modelPage.ts`, `src/ui/cardVisuals.ts`)
1. **Repetitive above-the-fold visuals:** Every model page leads with `renderContextScaleSvg` and `renderModalityFlowSvg`. Because most 2025–2026 models share similar context windows and `text/image → text` flows, those two boxes look visually generic across dozens of pages instead of spotlighting what makes *this* card remarkable.
2. **Unused showcase slot:** `#model-showcase-slot` (`src/modelPage.ts:268`) exists on all 65 pages (`hidden: true`) and has never been used.
3. **Long page navigation:** Pages with full specs, milestones, safety findings, vendor benchmarks, and 5–8 lifecycle events get tall, with no in-page jump bar or compact summary strip.

---

## 3. High-Value Questions & Actions for You to Explore

Pick the angles where you can generate the sharpest insight. Feel free to combine, reframe, or add your own questions.

### 1. Strategic Direction — Are We Building the Right Thing?
- Look at Edda alongside **Kvasir** (live benchmarks & daily model picker) and **Bifrost** (coding harnesses). Does Edda have a sharp, unmistakable job-to-be-done, or is it drifting into a passive catalog?
- What are the **3 highest-value reader moments** for Edda? For example:
  - *"A flagship just launched today (GPT-6.3 Astra) — show me in 30 seconds what actually changed in the System Card, especially safety, new modes, and caveats."*
  - *"My production model is being deprecated or routed — show me every affected model, dates, and official replacements."*
  - *"I want to see how frontier AI changed from 2024 to late 2026 — context, open weights, safety tiers, and transparency."*
  - *"I clicked 'Model card ↗' from Kvasir — give me the exact official disclosures Kvasir cannot show."*
- **Should we add Batch 2 (~30 more historical models) right now, or reshape the UI first?** Explain why.

### 2. Home Page & Navigation Overhaul
- Should the home page remain one long scroll, or adopt focused views/tabs (e.g., **Overview / Radar**, **Timeline**, **Availability / Time-Travel**, **Diff**, **Catalog Table/Grid**), similar in discipline to Kvasir and Bifrost?
- How should the 65+ model catalog be browsed? Compare a compact dense table/matrix view vs cards, grouping by family/status, and better search/filtering (status, disclosure level, lifecycle state, Kvasir-live).
- How should **featured / recently added / upcoming shutdowns** appear above the fold without clutter?

### 3. Visual Redesign of Timeline & Branching Lineages
- How can the chronological timeline stay crisp and legible with 65–100+ models and heavy H2 2026 clustering? Consider:
  - Non-linear / zoomable time axis or brushable time range (`All`, `2026`, `Last 6 months`),
  - Collapsible or filterable lab lanes,
  - Smart label placement / hover tooltips / density clustering,
  - Lifecycle lifespan bars (release → deprecation → shutdown) right on the timeline!
- How should **branching family lineages** (`GPT-5.6 Sol` → `Astra` + `Sol`, `Gemini 4 Carbon` → `Hydrogen` + `Neon`) be rendered so users immediately see parallel tiers instead of a flattened list?

### 4. "Which Models Were Available on Date X?" & Safety / Disclosure Views
- The owner specifically flagged a backlog feature: **"Which models were available on date X?"** We already have 65 `releaseDate`s and 87 dated `lifecycleEvents` across 4 surfaces (`api`, `consumer-app`, `cloud`, `open-weights`).
  - Design the cleanest, most compelling UI for this (date scrubber / calendar snapshot / surface matrix / "On 2025-08-10, what was live in ChatGPT vs API?").
  - Identify any missing data schema fields needed to make date-X queries rock-solid (for example, distinguishing models that were never offered on `consumer-app` vs removed from it).
- Can we build a **Transparency & Safety Radar** across labs? Every model already has `parametersDisclosed`, `trainingDisclosure`, `weights`, `safety.framework`, and `safety.level`. Comparing disclosure trends across labs and years is something Kvasir does not do and Edda uniquely owns.

### 5. Rethinking Model Pages & Generation Diff
- What should live above the fold on `/models/<id>/` if we replace or upgrade the generic Context + Modality boxes? What belongs in `#model-showcase-slot`?
- How can **Generation Diff** feel genuinely insightful even when two models share 0 exact benchmark names or sit at the same saturated capability track tier? (Think: safety shift highlights, milestone diff, disclosure diff, structured mode-aware benchmark comparison, grouped pickers, curated preset tabs like "Latest flagship jumps" / "Cross-lab duels" / "Multi-year leaps".)
- Should the 8 `capabilityTracks` be retired, versioned, or replaced with sharper 2026-era traits (e.g., persistent/multi-hour agents, computer use, native audio/video, open weights, disclosure grade, cyber/preparedness tier)?

### 6. Automated Freshness UX (Watchlist Scanner)
- Once a daily watchlist scanner detects new cards and deprecation notices across 10 labs, how should Edda reflect freshness on the site itself (e.g., "Recently archived" / "Upcoming lifecycle changes" strip) instead of hiding updates inside the changelog dialog?

---

## 4. Suggested Way to Work

1. **Explore the live code first:** Inspect `src/main.ts`, `src/modelPage.ts`, `src/ui/timeline.ts`, `src/ui/comparator.ts`, `src/ui/cardVisuals.ts`, and `src/styles/main.css`. If helpful, run `npm run build` or inspect the rendered pages.
2. **Be opinionated and concrete:** Do not hand back a bland list of 20 vague wishes. Give a clear diagnosis ("here is what works, here is what hurts Edda most, here is the direction I recommend"), rank proposals by impact vs effort, and note any trade-offs or schema needs.
3. **Show, don't just tell:** If one redesign excites you (for example, a new Home/Timeline workbench, an interactive "Available on Date X" time scrubber, a branching lineage SVG, or a redesigned Model Card header), spin up an `exp/<topic>` branch and prototype it! Remember to keep it zero-framework, zero-inline-CSP, and passing `npm run build && npm run check:links`.
4. **Write your report** to `docs/collab/exp-01-<slug>.md` and log your handoff in `docs/collab/LOG.md`.

We are excited to see where you push Edda. Challenge our blind spots and help make Edda the best part of the BlinkNeuron trilogy!
