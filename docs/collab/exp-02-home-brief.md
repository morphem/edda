# EXP-02 — Brief: Home Page, Catalog, Changes Index & URL Intent

Date: 2026-12-13  
Author: Controller (approved by owner)  
Target branch: `exp/exp-02-home-redesign` (branch from `main` after `v0.5.0`)  
Goal: Research edge cases, prototype, and deliver a clean, test-covered implementation ready for Controller review and integration into `main`.

## Context

The owner accepted **EXP-01** (Generation Diff redesign). It is now merged into `main` as `v0.5.0` (with minor Controller polish on `Training disclosure` labels and Gemini 4 Neon/Argon first-bullet ordering).

The owner also approved the home-page direction from [exp-01-change-index.md](exp-01-change-index.md): shift Edda's landing experience from a 30-screen card stack into a fast, question-driven workbench (`Catalog · Changes · Timeline · Generation Diff`) before expanding the catalog with Batch 2.

## Required Scope (Implement Completely & Cleanly)

Deliver these four connected pieces on `exp/exp-02-home-redesign`:

### 1. Focused Multi-View Home Layout (`Catalog · Changes · Timeline · Generation Diff`)
- Keep the exact BlinkNeuron masthead, sibling bar (`tests/siblings.test.ts`), theme toggle, and page width unchanged.
- Provide four clear top-level views on the home page: **Catalog**, **Changes**, **Timeline**, and **Generation Diff** (with keyboard-accessible tab/view switching and clear active state).
- Make the above-the-fold first screen immediately useful on both phone (`390 × 900`) and desktop (`1440 × 900`):
  - Keep the `Edda` title, `?` mythology popover, version/changelog trigger, and compact archive metrics.
  - Lead with the **search input** and two live action strips derived at render time:
    - **Latest release** (ordered by `releaseDate`, never archive capture date) with direct `Open card` and `Compare with predecessor` actions.
    - **Next change** (nearest upcoming dated lifecycle event `>= today`) with service, date, affected model link, and a shortcut to **Changes**.
- Keep lab artwork on model dossiers (`/models/<id>/`). You may keep a compact hero treatment or remove hero bloat if it improves first-screen clarity without losing BlinkNeuron identity.

### 2. Compact Catalog & Cross-Search Compare Flow
- Replace the 65-card vertical wall with a dense, scannable **Catalog table/list**:
  - Desktop: aligned columns (`Model / family`, `Released`, `Status`, `Next change`, `Compare`).
  - Mobile (`360–390 px`): clean stacked rows with zero horizontal overflow.
- Expose all real filters without hiding models by default:
  - Search query (`q`), **Lab**, **Family** (already supported in `src/core/filter.ts`), **Status** (`All` default, `Current`, `Legacy`, `Deprecated`), **Featured** (show all 7 editorial picks, remove the silent 6-card cutoff), **Has notices / Upcoming change**, plus Weights, Reasoning, Training Disclosure (`Detailed` / `Partial` / `Undisclosed`), and Sort (`Newest`, `Oldest`, `Largest context`).
  - Display `Status` and any upcoming notice badge directly in each row so readers do not need to open a card to learn a model is deprecated or shutting down.
- **Fix two-model comparison selection from Catalog:**
  - Selecting the first model stores it in a visible compare tray (`Base: <Model A> — select a second model to compare` + `Clear`) and **keeps the reader in Catalog** across search and filter changes.
  - Selecting a second model (or clicking `Compare now`) opens **Generation Diff** with that exact pair. Never hijack scroll or force a comparison against an unrelated default model on the first click.

### 3. Dated Notice Index (`Changes` View)
- Surface all 87 sourced `lifecycleEvents` (across 26 models) in one dedicated view.
- Split cleanly into:
  - **Upcoming scheduled notices** (`date >= today`, sorted soonest first, starting with `2026-12-15` Gemini 4 Argon).
  - **Past documented changes** (`date < today`, sorted newest first).
- Group or clearly display effective date, model link, service (`API`, `Consumer App`, `Cloud`, `Open Weights`), event kind, scope/note, replacement link (if present), primary source link, and `verifiedAt`.
- Add filters by **Service** (`All`, `API`, `Consumer App`, `Cloud`, `Open Weights`) and **Lab** (and optional date cutoff: *"Documented changes on or before date X"*).
- State coverage explicitly (`87 sourced notices across 26 of 65 models`). Never imply that missing notices prove continuous availability, and never mark a past scheduled date as confirmed shutdown unless the record says so.

### 4. Explicit URL State & Link Intent (`src/core/urlState.ts`)
- Add explicit view routing (`view=catalog`, `view=changes`, `view=timeline`, `view=compare`).
- **Rule of intent:**
  - Only write `a` and `b` into the URL hash when the user is viewing or actively sharing a comparison (or when explicit `a`/`b` were requested), so filtering/searching in Catalog produces clean shareable links like `#view=catalog&q=sonnet&lab=anthropic` that open directly on Catalog results.
  - Preserve full backward compatibility:
    - Pair-only links (`#a=gpt-6-2-astra&b=gpt-6-3-astra`, `#a=...&b=...&view=compare`) open **Generation Diff**.
    - Breadcrumb links from model pages (`../../#lab=openai`) open **Catalog** filtered to that lab.
    - Legacy section anchors (`#timeline`, `#compare`, `#catalog`, `#featured`) route to the matching view cleanly.
    - Support browser `hashchange` / Back & Forward navigation without broken state.

## Deliberately Out of Scope for EXP-02 (Save for EXP-03)

Do not spread thin. Keep these for the next round unless a tiny surgical cleanup is needed for layout harmony:
- Full Timeline SVG redesign (dense-month aggregation / interactive canvas) — keep the existing Timeline working cleanly inside the `Timeline` view tab.
- Branching lineage tree redesign and above-the-fold reordering on `/models/<id>/` pages.
- Full "Available on date X" interval schema pilot.
- Batch 2 model imports.

## Guardrails & Verification Checklist

Before handing back to Controller:
1. Respect all 5 guardrails in `docs/collab/BOARD.md` (zero `unsafe-inline` CSP, zero `innerHTML`, zero `element.style.*`, vanilla TS, relative paths at `/` and `/dev/edda/`, BlinkNeuron sibling bar & semantic colors).
2. Add or update unit tests in `tests/` covering:
   - New URL state rules (explicit views, shared search link staying on Catalog, pair-only compatibility, `#lab=` breadcrumb, `featured` / `status` / `family` / `changes` state).
   - Filter logic (status, family, featured, disclosure, notices).
   - Notice grouping/sorting (upcoming vs past, preserving multiple same-day events like Gemini 4 Argon).
3. Run all five required checks:
   - `npm test`
   - `npm run validate:data`
   - `npm run build`
   - `npm run check:links`
   - `npm run render:nginx`
4. Verify in local Chromium with the generated CSP at `360`, `390`, and `1440 px` in both light and dark themes. Test:
   - Opening a fresh tab with `#view=catalog&q=sonnet` (stays on Catalog, shows filtered rows).
   - Selecting Model A under one search, changing the search, selecting Model B, and opening Generation Diff.
   - Opening the `Changes` view and checking upcoming vs past notices and service filters.
   - Navigating from a `/models/<id>/` breadcrumb (`#lab=...`) and `"Compare vs predecessor"` back to Home.
   - Browser Back/Forward between views and keyboard-only navigation.
5. Save key screenshots (`docs/collab/exp-02-*.png`), write your report and Controller review checklist in `docs/collab/exp-02-home-redesign.md`, update `docs/collab/BOARD.md`, and append a handoff entry to `docs/collab/LOG.md`.
