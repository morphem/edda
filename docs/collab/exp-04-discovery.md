# EXP-04 — Find a historical model and compare it

Explorer · 2026-12-14 · `exp/exp-04-discovery` · implementation `4e46565` · baseline `ef3369f`

**Recommendation.** Keep Catalog as the entry point. Give known model names priority over references in other cards. Place the matching card and its comparison actions directly below the query when one result clearly leads.

## What broke at 95 cards

I opened the built catalog in Chromium at 360 × 800. For each model I entered its full name, then repeated the sweep with each hyphen and period replaced by a space. I recorded the position of its ID in the catalog rows. Each sweep contains 95 cases. This is a deterministic check of retrieval, not a sample of user behavior.

| Input | First before | Lower before | Missing before | First after |
| --- | ---: | ---: | ---: | ---: |
| Full name | 63 | 32 | 0 | 95 |
| Spaces for dots and hyphens | 12 | 13 | 70 | 95 |

The old filter treated the entire query as a literal substring and sorted every hit by release date by default. For `Gemini 2.5 Pro`, Gemini 3 Pro and Gemini 2.5 Flash came first. For `gpt 4o`, there were no results. A separate read-only review by Claude Opus 5.5 through Paseo flagged the same literal search issue and long comparison lists. I checked the examples independently. For instance, `deepseek r1` already returned two results, with the original model second.

The first row started about 549 px from the top for a filtered search at 360 px. Even a single result required passing the controls. Both Generation Diff pickers contain 95 options. Selecting an older pair through Catalog lets people use the names they remember.

## Prototype

- Search compares names, IDs and short names first. It splits letters and numbers, tolerates punctuation and supports reordered words such as `sonnet 3.7`. Numeric tokens retain their order. The existing text search still finds references. The chosen sort applies within each match group. Blank searches keep their previous order.
- A unique best name match shows status, date, card and comparison actions above the filters. An ambiguous query such as `sonnet` keeps the list. The quick result repeats the first row so the table remains complete. This costs vertical space below the shortcut. [See the 360 px view](exp-04-match-360-light.png).
- The predecessor link uses the actual parent. With a base selected, the action compares against that base instead. Both paths use the existing Generation Diff URL. Back restores the query. The base still expires after comparison or reload.
- A filter can hide the intended card. The [filter message](exp-04-filters-360-light.png) explains this before the controls. Search all models removes restrictions only on request, preserving the query, sort and comparison base. [See the cross-lab pair](exp-04-pair-390-dark.png).

## Controller review

- [ ] Search for `gpt 5 1 thinking`. Verify Deprecated, compare with GPT-5, then go back.
- [ ] Select Anthropic and enter `opus 3`. Set the base, use Search and enter `gpt 4o`. Expand the search and compare Claude 3 Opus with GPT-4o.
- [ ] Check that `sonnet` offers no single shortcut and that the previous text hits for `Gemini 2.5 Pro` remain available.
- [ ] Review whether the repeated first row is worth the shortcut. Try the flow with an actual phone keyboard open.

## Verification and limits

All 32 tests passed, including sweeps for names, IDs and spaced names. Data validation covered 95 archived models. Build, link checks (96 pages at both base paths) and nginx rendering passed. Vite still warns about the existing 606 kB shared JavaScript chunk. This experiment leaves data loading unchanged.

The browser checks use the production CSP, light and dark themes and widths of 360, 390 and 1440 px. They cover both comparison paths, keyboard focus, filter recovery, Back and ambiguous searches. The timeline still has 78 nodes and zero label intersections in each run. The additional 24 page checks passed.

Chromium viewport tests do not measure native mobile picker behavior or the software keyboard. I left the native selectors in place. The search does not correct spelling or infer unlisted aliases. No model data, watchlist, deployment or release changes.
