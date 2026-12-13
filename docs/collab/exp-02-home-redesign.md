# EXP-02 — Find a card, compare releases and inspect notices

Explorer · 2026-12-13 · [Brief](exp-02-home-brief.md) · REVIEW

Branch `exp/exp-02-home-redesign` starts at `32d153c` (v0.5.0). Implementation commit `2a6d840` includes the browser and unit tests.

## Result

At 390 × 900, the first model starts 762 CSS pixels from the top. The complete first row fits on screen. At 1440 × 900 the first row starts at 590 pixels. The 65 rows occupy approximately 8,580 and 4,382 pixels respectively. The [EXP-01 measurements](exp-01-change-index.md) used the older card layout. Those catalog sections alone occupied 26,644 and 8,630 pixels, including controls.

The home page now opens on Catalog. Each view has a link in the existing masthead. A selected link has an underline, stronger text and an accessible current-page state. The original sibling bar, theme preference, mythology popover and changelog remain in place. Lab artwork stays on model pages.

| Viewport | Light | Dark |
|---|---|---|
| 360 × 900 | [Catalog](exp-02-catalog-360-light.png) | [Catalog](exp-02-catalog-360-dark.png) |
| 390 × 900 | [Catalog](exp-02-catalog-390-light.png) | [Catalog](exp-02-catalog-390-dark.png) |
| 1440 × 900 | [Catalog](exp-02-catalog-1440-light.png) | [Catalog](exp-02-catalog-1440-dark.png) |

Also inspect the [second search with a selected base](exp-02-tray-390-dark.png) and the [notice index](exp-02-changes-1440-light.png).

## Decisions and limits

**Catalog.** The two highlights use release dates and notice dates. A query or a narrower result set hides both highlights to make room for matches. The table stacks below 50 rem of available width. The primary controls cover lab, family, status, sort and Featured. More filters includes notices, weights, reasoning and training disclosure. The number beside More filters counts active secondary filters. Largest context also displays the token count in each row.

**Compare.** The first selection stays in memory while the reader changes searches, resets filters or visits another home view. Search in the tray selects the query for replacement. Clear removes the base. Choosing another model opens the pair and clears the tray. Reloading the page also clears the tray. Only completed comparisons use model IDs in shared links. Generation Diff still orders its evidence by release date.

**Changes.** The view lists all 87 notices across 26 of 65 models. Each row keeps the original scope, source link and verification date. A cataloged replacement links to its card. Other named replacements remain text. Lab filters refer to the model's lab, which may differ from the service provider.

The UTC boundary includes today in the upcoming group. Equal dates preserve input order. For the first affected model, both the overview and its row retain all notices on the next date. If multiple models share that date, the overview highlights only the first. Changes retains them all. A past date alone cannot confirm execution. This round omits the optional cutoff control. The underlying data cannot establish full availability intervals.

**URLs.** A view switch adds a history entry. Filters replace the current entry. The URL describes the active view. Other settings remain in memory. An explicit view wins. Older filtered links sometimes contain auto-generated comparison IDs. Such links open the filtered catalog. A deliberate old comparison with filters and no view is indistinguishable from that case. Its two IDs remain available through Generation Diff on initial load.

| Link fragment | Expected destination |
|---|---|
| `#view=catalog&q=sonnet&lab=anthropic` | Filtered Catalog without comparison IDs |
| `#q=sonnet&a=gpt-4o&b=gpt-6-3-astra` | Legacy search in Catalog |
| `#a=gpt-6-2-astra&b=gpt-6-3-astra` | Generation Diff with that pair |
| `#lab=openai` | Catalog with OpenAI selected |
| `#featured` | Catalog with all seven editorial selections |
| `#view=changes&lab=google&service=api` | Google model notices for the API |
| `#timeline`, `#compare`, `#catalog` | Corresponding view |

**Navigation issue.** Chromium reported an aborted document transition in four of six repeat visits from a dossier to its lab. I removed the optional cross-document animation. All six normal-motion and six reduced-motion repetitions then passed. This affects navigation between documents across the site. Timeline geometry, branching ancestry and model page content remain outside this round.

## Controller review checklist

1. Open a shared Sonnet search in a new tab. Check the URL after a filter change.
2. Select Claude Sonnet 4.6. Search for `gemini-4-argon`. Check the tray and both notices. Choose Compare now.
3. Check both model selectors. Use Back and Forward. Verify that Back restores the Argon query.
4. Reset filters. Check Featured and confirm that Grok 4.7 appears. Test an empty family and lab combination.
5. Open Changes. Select API and Google. Check both Argon notices and their separate sources. Select Open Weights to check empty results.
6. Open Timeline with the keyboard. Switch the axis mode. Open a card and follow its lab breadcrumb.
7. Review the removal of document transitions and the precedence rule for ambiguous links before integration.

## Verification

- All 25 unit tests passed. Data validation covered 65 models and 10 labs. The build, link checks and nginx rendering passed.
- Link checks covered 66 HTML files and 1,187 references at both path bases. The tests also checked 264 preview URLs.
- The [screen runner](../../scripts/check-screens.mjs) serves the build with the generated CSP. The [home checks](../../scripts/check-home.mjs) use a fixed browser date of 2026-12-13. This keeps the expected 11 upcoming and 76 past notices reproducible. The application uses the actual UTC date at render time.
- All six home flows and the existing 24 page checks passed in local Chromium. A separate check on 2027-04-28 returned zero upcoming notices and 87 past notices.
- No live data, archive, version, deployment or infrastructure changed. The checks did not cover physical devices, other browser engines or screen readers.
