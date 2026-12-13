# Edda — Dual-Agent Collaboration Board

Mode: **Mode A** (`docs/collab/` committed blackboard). Worker delegation: **Claude Opus 5.5 (`medium`)** via Paseo (`xreal/skills/dual-agent/SKILL.md` §4).

## Current Goal

Finish the last structural UX blockers (**EXP-03**: Timeline density, true branching lineages, and evidence-first model dossiers) before expanding Edda with Batch 2 (~30 historical models) and the automated source scanner.

## Baseline (`v0.6.0`, 2026-12-13)

- **Live:** `https://edda.blinkneuron.eu/` · 65 models across 10 labs and 18 families · 65/65 archived with SHA-256 · 87 lifecycle notices across 26 models · 27 Kvasir links.
- **Shipped:** **EXP-01** (`v0.5.0`, Generation Diff) and **EXP-02** (`v0.6.0`, four-view home, compact Catalog, cross-search compare tray, Changes index, explicit URL routing).

## Guardrails (Controller)

1. **Primary-source truth:** Every claim cites an official HTTPS source with `verifiedAt`; never invent specs or scores; keep undisclosed fields explicit (`Undisclosed`).
2. **Strict zero-`unsafe-inline` CSP:** No inline `style=`, `element.style.*`, inline handlers, or `innerHTML`. Relative paths must work at `/` and `/dev/edda/`.
3. **Zero-framework static stack:** Vite 6, TypeScript 5, vanilla DOM/SVG/Canvas, read-only `nginx` container.
4. **BlinkNeuron brand & Kvasir boundary:** Preserve `blinkneuron` wordmark, sibling bar (`tests/siblings.test.ts`), `bn.theme`, semantic colors (`--cyan`, `--violet`, `--sky`, `--amber`). Never blend vendor scores with Kvasir live benchmarks.
5. **Verification gate:** `npm test`, `npm run validate:data`, `npm run build`, `npm run check:links`, `npm run render:nginx`, and local Chromium checks (360, 390, 1440 px, light and dark).

## Active Items

| ID | Topic | Owner | Status | Artifact |
|---|---|---|---|---|
| EXP-01 | Generation Diff with sourced changes, limitations & benchmark modes | Explorer | APPROVED (`v0.5.0`) | [exp-01-change-index.md](exp-01-change-index.md) |
| EXP-02 | Four-view home, compact Catalog, Changes index & URL intent | Explorer | APPROVED (`v0.6.0`) | [exp-02-home-redesign.md](exp-02-home-redesign.md) |
| EXP-03 | Timeline crowding, true branching lineages & model dossier lead | Explorer | **BRIEF** | [exp-03-timeline-lineage-brief.md](exp-03-timeline-lineage-brief.md) |

## Owner Decisions (Locked)

- **2026-12-13:** Accepted EXP-01 Generation Diff (`v0.5.0`) and EXP-02 four-view home/Catalog/Changes (`v0.6.0`), including removal of flaky cross-document `@view-transition` and Catalog-first precedence for ambiguous legacy filtered links.
- **2026-12-13:** Hold public Batch 2 expansion until EXP-03 Timeline and branching lineage fixes land; source capture and watchlist scanner remain independent.
