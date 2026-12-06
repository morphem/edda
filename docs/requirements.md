# Edda — requirements

Status: approved by the owner on 2026-12-06.

## Goal

Build a static interactive web application for `edda.blinkneuron.eu` that archives, structures, and compares official AI Model Cards and System Cards across current and historical model generations.

Edda is the third sibling in the BlinkNeuron AI tooling trilogy:
- **Kvasir** (`kvasir.blinkneuron.eu`): picks the model to start today from live independent benchmarks and credit budgets.
- **Bifrost** (`bifrost.blinkneuron.eu`): picks the coding harness and control plane for your subscriptions and workflow.
- **Edda** (`edda.blinkneuron.eu`): preserves official Model Cards and System Cards on a chronological timeline so readers can inspect technical specifications and track capability jumps across generations.

## Confirmed scope and decisions (2026-12-06)

1. **v1 vendor roster and historical depth (~20–24 models across 6 groups):**
   - **Anthropic:** Claude Sonnet and Opus lineage across multiple releases (for example Claude 3.7 Sonnet, Claude 4, Sonnet 4.6, Opus 4.8, Opus 5 / 5.5, Sonnet 5.5) to show multi-month progression on one timeline.
   - **OpenAI:** GPT and o-series lineage across releases (for example GPT-4o, o3, GPT-5, GPT-6 family releases) backed by official System Cards.
   - **Google DeepMind:** Gemini lineage across releases (for example Gemini 2.5 Pro, Gemini 3 / 3.5 / 3.8, Gemini 4 Neon / Argon) backed by official Model Cards.
   - **Meta:** Llama 3.x and Llama 4 model cards.
   - **xAI:** Grok 3 and Grok 4 / current official model cards.
   - **Chinese frontier labs:** DeepSeek (V3, R1, and newer verified releases), Alibaba Qwen (Qwen3 / newer verified releases), Zhipu AI (GLM-4.5 / GLM-5 series), and Moonshot AI (Kimi K2 if officially documented).
   - Every entry must verify its facts from an official primary HTTPS source (System Card PDF, Model Card PDF, technical report, or official vendor documentation). Never invent or extrapolate undisclosed figures.
2. **Original PDF and source archive policy:**
   - Download original vendor PDFs (or official HTML card snapshots when no PDF exists) into a local gitignored `archive/` directory in Lab, mirrored to `/mnt/user/appdata/edda/archive/` on Node304.
   - Commit only `src/data/archive-manifest.json` in Git with filename, source URL, content type, byte size, `SHA-256` checksum, and capture date.
   - On the public website `edda.blinkneuron.eu`, link directly to the official primary vendor URL and display the local archive verification badge (`archivedAt` and `SHA-256` prefix). Do not redistribute vendor PDFs publicly.
3. **UI language:**
   - English UI (matching Kvasir and Bifrost) so Edda fits the English BlinkNeuron sibling bar (`blinkneuron · Kvasir · Bifrost · Edda`).
   - Polish UI toggle stays in the backlog for a later iteration.
   - Conversation with the owner stays Polish.
4. **Visuals, brand, and interactive features in v1:**
   - Follow `../xreal/brand-blinkneuron.md`: HTML text wordmark `blinkneuron` (no logo or symbol), dark and light themes sharing `bn.theme`, strict zero-`unsafe-inline` CSP, and semantic colors only:
     - `--cyan`: verified capabilities, strengths, and generational gains.
     - `--violet`: limitations, caveats, regressions, or safety tensions.
     - `--sky`: lineage connections, cross-model comparisons, and Kvasir links.
     - `--amber`: undisclosed specifications, vendor-reported benchmark notices, and archive or freshness caveats.
   - Include a mythology gloss tooltip on **Edda** (the Poetic and Prose Edda as the primary written canon in Norse tradition).
   - **Home page (`/`):**
     - Featured latest releases spotlight with direct links to individual model pages.
     - Instant search and filters by vendor group, lineage family, weight access (proprietary vs open-weights), and reasoning mode.
     - **Interactive Evolution Timeline:** SVG/Canvas chronological plot of all cataloged models grouped by lab or lineage, with family highlight and click-to-inspect or click-to-compare controls.
     - **Evolutionary Comparator (Generation Diff):** select any two models (with quick presets such as 9-month lineage jumps) and inspect elapsed time, specification deltas, capability unlocks, safety posture changes, and vendor-reported benchmark shifts.
   - **Dedicated model presentation page (`/models/<id>/`):**
     - Generated statically at build time for every cataloged model, structured for later per-model JS interactive modules.
     - Technical specification matrix with explicit `"Undisclosed"` badges whenever the vendor omits parameters, architecture, or training details.
     - Interactive SVG/Canvas visualizations: context and output scale bar against the catalog frontier, lineage timeline strip showing predecessor and successor jumps, and capability matrix.
     - Sections for "What changed vs predecessor", System Card safety and behavioral highlights, explicit limitations, vendor-reported benchmarks (clearly labelled and linked to Kvasir for live independent benchmarks), and primary source provenance with archive hash.
   - Optional Nano Banana dark/light cover artwork stays out of v1 and can be added later once the card layout is confirmed.
5. **Stack, preview, and deployment:**
   - Vite 6, TypeScript 5, vanilla DOM/SVG/Canvas, zero frontend framework, zero backend, zero tracking.
   - Preview build mirrors `dist/` to `publish/` for `https://lab.prawdzik.eu/dev/edda/`.
   - Production runs as a read-only non-root (`99:100`) `nginx:1.30.8-alpine` container behind SWAG on Unraid (`edda.blinkneuron.eu`), with `scripts/render-nginx.mjs` hashing `#theme-init` into `nginx.generated.conf`.
   - Update the BlinkNeuron sibling bar in `../xreal/brand-blinkneuron.md` (and sibling repos) only when `edda.blinkneuron.eu` goes live in production.

## Data integrity invariants

1. Every model record cites a primary HTTPS URL and an ISO verification date (`verifiedAt`).
2. Undisclosed technical fields are represented explicitly as undisclosed rather than guessed or omitted silently.
3. Vendor-reported benchmarks always carry their measurement mode or effort label when stated and never mix with independent live Kvasir benchmarks.
4. Every `predecessorId` resolves to an existing model whose `releaseDate` is earlier than or equal to the child model.
5. Every generated HTML page passes strict zero-`unsafe-inline` CSP and relative-path link checks so both `/` and `/dev/edda/` work without broken assets.

## Orchestration plan

- Main session (Antigravity / Gemini 4 Neon) acts as conductor: defines the schema, delegates parallel primary-source research to cross-provider Paseo agents (`claude/claude-opus-5-5` medium and `codex/gpt-6.2-sol` high), verifies URLs and archives PDFs, reviews every dataset and UI module, and runs all tests and checks.
- Persist all primary research reports in `docs/research/` before encoding `src/data/models.json`.
- Do not commit, push, or modify Node304 SWAG or Unraid live state until the owner reviews the preview and asks to deploy.
