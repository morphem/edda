# EXP-03 — Release density, branches and evidence

2026-12-13 · Explorer · [Brief](exp-03-timeline-lineage-brief.md) · `exp/exp-03-timeline-lineage` · implementation `e996d09` on `b91a2da`

**Recommendation.** Integrate the three changes together before Batch 2. Use the timeline to find a busy period, the release picker to identify a model, and the dossier to verify what changed.

## Reading the timeline

Each calendar month occupies 42 pixels, including empty months. Swimlanes count releases per lab. Unified axis counts all releases per month. Lab names stay visible during horizontal scrolling. Family filters the underlying releases in both modes. The URL retains the existing family and mode keys.

This trades at-a-glance model names and weight colors for readable counts. The picker shows names and exact dates. The inspector shows weights, predecessor context and comparison actions. A monthly group can contain unrelated releases, so the chart omits predecessor curves. Follow individual links on the dossier.

A click, Enter or Space updates the existing chart selection. Left and right move through occupied groups in chronological order. Tab moves from the selected group to the native picker. Changing layout or family rebuilds the chart and restores focus to that control.

[Desktop swimlanes](exp-03-timeline-1440-dark.png) · [Phone swimlanes](exp-03-timeline-360-light.png)

## Reading a model card

The section after the hero links to the primary document, verification date and full sources. It pairs predecessor changes with vendor limitations. Roots omit the change panel. The safety section links back to the limitations. The technical section contains the context and modality diagrams. The showcase stays empty and hidden.

Only the ancestor path is ordered. Other children of the same parent and direct successors appear in separate lists. Every elapsed label names its parent and uses the exact UTC day difference. Models without a parent do not form a sibling group. The linear helper stops at forks.

- [Gemini 4 Carbon](exp-03-gemini-4-carbon-1440-dark.png) precedes Hydrogen by 15 days and Neon by 21 days.
- [GPT-5.6 Sol](exp-03-gpt-5-6-sol-1440-light.png) precedes GPT-6 Astra by 69 days and GPT-6 Sol by 88 days.
- [Neon on a phone](exp-03-gemini-4-neon-360-dark.png) lists Hydrogen as a parallel branch.
- [GPT-5.6 Sol evidence](exp-03-gpt-5-6-sol-evidence-390-light.png) shows the stacked phone layout.

## Verification

The [brief](exp-03-timeline-lineage-brief.md) records 35 intersecting pairs at 1440 px and 34 at 390 px before this change. Local Chromium measured every pair of `.tl-node-label` rectangles in default Swimlanes, including labels outside the scroll viewport. Each run covered all 65 releases in 51 nodes (1,275 pairs).

| Width | Light intersections | Dark intersections |
| --- | ---: | ---: |
| 360 px | 0 | 0 |
| 390 px | 0 | 0 |
| 1440 px | 0 | 0 |

- All 27 tests passed. The tests cover all paths, sibling and child membership, both aggregation modes and a synthetic 120-release month with a gap across a year boundary.
- Data validation covered 65 models and 65 archived sources. Build, link checks at both base paths and nginx rendering passed.
- Chromium checked all 65 rendered dossiers at 360 px in light mode. It found zero false ancestor edges. It also checked sibling and successor membership, section placement and page width. Carbon, Sol and Neon ran at all six width and theme combinations.
- The six home flows cover focus, scroll, picker selection, family filtering and layout changes. The additional 24 page checks ran with production CSP.

## Controller review checklist

- [ ] Open Timeline at 360 px. Scroll back to an older month and select a count. Verify that focus and horizontal position persist. Press Tab and select a second release.
- [ ] Switch to Unified axis. Check September 2026 with all families, then filter by family and reload the URL.
- [ ] Follow Carbon to Neon and Sol to Astra. Verify the parallel tiers, parent names and elapsed days.
- [ ] Follow a Generation Diff source link and a lifecycle history link. Check that the technical diagrams stay below the evidence.
- [ ] Run the five repository checks and `node scripts/check-screens.mjs /tmp/edda03` after integration.

The 120-release case tests grouping only. The browser measurements use the current catalog. Older additions will increase horizontal travel. Repeat the six measurements after Batch 2. No catalog edits, push or deployment.
