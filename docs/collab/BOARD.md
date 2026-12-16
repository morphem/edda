# Edda — Dual-Agent Collaboration Board

Mode: **Mode A** (`docs/collab/` committed blackboard). Worker delegation: **Claude Opus 5.5 (`medium`)** via Paseo (`xreal/skills/dual-agent/SKILL.md` §4).

## Current Goal

UI overhaul (**EXP-01..03**) is complete and shipped (`v0.7.0`). Next phase: fill key historical lineage gaps (**Batch 2a**, starting with the highest-impact historical anchors across major labs) using verified primary sources and SHA-256 local archiving.

## Baseline (`v0.12.0`, 2026-12-16, working tree, not yet committed or deployed)

- **Catalog:** 155 models across 10 labs and 29 families · 155/155 archived with SHA-256 · 208 lifecycle notices across 70 models · 28 Kvasir links.
- **Prior working-tree baseline (`v0.11.0`, Batch 3, commit `2bffd59`, not deployed):** 132 models across 10 labs and 26 families · 132/132 archived · 203 lifecycle notices across 66 models · 28 Kvasir links.
- **Previous baseline (`v0.10.4`, live at `https://edda.blinkneuron.eu/`):** 96 models across 10 labs and 19 families · 96/96 archived · 179 lifecycle notices across 52 models · 27 Kvasir links.
- **Search and counts (`v0.10.2`–`v0.10.3`):** crawlable static model directory, `sitemap.xml` (home + all model pages), `robots.txt`, Google site verification, day-level SWAG document counts, and opt-in product counts (`src/usage.js` release `0.10.3` matches the `deploy/` allowlist).
- **Shipped UI Series:**
  - **EXP-01 (`v0.5.0`):** Generation Diff with sourced changes, limitations, 47 direct pairs, and mode-preserving benchmark groups.
  - **EXP-02 (`v0.6.0`):** Four-view home (`Catalog · Changes · Timeline · Generation Diff`), compact Catalog, cross-search compare tray, dated `Changes` index, explicit URL routing.
  - **EXP-03 (`v0.7.0`):** Zero-overlap monthly Timeline, true branching lineages with zero false edges across all 65 dossiers, and evidence-first model pages.
  - **EXP-04 (`v0.10.0`):** Name-first search ranking across all 95 models (including spaced, punctuated, and reordered queries), quick-match comparison card, and accessible filter recovery.

## Guardrails (Controller)

1. **Primary-source truth:** Every claim cites an official HTTPS source with `verifiedAt`; never invent specs or scores; keep undisclosed fields explicit (`Undisclosed`).
2. **Strict zero-`unsafe-inline` CSP:** No inline `style=`, `element.style.*`, inline handlers, or `innerHTML`. Relative paths must work at `/` and `/dev/edda/`.
3. **Zero-framework static stack:** Vite 6, TypeScript 5, vanilla DOM/SVG/Canvas, read-only `nginx` container.
4. **BlinkNeuron brand & Kvasir boundary:** Preserve `blinkneuron` wordmark, sibling bar (`tests/siblings.test.ts`), `bn.theme`, semantic colors (`--cyan`, `--violet`, `--sky`, `--amber`). Never blend vendor scores with Kvasir live benchmarks.
5. **Verification gate:** `npm test`, `npm run validate:data`, `npm run build`, `npm run check:links`, `npm run render:nginx`, and X1-255 Chromium screen checks (`scripts/x1-run screens`).

## Active Items

| ID | Topic | Owner | Status | Artifact |
|---|---|---|---|---|
| EXP-01 | Generation Diff with sourced changes, limitations & benchmark modes | Explorer | APPROVED (`v0.5.0`) | [exp-01-change-index.md](exp-01-change-index.md) |
| EXP-02 | Four-view home, compact Catalog, Changes index & URL intent | Explorer | APPROVED (`v0.6.0`) | [exp-02-home-redesign.md](exp-02-home-redesign.md) |
| EXP-03 | Timeline crowding, true branching lineages & model dossier lead | Explorer | APPROVED (`v0.7.0`) | [exp-03-timeline-lineage.md](exp-03-timeline-lineage.md) |
| EXP-04 | Discovery and comparison at 95 models | Explorer | APPROVED (`v0.10.0`) | [exp-04-discovery.md](exp-04-discovery.md) |
| BATCH-2A | Highest-priority historical model cards (15 cards, 80/80 archived) | Controller | **DONE (`v0.8.0`)** | `docs/research/batch2a-*.md` |
| BATCH-2B | Remaining multi-generation historical gaps (15 cards, 95/95 archived) | Controller | **DONE (`v0.9.0`)** | `docs/research/batch2b-*.md` |
| BATCH-3 | Gap-audit additions: 36 cards (OpenAI 18, Google 12, Anthropic 6), voice families, lineage fixes, GPT-6.2 ChatGPT notice (132/132 archived) | Controller | **DONE, awaiting review (`v0.11.0`, uncommitted)** | `docs/research/batch3-*.md` |
| PARKED-DECISION | Decision models (Gemini Decision 1 and 2, Decisions API): separate step, owner wants to try them first | Owner | **PARKED** | watchlist issue #1 |
| BATCH-4 | Gap audit of DeepSeek, Qwen, Meta, xAI, Zhipu, Moonshot, MiniMax. 4a (2026 additions, 23 cards, lineage and source fixes): **DONE, awaiting review (`v0.12.0`, uncommitted)**. 4b (2024–2025 additions, older null predecessors, 2025 snapshot events): **PENDING** | Controller | **4a DONE · 4b PENDING** | `docs/research/batch4-gap-audit-2026-12-16.md` · `docs/research/batch4a-implementation-2026-12-16.md` |
| WATCHLIST | Automated 10-lab vendor release & deprecation scanner (1-week GitHub Issues trial) | Controller | **ACTIVE (trial)** | `scripts/watch-sources.mjs` |

## Owner Decisions (Locked)

- **2026-12-13:** Accepted EXP-01 (`v0.5.0`), EXP-02 (`v0.6.0`), and EXP-03 (`v0.7.0`).
- **2026-12-13:** Proceed with historical catalog expansion starting from the highest-priority missing anchors (Batch 2a).
- **2026-12-14:** Run a 1-week GitHub Actions trial of the vendor source watchlist (`contents: read` + `issues: write`, zero PRs or commits to `main`, silent bootstrap). Keep the standalone CLI portable to a private Paseo schedule if preferred after the trial.
- **2026-12-14:** Accepted EXP-04 (`v0.10.0`) with four Controller fixes (contiguous `tight` partial rank, normalized text-fallback parity, empty-result wording + region/status accessibility, and neutral `home-search-*` screenshot names).
