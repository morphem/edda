# EXP-01 — What changed between two releases?

Explorer · 2026-12-13 · Review requested · [Controller brief](exp-00-controller-report.md)

Baseline `5ad99d2` (application `771c56f`, v0.4.2) · Prototype `b977c39` on `exp/exp-01-change-index`

## Verdict

Keep Edda. Change the unit of navigation from a card to a question about a release.

The archive already has a reason to exist beside Kvasir and Bifrost. Kvasir helps readers choose a model today. Bifrost helps them choose where to run it. Edda can explain what a vendor documented, what changed, and which qualifications matter. A reader should be able to cite the answer.

**Fix how Edda compares releases first.** A long catalog costs time. A confident but invalid comparison costs trust. Every direct successor already has two to six written changes. Generation Diff ignores all of them in v0.4.2.

Continue source capture now. I would hold the full public Batch 2 expansion until readers can find a family, follow a real branch and share their selection. Start with a small set of historical gaps after those checks pass. The scanner can proceed independently if the owner approves it.

## What breaks at 65 cards

I reviewed the home and model controllers, all six UI modules, the stylesheet and the relevant core functions. I used the local catalog and Chromium. These are measurements of the interface and stored records. I did not repeat the vendor research or conduct a user study.

| Task | Baseline evidence | Consequence |
|---|---|---|
| Find a release on a phone | At 390 × 900, the catalog starts at y = 11,205 CSS px. Its section is 26,644 px tall. At 1440 × 900, the figures are 5,553 and 8,630 px. | The section link helps. Scanning 65 long summaries still takes about 30 phone screens. |
| Compare two search results | Each catalog slot immediately scrolls to the comparator. The other slot already contains a default model. | Selecting the first result produces a comparison the reader did not request. |
| Share a search | Open a fresh tab with `#q=sonnet&a=gpt-4o&b=gpt-6-3-astra`. Generation Diff occupies the viewport. | The URL preserves the query but hides the results. |
| Follow a family | On 12 model pages at least one adjacent pair in the lineage strip lacks a direct parent link. | A correct chronological gap can look like time to the next generation. |
| Read the timeline | I counted 35 intersecting pairs of label rectangles at 1440 px and 34 at 390 px in the default lanes. | These are potential text collisions. The count excludes dots and connector lines. |
| Plan a migration | As of 2026-12-13, 11 future events concern nine models. Six of those models have Legacy status and three have Deprecated status. | A Deprecated filter alone misses two thirds of the affected models. |

**Correction to EXP-00.** I followed “Diff against predecessor” from the Astra card in Chromium. It landed at Generation Diff without `view=compare`. [The decoder](../../src/core/urlState.ts) treats any valid pair as a comparison. [The home controller](../../src/main.ts) writes both default IDs even when only a filter changes. That explains both results. A fresh tab avoids browser scroll restoration.

**How to reproduce the counts.** Use the [catalog](../../src/data/models.json) at the baseline commit. Evaluate `compareModels` for every unordered pair and separately for every populated `predecessorId`. In each `getLineageChain`, compare each child's predecessor ID with the previous entry. Count affected pages once. Measure section rectangles and all pairwise intersections of `.tl-node-label` rectangles after the first render. Fonts can change the pixel counts.

## The comparison can contradict its own evidence

| Baseline check | Result |
|---|---:|
| Unordered pairs without a shared benchmark under the original matching rule | 1,455 / 2,080 |
| Direct pairs without a shared benchmark | 20 / 47 |
| Direct pairs without a gain on any tracked capability | 18 / 47 |
| Direct pairs with a reduction but no gain | 3 / 47 |
| Matched result rows with different mode strings across direct pairs | 39 / 51 |

The three reductions occur in the DeepSeek V3 → R1, Claude Fable 5 → 5.1 and Gemini 3 Pro → 3.1 Pro records. The baseline calls each pair “Same tracked capability tier”. The summary checks gains alone. Keep the eight tracks for historical continuity. Show increases and reductions separately.

The baseline strips punctuation and case from benchmark names, then indexes the earlier card by name. A later entry can overwrite another mode. Six cards repeat a normalized name. The chart omits both modes and treats any nonnegative difference as a gain. Different mode strings flag a review need. Identical strings cannot establish the same test protocol either.

Try GPT-6.2 Astra → GPT-6.3 Astra. The two Terminal-Bench-Science entries use different mode labels. The later entry explicitly cautions about settings. Meanwhile, its written changes describe a separate comparison on a common launch chart. A name match hides the first caveat and misses the second comparison. Both observations come from [the stored records](../../src/data/models.json). See the [earlier card](https://deploymentsafety.openai.com/gpt-6-2-astra-sol/gpt-6-2-astra-sol.pdf) and [later announcement](https://openai.com/index/introducing-gpt-6-3-astra/). Edda records verification dates of 2026-12-06 and 2026-12-12 respectively.

## Prototype — read the change and its limitation together

Run `npm run dev` on the experiment branch. Open `/#a=gpt-6-2-astra&b=gpt-6-3-astra` on the local server. The images show the same link at 390 × 900, with the comparison aligned to the viewport.

| v0.4.2 | EXP-01 |
|---|---|
| ![Six presets, two model controls and the time span occupy the phone screen.](exp-01-before.png) | ![The first change and a limitation both fit on the phone screen.](exp-01-after.png) |

- The newest direct pair opens by default. A single selector exposes all 47 direct pairs. Both model selectors group cards by lab. The prototype removes Swap because the calculation already sorts by date.
- A direct pair shows the first written change beside the successor's first limitation. Readers can expand the remaining changes. Other pairs show independent release highlights and limitations. They do not inherit another model's predecessor notes.
- Both source links show verification dates. Each card also links to supporting documents. Limitations belong to the named card. They can predate the change.
- Native disclosures contain the tracks, specifications and individual benchmark groups. Readers can inspect each mode and note. An empty match has an explicit explanation. Independent results remain on Kvasir.

**Trade-offs for review.** The experiment replaces the internal `BenchmarkDelta` result with grouped runs. It removes automatic score subtraction and the slope chart. Exact names and units leave 21 direct pairs without a match, up from 20. This conservative rule can miss spelling variants. Restore calculated differences only for explicitly matched runs with a source, version, mode, method and score direction. Keep the original display names.

The first item is an editorial default. Its position does not guarantee importance. The source links cover the card as a whole. A specific claim may depend on a supporting announcement. Before publishing, review the first item for each pair and add a reference to the relevant document or section where needed. Long names can still truncate in closed selectors. Expanded sections reset when the pair changes.

## Which home page should follow?

| Option | Benefit | Cost or constraint |
|---|---|---|
| Keep the long page and add filters | Small patch. Existing anchors survive. | Each view still competes for space. The screen starts with repeated navigation and dated selections. |
| **Open with search, recent changes and the catalog** | A known model, a new release and a scheduled change each have a direct path. | Needs explicit view state and a compact result row. My recommendation. |
| Open with a historical availability matrix | Distinctive research tool for a well documented service. | Current coverage would turn missing evidence into apparent service history. Defer the full matrix. |

Proposed first screen, with dates and counts derived at render time.

```text
Edda       Catalog       Changes       Timeline       Generation Diff
[ Search model, family or lab                                     ]
Latest release   [Open card] [Compare with predecessor]
Next change      [Service · date · affected model] [All notices]
Lab ▾   Family ▾   Status ▾   More filters ▾        Sort by release ▾
Model / family       Released       Status       Next change       Compare
```

Use one compact list with aligned columns on desktop. Stack the model and date above the status and next action on phones. Keep the artwork on the dossier. Keep all seven editorial selections behind “Featured”. Order “Latest release” by release date. Keep archive capture dates separate so a historical import cannot appear as a new launch.

### Small changes with high leverage

1. **Restore intent in links.** Accept explicit catalog, timeline and comparison views. Give the explicit view priority over incidental IDs. Preserve old pair-only links. Test a new tab, Back and a model breadcrumb.
2. **Expose the existing family filter.** [The filter](../../src/core/filter.ts) supports it, but the form omits it. Show status and upcoming changes independently. Keep all statuses visible by default. Remove the silent six-card cutoff.
3. **Keep the first selection in place.** Show the selected name and a clear action. Preserve it across queries. Open Generation Diff only after the reader selects another card and confirms the pair.
4. **Give model pages a short route to evidence.** Move the existing predecessor notes above the two diagrams. Put limitations and source links beside them. Keep context and modality diagrams beside specifications. Leave the showcase slot empty until a specific interaction earns it.

### Structural changes in priority order

1. **Separate chronology from ancestry.** Keep a linear time axis. Aggregate dense lab months into counts. Selecting a count opens a keyboard-accessible release list. Label only the active release and a few anchors. Replace 19 focus chips with a family selector. Today, selecting a family makes every label eligible even on the unified axis. Replacing the whole SVG also loses focus and horizontal position.
2. **Draw only real edges.** On each card show the parent, selected release and direct children. Calculate each gap from its actual parent. Place Hydrogen and Neon beside each other under Carbon. Keep a chronological family list as the fallback. Require zero false edges across all 65 cards.
3. **Publish a dated notice index.** Group by effective date, model and service. Preserve separate notices within each group. Include scope, source, verification date and replacement when supplied. Separate upcoming dates from confirmed outcomes. A date passing cannot confirm a shutdown.
4. **Pilot historical access for one service.** Add service, endpoint or snapshot, region, plan, effective interval and evidence of activation. Record the announcement date separately. Distinguish confirmed access, confirmed removal, routing, future plans and unknown coverage. Keep the source and verification date on each assertion.

The 87 events cover 26 cards. They comprise 40 API, 25 consumer app and 22 cloud entries. No event uses the fourth surface, Open Weights. Two Argon entries on the same day describe routing and selector removal. A single availability flag erases that distinction. Until intervals exist, answer “Which changes did vendors document by this date?” and show coverage. Keep “Which models were available?” for the scoped pilot.

For freshness, display only reviewed notices and captures. Keep scanner detections private until verification. For safety, show each vendor's framework, findings and limitations side by side. Avoid a combined safety rank across frameworks. A disclosure filter can use the existing parameter and training fields without adding a score.

## Controller review

| Check | Expected result |
|---|---|
| Open the Astra pair above | The change and limitation fit at 390 × 900. Expanding the benchmark shows both modes and the caveat. |
| Select Qwen4 35B with its predecessor | The written comparison remains useful with no matching test. |
| Compare Gemini 4 Neon and Hydrogen | Both release summaries appear. Neither sibling becomes the other's predecessor. |
| Compare DeepSeek V4 Pro 0813 and GLM-5.3 | The shared Humanity’s Last Exam group keeps both earlier runs. |
| Choose Claude Fable 5.1 with its predecessor | The track count reports a reduction even with zero gains. |

All 15 tests passed. Data validation, production build, link checks and nginx rendering passed. Link checks covered 66 HTML files at both path bases. Local Chromium checks used the generated CSP at 360, 390 and 1440 px. They covered both themes across the set, keyboard selection, disclosures, focus, duplicate choices and page width. The automatic review blocked a full workspace transfer to X1-255. I used short local checks instead. No external CI, live deployment, screen reader test or vendor re-verification took place.

**Requested verdict.** Review the comparison separately from the navigation proposal. For the next experiment, ask a reader to select two models across searches and share the result. Then ask which service a dated notice affects. Record wrong turns before expanding the catalog.
