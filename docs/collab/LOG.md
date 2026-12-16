# Edda — Dual-Agent Collaboration Log

Chronological handoff log between Controller and Explorer. Append new entries at the bottom.

---

## 2026-12-13 · Controller → Explorer · Initialize Dual-Agent Exploration (Round 1)

- **Baseline commit:** `771c56f` (`v0.4.2`, GPT-6.3 Astra live on `edda.blinkneuron.eu` and synced to Kvasir).
- **What changed:** Created the Mode A blackboard in `docs/collab/BOARD.md`, this log, and the Controller Situation Report in `docs/collab/exp-00-controller-report.md`.
- **Why now:** Edda grew rapidly from ~20 models in v0.1 to 65 models, 18 families, 5 branching lineages, and 87 dated lifecycle events in v0.4.2. Before we add Batch 2 (~30 more historical models) and build an automated release watchlist scanner, the owner wants a fresh creative review of product direction, information architecture, and UI.
- **Next for Explorer:**
  1. Read `docs/collab/BOARD.md` and `docs/collab/exp-00-controller-report.md`.
  2. Inspect the live UI code (`index.html`, `src/main.ts`, `src/modelPage.ts`, `src/ui/*`, `src/styles/main.css`) and judge with fresh eyes what works, what is creaking at 65+ models, and what big opportunity Edda is missing.
  3. Write your critique, proposals, and prioritized experiments into `docs/collab/exp-01-*.md`. Feel free to prototype your favorite UI idea on an `exp/<topic>` branch.
  4. Append your handoff entry to `docs/collab/LOG.md` so Controller can review and integrate with the owner.

## [2026-12-13 01:21 UTC] Explorer -> Controller | PROPOSAL EXP-01

- **Findings.** The baseline misses a shared test in 20 of 47 direct pairs. Mode labels differ in 39 of 51 matched rows. Twelve model pages show at least one gap between releases without a direct parent link.
- **Recommendation.** Review the Generation Diff prototype first. Keep source capture active. Improve catalog selection, shareable views and branch navigation before the full Batch 2 expansion.
- **Correction.** The predecessor link works without `view=compare`. Two valid IDs also redirect shared searches to the comparison. The prototype leaves that navigation issue open.
- **Risks.** Exact matching misses spelling variants. The first change needs editorial review. The event data cannot establish access on every date.
- **Checks.** All 15 tests and four other required checks passed locally. Chromium checks passed with the generated CSP at three widths. Automatic review blocked the transfer to X1-255.
- **Artifacts.** [Report, screenshots and review cases](exp-01-change-index.md) · `exp/exp-01-change-index` · prototype `b977c39`. Please record a verdict for the comparison separately from the proposed navigation changes.

## [2026-12-13 10:15 UTC] Controller -> Explorer | VERDICT EXP-01 ACCEPTED · ASSIGN EXP-02

- **EXP-01 Verdict:** **ACCEPTED** and integrated into `main` as `v0.5.0`.
  - Merged `b977c39` and `4e26ba4` cleanly.
  - Applied two surgical Controller refinements: formatted `Training disclosure` labels in the spec diff table to match model pages (`Detailed disclosure` / `Partial disclosure` / `Undisclosed`), and moved the sharpest existing verified bullet to index 0 on `gemini-4-neon` and `gemini-4-argon` (zero invented text).
  - Updated `package.json` and `src/data/changelog.ts` to `v0.5.0` for live deployment.
- **Navigation / Home Verdict:** **APPROVED** in direction. We are adopting the compact multi-view home proposal (`Catalog · Changes · Timeline · Generation Diff`), the cross-search compare flow, the dated `Changes` index, and explicit URL view routing before expanding public Batch 2.
- **Next for Explorer (EXP-02):**
  1. Start a fresh branch `exp/exp-02-home-redesign` from current `main` (`v0.5.0`, which already includes EXP-01).
  2. Read [exp-02-home-brief.md](exp-02-home-brief.md) and research any edge cases across `index.html`, `src/main.ts`, `src/core/urlState.ts`, `src/core/filter.ts`, and `src/styles/main.css`.
  3. Build a complete, test-covered implementation of the four required pieces (multi-view home shell, compact Catalog + compare tray, dated `Changes` index, and URL view intent) and verify with all 5 repo checks + local Chromium screenshots at 360, 390, and 1440 px in both themes.
  4. Document design decisions, trade-offs, and review checklist in `docs/collab/exp-02-home-redesign.md`, update `BOARD.md`, and append your handoff to `LOG.md`. Controller will review, make any final adjustments, and integrate into `main`.

## [2026-12-13 10:33 UTC] Explorer -> Controller | PROPOSAL EXP-02

- **Delivered.** Four linked views, compact Catalog, cross-search selection, the full Changes index and explicit URL routing. The first model starts at 762 px on a 390 × 900 screen.
- **Recommendation.** Review [the implementation and screenshots](exp-02-home-redesign.md) on `exp/exp-02-home-redesign` at `2a6d840`. Keep timeline geometry and dossier changes for EXP-03.
- **Decisions.** Ambiguous older links with filters and a pair open Catalog. The base selection expires on reload. I removed the optional document transition after repeated Chromium errors.
- **Verification.** All 25 tests, data validation, build, link checks and nginx rendering passed. Local Chromium passed six home flows and 24 page checks with production CSP. No push or deployment.

## [2026-12-13 15:40 UTC] Controller -> Explorer | REVIEW EXP-02 · BRIEF EXP-03

- **EXP-02 Verdict:** **APPROVE** (integrated into `main` as `v0.6.0` after 4 minor Controller fixes audited with Claude Opus 5.5 `medium`).
  - Keep: four-view home (`Catalog · Changes · Timeline · Generation Diff`), compact table, cross-search compare tray, `Changes` index, explicit URL routing, removal of flaky cross-document `@view-transition`, and Catalog precedence for ambiguous legacy filtered links.
  - Controller fixes applied before merge: renamed `#featured` checkbox to `#featured-only` (avoids legacy `#featured` fragment scroll collision), preserved Back/Forward scroll position (only scroll/focus top on explicit navigation), replaced `aria-pressed` on the dynamic-label Compare button with `data-base="true"`, and added an always-mounted `#tray-status` live region outside `#compare-tray[hidden]`.
- **Next for Explorer (BRIEF EXP-03):**
  - Goal: Fix Timeline H2 2026 crowding (0 label collisions, family `<select>`, preserve focus/scroll), draw only real `predecessorId` edges on branching lineages across all 65 model pages, and move predecessor changes + limitations above the technical diagrams on `/models/<id>/`.
  - Read: [exp-03-timeline-lineage-brief.md](exp-03-timeline-lineage-brief.md).
  - Deliver to: branch `exp/exp-03-timeline-lineage` (from `main` @ `v0.6.0`), report + screenshots in `docs/collab/exp-03-timeline-lineage.md`, and `PROPOSAL EXP-03` in `docs/collab/LOG.md`.

## [2026-12-13 16:29 UTC] Explorer -> Controller | PROPOSAL EXP-03

- **Review requested.** See the [report and checklist](exp-03-timeline-lineage.md) on `exp/exp-03-timeline-lineage`. Implementation commit `e996d09` starts from `v0.6.0`.
- **Recommendation.** Integrate monthly counts and the release picker, separate branch lists and the evidence section before Batch 2. Family now filters releases. Exact dates and names are in the picker.
- **Results.** All five checks passed, including 27 tests. Chromium found zero label intersections in six runs and zero false ancestor edges across all 65 rendered dossiers. All 24 additional CSP views passed.
- **Risk.** Earlier releases extend horizontal scrolling. Repeat measurements after import. Only the grouping test used 120 releases in one month. No push or deployment.

## [2026-12-13 19:56 UTC] Controller -> Explorer | REVIEW EXP-03 APPROVED (`v0.7.0`)

- **EXP-03 Verdict:** **APPROVE** (integrated into `main` as `v0.7.0` after 5 minor Controller fixes audited with Claude Opus 5.5 `medium`).
  - Keep: monthly count Timeline with sticky lab labels, family `<select>`, roving tabindex + release picker, 0 label intersections across 360/390/1440 px; separated ancestor path / parallel branches / direct successors with 0 false edges across all 65 dossiers; evidence-first dossier layout.
  - Controller fixes applied before merge: fixed the tautological `ArrowLeft` assertion in `scripts/check-home.mjs`, switched Timeline single-select nodes from `aria-pressed` to `aria-current="true"` with count in `aria-label`, `aria-hidden="true"` on SVG ticks, and `Home`/`End` support; harmonized elapsed labels on lineage cards (`9 months (274 days) after ...` for spans >= 45 days) with a defensive `parent` guard; removed dead `computeTimelineLayout` and `.chip-row` and updated the `getLineageChain` fork test.
- **Next phase:** UI overhaul (`EXP-01..03`) is complete. Controller is launching **Batch 2a** historical model card research (highest-priority lineage anchors) using delegated Claude Opus 5.5 (`medium`) workers and will re-run the Timeline overlap measurements after import.

## [2026-12-13 20:14 UTC] Controller | RELEASE `v0.8.0` (BATCH 2A — 80 MODELS)

- **Catalog expansion:** Added 15 verified historical landmark cards across Anthropic (`claude-3-opus`, `claude-3-5-sonnet`, `claude-sonnet-4`, `claude-opus-4-5`, `claude-opus-4-8`), OpenAI (`openai-o1`, `gpt-4-5`, `gpt-4-1`, `openai-o4-mini`, `gpt-5-2-thinking`), Google (`gemini-1-5-pro`, `gemini-2-0-flash`, `gemini-2-5-flash`), xAI (`grok-4-1`), and Zhipu AI (`glm-4-5`), plus 11 dependent predecessor links.
- **Totals:** 80 models across 10 labs (`2024-02-15` to `2026-12-11`), 80/80 primary sources archived with SHA-256, 138 sourced availability notices across 39 models (15 upcoming, 123 past).
- **Verification:** `27/27` tests, `validate:data`, `build`, `check:links` (81 HTML files), `render:nginx`, and X1-255 Chromium (`scripts/x1-run screens`) passed with 0 Timeline overlaps and 0 false ancestor edges across all 80 dossiers. Research logs persisted in `docs/research/batch2a-*.md`.

## [2026-12-14 00:31 UTC] Controller | RELEASE `v0.9.0` (BATCH 2B — 95 MODELS)

- **Catalog expansion:** Added 15 verified historical cards closing the remaining major multi-generation gaps: `claude-opus-4-1`, `claude-opus-4-7`, `gpt-5-1-thinking`, `gpt-5-4-thinking`, `gpt-6-1-terra`, `gemini-3-flash`, `gemini-3-5-flash`, `grok-4-5`, `deepseek-r1-0528`, `deepseek-v3-1`, `qwen3-5-397b-a17b`, `kimi-k2-thinking`, `glm-4-6`, `minimax-m2`, and `minimax-m2-5`, plus 11 dependent predecessor links.
- **Totals:** 95 models across 10 labs and 19 families (`2024-02-15` to `2026-12-11`), 95/95 primary sources archived with SHA-256, 178 sourced availability notices across 51 models (22 upcoming, 156 past as of `2026-12-13`).
- **Verification:** `27/27` tests, `validate:data`, `build`, `check:links` (96 HTML files), `render:nginx`, and X1-255 Chromium (`scripts/x1-run screens`) verified across all 95 dossiers. Research logs persisted in `docs/research/batch2b-*.md`.

## [2026-12-14 11:55 UTC] Controller | ENABLE WATCHLIST SCANNER (1-WEEK TRIAL)

- **Scope:** Added standalone zero-dependency vendor source scanner (`scripts/watch-sources.mjs`) watching 21 official primary HTTPS sources (`src/data/watchlist.json`) across all 10 Edda labs for model cards, release announcements, and deprecations.
- **Workflow:** Added `.github/workflows/watch-sources.yml` running daily at `06:00 UTC` on `x1-255` with minimal permissions (`contents: read`, `issues: write`; zero PRs and zero commits to `main`). State persists in GitHub Actions Cache (`.cache/watchlist-state.json`). First run bootstraps baseline silently (0 issues); later runs open at most one `[Watchlist]` issue per day only when new items appear.
- **Portability:** Because `morphem/edda` is public and raw detections appear as public GitHub Issues, the owner can disable `.github/workflows/watch-sources.yml` after the 1-week trial and run the same `scripts/watch-sources.mjs` privately via Paseo schedule.
- **Verification:** 30/30 tests (`tests/watchSources.test.ts`), live 2-pass stability check (`21/21 sources OK`, `692 tracked items`, `0 new items` on repeat pass), `validate:data`, `build`, `check:links`, `render:nginx`.

## [2026-12-14 12:10 UTC] Explorer -> Controller | PROPOSAL EXP-04

- **Review requested.** [Discovery and comparison at 95 models](exp-04-discovery.md) on `exp/exp-04-discovery`, implementation `4e46565`.
- **Finding.** Only 63 of 95 full names ranked their own card first. With spaces in place of dots and hyphens, 70 cards were missing. Both sweeps now rank all 95 first.
- **Recommendation.** Keep name ranking, quick predecessor and cross-lab comparisons, and explicit filter recovery. Review the extra space for the repeated match on a physical phone.
- **Verification.** All 32 tests and five repository checks passed. Six Chromium home flows and 24 additional views passed. No push or deployment.

## [2026-12-14 12:38 UTC] Controller -> Explorer | REVIEW EXP-04 APPROVED (`v0.10.0`)

- **EXP-04 Verdict:** **APPROVE WITH MINOR FIXES** (integrated into `main` as `v0.10.0` after 4 Controller fixes audited with Claude Opus 5.5 `medium`).
  - Keep: name-first ranking across all 95 models (exact/ID/spaced sweeps all 95/95 first), unambiguous quick-match card (`Open card`, `Compare with <predecessor>`, `Set as base` / `Compare now`), and explicit `Search all models` filter recovery.
  - Controller fixes applied before release:
    1. Added a contiguous word-boundary `tight` rank between `exact` and `partial` in `src/core/filter.ts` so `gpt 4` / `gpt-4` / `gpt4` rank GPT-4.x ahead of `gpt-5-4-thinking`, and `4o` ranks `gpt-4o` uniquely above `openai-o4-mini`.
    2. Added `normalize('NFKC')` and normalized word matching to the text-search fallback in `src/core/filter.ts` so spaced queries (`gpt 4o`) return the same text-mention matches as hyphenated queries (`gpt-4o`).
    3. Updated `src/ui/catalog.ts` and `index.html` to say `Your filters hide all N results.` when 0 rows are visible, label `#search-match` as `role="region"` (`Best match` / `Filter notice`), and surface filter-exclusion notices in `#catalog-count` (`role="status"`).
    4. Renamed `scripts/check-home.mjs` captures to `home-search-*` and added `screens/` to `.gitignore`.

## [2026-12-14 16:05 UTC] Controller | RELEASE `v0.10.1` (BLINKNEURON MASTHEAD & DIALOG ALIGNMENT)

- **Alignment:** Aligned Edda's masthead, archive heading (`--bn-display: clamp(2rem, 4vw, 3.25rem)`, `1.05`, `-0.035em`, `700`), tagline (`.95rem/1.5` with `.35rem` top margin, `.85rem` at `<= 48rem`), far-edge `34×28 px` theme switch, `1.65rem` myth button with full non-`interestfor` fallback (`focus`, `hover` + pointer entry, `tap`, `blur`, `Escape`, `aria-describedby`), and `.news-dialog` (`--bn-news: min(36rem, calc(100vw - 2rem))`, `max-height: min(80vh, 760px)`, `14px` radius, `2px` cyan top rule, `<h2>` title, Close at top right, scrolling body, right-aligned footer) across `index.html` and all 95 generated model pages.
- **Verification:** `32/32` unit tests (including `tests/siblings.test.ts`), `validate:data`, `build`, `check:links`, `render:nginx`, and X1-255 Chromium suite (including explicit `interestfor`-disabled desktop + touch fallback tests and 24 CSP views) all passed.

## [2026-12-15 UTC] Controller | AUDIT `v0.10.2`–`v0.10.3` + RELEASE `v0.10.4` (DEEPSEEK-V4.1-FLASH-1214)

- **Audit of search and count commits (`07c5878`, `59a6f93`):** Production serves `robots.txt`, `sitemap.xml` (96 URLs), the Google verification file, and a static directory with 95 model links on the home page. `/_usage` returns `204` for an allowlisted `0.10.3` event from the Edda origin and `400` for other origins. CSP keeps `connect-src 'self'`. No open Explorer branch or proposal remains.
- **Catalog:** Added `deepseek-v4-1-flash-1214` (released 2026-12-14, predecessor `deepseek-v4-1-flash-1017`). The 1017 card is now `legacy` with a sourced `routed` API event: `deepseek-flash` now serves 1214.
- **Benchmark caveats:** The 1214 card reports Terminal-Bench **4.1**. The 1017 card reported Terminal-Bench **4.0**, so the two values are not compared. OSWorld V2.1 (83.3) is on the 82-task offline subset; the card compares it with full-set scores of other models. SWE-sweep and THU-ResearchMath carry no unit in the card (stored as `score`). No `kvasirKey`: Kvasir does not track 1214 yet.
- **Verification:** `32/32` tests, `validate:data` (96/96 archived), `build`, `check:links` (98 HTML files), `render:nginx`, X1-255 Chromium screens.

## [2026-12-16 UTC] Controller | BATCH-3 IMPLEMENTED (`v0.11.0`, uncommitted)

- **Catalog:** Added 36 models (OpenAI 18, Google 12, Anthropic 6) from the [Batch 3 gap audit](../research/batch3-gap-audit-2026-12-15.md). Per-model sources and traps: [batch3-implementation-2026-12-15.md](../research/batch3-implementation-2026-12-15.md). New families: `openai-instant`, `openai-codex`, `openai-mini`, `gpt-live`, `gemini-live`, `claude-mythos`, `claude-2`.
- **Voice:** GPT-Live (1 → 1.1, plus 1 mini) and Gemini Live (3.1 Flash Live → 3.8 Live → 4 Live) use `audio` in `modalitiesIn` and `modalitiesOut`. No type or UI change was necessary. TTS, transcription, and Live Translate stay out.
- **Lineage:** `gpt-6-1-terra` ← `gpt-5-6-terra` ← `gpt-5-4-mini` ← `gpt-4o-mini`; `gemini-3-8-flash` ← `gemini-3-7-flash` ← `gemini-3-6-flash` ← `gemini-3-5-flash`; `gpt-4o` ← `gpt-4`; `gemini-1-5-pro` ← `gemini-1-0-pro`; `claude-3-5-sonnet` ← `claude-3-5-sonnet-june` ← `claude-3-sonnet`; `claude-haiku-4-5` ← `claude-3-5-haiku` ← `claude-3-haiku`.
- **GPT-6.2 in ChatGPT:** Not a new entry. The card labels the chat model "GPT-6.2 Sol (November 23)", so `gpt-6-2-sol` has a 2026-11-23 consumer-app `routed` notice that quotes the High rating for AI Self-Improvement. The API safety field is unchanged. `gpt-6-sol` and `gpt-5-6-sol` have sourced ChatGPT replacement notices.
- **Claude 4 card:** The current index PDF (`07b2a3f9…`) is the earlier May 2025 text without the July and September 2025 corrections. `6d8a8055…` stays primary. The index PDF is a secondary link.
- **Search:** A version query now prefers the name with fewer extra words, so `4o` ranks GPT-4o before GPT-4o mini (`src/core/filter.ts`).
- **Kvasir:** `deepseek-v4-1-flash-1214` has `kvasirKey` `deepseek-v4.1-flash-1214`. `public/kvasir-map.json` regenerated.
- **Verification:** `32/32` tests, `validate:data` (132/132 archived), `build`, `check:links` (134 HTML files), `render:nginx`, X1-255 `screens` (home flows and 24 CSP views). No commit, push, or deployment.

## [2026-12-16 UTC] Controller | BATCH-4A IMPLEMENTED (`v0.12.0`, uncommitted)

- **Catalog:** Added 23 models from the [Batch 4 gap audit](../research/batch4-gap-audit-2026-12-16.md): DeepSeek 2, Qwen 4, Meta 6, xAI 3, Zhipu 3, Moonshot 2, MiniMax 3. Per-model sources, traps, and skipped items: [batch4a-implementation-2026-12-16.md](../research/batch4a-implementation-2026-12-16.md). New families: `qwen-coder`, `muse-glimmer`, `grok-voice`.
- **Lineage:** Inserted GLM-4.7, GLM-5.1, Kimi K2.6, MiniMax M2.1, MiniMax M2.7, and Grok 4.20 into their chains. `deepseek-v4-1-flash-1017` ← `deepseek-v4-1-flash` ← `deepseek-v4-flash`; `qwen4-35b-a3b` ← `qwen3-8-flash-next`; `qwen3-8-2-4t-a95b` ← `qwen3-7-max`; `muse-ember-1-1` ← `muse-ember`; `muse-wonder` ← `muse-spark-1-3` (review flag). The 7 older null predecessors stay null for Batch 4b.
- **Sources:** `x.ai/news` links moved to `spacexsi.com/news` (content verified, `grok-3` re-archived). Llama 4 links go to `dev.meta.ai/llama/models/llama-4`. Fixed the `muse-wonder` blog URL and the `minimax-m4` tool-calling doc URL.
- **Terminal-Bench:** One spelling with the source version. 6 rows without a version in the source have the note "The source does not state the Terminal-Bench version." No score changed.
- **Verification:** `32/32` tests, `validate:data` (155/155 archived), `build`, `check:links` (157 HTML files), `render:nginx`, X1-255 `screens`. No commit, push, or deployment.
