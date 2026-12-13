# Edda — Dual-Agent Collaboration Board

Mode: **Mode A** (two separate Paseo sessions coordinating through committed files in `docs/collab/`).

- **Controller:** Guardrails, data verification, code review, CI/deploy, and integration into `main`.
- **Explorer (creative agent):** Open-ended product critique, information architecture, UI/UX exploration, and interactive prototypes on `exp/*` branches.

## Session Start Protocol

1. Read this file (`docs/collab/BOARD.md`).
2. Read the latest entries in `docs/collab/LOG.md`.
3. Read `docs/collab/exp-00-controller-report.md` for the current codebase audit and data snapshot.
4. Write findings to `docs/collab/exp-XX-<slug>.md` (next available number: `exp-01-*`).
5. Commit UI or code prototypes on a dedicated branch named `exp/<topic>`. Never commit prototype code to `main`, never push to `origin/main`, and never change Node304 or Unraid live state.
6. Append a concise handoff entry to `docs/collab/LOG.md` when a round finishes.

## Current Baseline (`v0.4.2`, 2026-12-13)

- **Production:** `https://edda.blinkneuron.eu/` (preview: `https://lab.prawdzik.eu/dev/edda/`).
- **Catalog:** 65 verified models across 10 labs and 18 families (`2024-05-13` GPT-4o to `2026-12-11` GPT-6.3 Astra).
- **Archive:** 65 / 65 primary vendor sources archived locally with SHA-256 hashes in `src/data/archive-manifest.json`.
- **Lifecycle data:** 87 sourced availability events across 26 models (including 11 scheduled shutdowns or removals between `2026-12-15` and `2027-04-27`).
- **Ecosystem bridge:** 27 models linked bidirectionally with Kvasir (`public/kvasir-map.json`).
- **Status:** `main` is green (`771c56f`). All tests, data validation, link checks, and CSP checks pass.

## Non-Negotiable Guardrails

Challenge everything about layout, navigation, visual storytelling, and product direction. Do not break these five invariants:

1. **Primary-source truth:** Every claim cites an official HTTPS vendor source with `verifiedAt`. Never invent specs, cutoff dates, or scores. Keep undisclosed fields explicit (`Undisclosed`).
2. **Strict zero-`unsafe-inline` CSP:** Never add inline `style="..."`, `element.style.*`, inline event handlers, or `innerHTML`. Keep relative paths working at both `/` and `/dev/edda/`.
3. **Static zero-framework stack:** Vite 6, TypeScript 5, vanilla DOM/SVG/Canvas, zero frontend framework, zero backend, read-only `nginx` container.
4. **BlinkNeuron brand & Kvasir boundary:** Keep the text wordmark `blinkneuron` (no logo), dark/light themes sharing `bn.theme`, semantic colors (`--cyan`, `--violet`, `--sky`, `--amber`), and BlinkNeuron sibling bar parity. Never blend vendor-reported card benchmarks with Kvasir live independent benchmarks.
5. **Verification before handoff (for code prototypes):** Run `npm test`, `npm run validate:data`, `npm run build`, `npm run check:links`, and `npm run render:nginx` on your `exp/*` branch.

## Active Exploration Mission (Round 1)

**EXP-01 · REVIEW** — [Explorer proposal](exp-01-change-index.md) and Generation Diff prototype `b977c39` on `exp/exp-01-change-index` await the Controller verdict.

**Core question from the owner:** Is Edda moving in the right direction, or should we rethink parts of its product focus, information architecture, and UI before expanding the catalog further?

Explore freely across these six tracks (prioritize what gives the highest impact — you do not need to solve all six in one round):

| Track | Focus | Status |
|---|---|---|
| T1 | **Product direction & trilogy identity:** What makes Edda indispensable alongside Kvasir and Bifrost, rather than a static encyclopedia? | Open |
| T2 | **Home page & catalog at scale (65 → 100+ models):** Fix the v0.1 layout built for ~20 models (flat 65-card wall, missing status filter, hidden shutdown badges, truncated featured list). | Open |
| T3 | **Timeline & branching lineage UI:** Solve H2 2026 label collisions (10 releases in `2026-09`, 14 models each for OpenAI and Anthropic, 19 focus chips) and linear flattening of 5 branching lineage trees. | Open |
| T4 | **Unlocking unused structured data:** Surface 87 lifecycle events, the owner's "Which models were available on date X?" idea, 11 upcoming shutdowns, safety evolution, and saturated capability tracks. | Open |
| T5 | **Model page & Generation Diff critique:** Rethink repetitive top visuals (`ContextScaleSvg` + `ModalityFlowSvg`), unused `#model-showcase-slot`, weak diff presets, and zero-shared-benchmark diffs. | Review |
| T6 | **Growth & freshness UX:** What UI structure must exist before adding ~30 Batch 2 historical models and an automated release watchlist scanner? | Open |

## Pending Owner Decisions (Context Only — Do Not Block On These)

The Controller awaits owner sign-off on four operational questions from the previous round:
1. Automated source scanner covering all 10 labs (cards + deprecations).
2. Delivering scanner alerts as GitHub issues.
3. One-week observation period before letting an agent open PRs automatically.
4. Expanding Edda with Batch 2 (~30 historical models) while keeping scope strictly to text and agentic models (excluding image/video/audio-only models, embeddings, and small checkpoints).

Your exploration can directly inform #4 and shape what we build next.

## Deliverables Requested from Explorer

- **Required:** An honest critique and concrete action plan in `docs/collab/exp-01-*.md` (split into multiple `exp-XX-*.md` notes if cleaner). Distinguish quick high-leverage wins from bolder structural redesigns.
- **Encouraged:** At least one concrete UI concept — wireframe, spec, or working interactive prototype on an `exp/<topic>` branch — for the single highest-impact redesign you identify.
- **Required:** Append a handoff summary to `docs/collab/LOG.md`.
