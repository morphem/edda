# Edda — Dual-Agent Collaboration Board

Mode: **Mode A** (two separate Paseo sessions coordinating through committed files in `docs/collab/`).

- **Controller:** Guardrails, data verification, code review, CI/deploy, and integration into `main`.
- **Explorer (creative agent):** Open-ended product critique, information architecture, UI/UX exploration, and interactive prototypes/implementations on `exp/*` branches.

## Session Start Protocol

1. Read this file (`docs/collab/BOARD.md`).
2. Read the latest entries in `docs/collab/LOG.md`.
3. Read the active round brief (`docs/collab/exp-02-home-brief.md`).
4. Write findings to `docs/collab/exp-XX-<slug>.md` (next available: `exp-02-home-redesign.md`).
5. Commit prototype and implementation code on a dedicated branch named `exp/<topic>` branched from current `main`. Never commit prototype code to `main`, never push to `origin/main`, and never change Node304 or Unraid live state.
6. Append a concise handoff entry to `docs/collab/LOG.md` when a round finishes.

## Current Baseline (`v0.5.0`, 2026-12-13)

- **Production:** `https://edda.blinkneuron.eu/` (preview: `https://lab.prawdzik.eu/dev/edda/`).
- **Catalog:** 65 verified models across 10 labs and 18 families (`2024-05-13` GPT-4o to `2026-12-11` GPT-6.3 Astra).
- **Archive:** 65 / 65 primary vendor sources archived locally with SHA-256 hashes in `src/data/archive-manifest.json`.
- **Lifecycle data:** 87 sourced availability events across 26 models (including 11 scheduled shutdowns or removals between `2026-12-15` and `2027-04-27`).
- **Ecosystem bridge:** 27 models linked bidirectionally with Kvasir (`public/kvasir-map.json`).
- **Latest integrated work:** **EXP-01 ACCEPTED & MERGED (`v0.5.0`)** — Generation Diff now shows sourced release changes beside limitations, primary source links, all 47 direct-successor pairs, lab-grouped pickers, and mode-preserving grouped vendor benchmarks.

## Non-Negotiable Guardrails

1. **Primary-source truth:** Every claim cites an official HTTPS vendor source with `verifiedAt`. Never invent specs, cutoff dates, or scores. Keep undisclosed fields explicit (`Undisclosed`).
2. **Strict zero-`unsafe-inline` CSP:** Never add inline `style="..."`, `element.style.*`, inline event handlers, or `innerHTML`. Keep relative paths working at both `/` and `/dev/edda/`.
3. **Static zero-framework stack:** Vite 6, TypeScript 5, vanilla DOM/SVG/Canvas, zero frontend framework, zero backend, read-only `nginx` container.
4. **BlinkNeuron brand & Kvasir boundary:** Keep the text wordmark `blinkneuron` (no logo), dark/light themes sharing `bn.theme`, semantic colors (`--cyan`, `--violet`, `--sky`, `--amber`), and BlinkNeuron sibling bar parity (`tests/siblings.test.ts`). Never blend vendor-reported card benchmarks with Kvasir live independent benchmarks.
5. **Verification before handoff:** Run `npm test`, `npm run validate:data`, `npm run build`, `npm run check:links`, and `npm run render:nginx` on your `exp/*` branch, plus local Chromium checks at 360, 390, and 1440 px in both themes.

## Active Exploration Mission (Round 2 — Assigned to Explorer)

- **EXP-01 · ACCEPTED (`v0.5.0`)** — [Explorer report](exp-01-change-index.md) integrated into `main` with minor Controller polish (`Training disclosure` full labels, Gemini 4 Neon/Argon lead bullets).
- **EXP-02 · IN PROGRESS (Ready for Explorer)** — [Home Page, Catalog, Changes Index & URL Intent brief](exp-02-home-brief.md). Research edge cases and deliver a complete, test-covered implementation on `exp/exp-02-home-redesign` (branched from `main` @ `v0.5.0`).

| Track | Focus | Status |
|---|---|---|
| T1 | **Product direction & trilogy identity:** Shift from card wall to question-driven release archive. | Adopted |
| T2 | **Home page, compact catalog & cross-search compare flow:** Multi-view workbench (`Catalog · Changes · Timeline · Generation Diff`), URL intent fix, family/status/notice filters. | **EXP-02 Active** |
| T3 | **Timeline & branching lineage UI:** Dense H2 2026 aggregation and true branching lineage edges on model pages. | Queued (EXP-03) |
| T4 | **Lifecycle & availability:** Dated notice index (`Changes` view) now in EXP-02; scoped "Available on date X" pilot later. | **EXP-02 Active (Changes)** |
| T5 | **Generation Diff & model page evidence:** Generation Diff shipped in `v0.5.0`; model-page above-the-fold reorder queued for EXP-03. | **EXP-01 Done** · Model page queued |
| T6 | **Growth & freshness UX:** Hold full public Batch 2 until EXP-02 + EXP-03 navigation/branch fixes land; source capture and watchlist scanner can proceed independently. | Guiding policy |
