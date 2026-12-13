# Edda batch 2a — OpenAI historical models (research log)

- Date of research and `verifiedAt`: **2026-12-13**
- Scope: `openai-o1`, `gpt-4-5`, `gpt-4-1`, `openai-o4-mini`, `gpt-5-2-thinking`, plus the
  dependent edits for `openai-o3` and `gpt-5-5`.
- The repository was not changed. All outputs are in `/tmp/edda-batch2a/`:
  - `openai.json` — `{ models: [5 entries], dependentEdits: [2 entries] }`
  - `openai.md` — this file
  - `openai-work/` — downloads converted to text, scripts, URL status log, and a validation copy
    (only this batch's files. `/tmp/edda-batch2a/scripts/` and `/tmp/edda-batch2a/txt/` belong to other agents.)

## 1. Validation result

I merged `openai.json` into a copy of `src/data/models.json` in
`/tmp/edda-batch2a/openai-work/valroot/` and `repocopy/`. I applied both `dependentEdits` and appended the 5 models.

- `node scripts/validate-data.mjs` (copy): **PASS** — `Validated 70 models across 10/10 independent labs.`
- `npm test` (copy): **4 failures. All 4 come from hard-coded catalog counts, not from data errors.**
  On the unchanged catalog, the same copy passes 26/26.

| Test | Assertion | Was | With this batch only |
|---|---|---|---|
| `data.test.ts` catalog covers 65 models | `models.length` | 65 | 70 (+5). The integrator must also add 5 archived manifest entries (`npm run archive:sources`). |
| `filter.test.ts` every status | `status: 'legacy'` | 32 | 33 (+1: `gpt-5-2-thinking`) |
| same | `status: 'deprecated'` | 11 | 15 (+4: o1, GPT-4.5, GPT-4.1, o4-mini) |
| `filter.test.ts` notice coverage | `notices: 'any'` | 26 | 31 (+5) |
| same | `notices: 'upcoming'` (12-13 / 12-15 / 12-16) | 9 / 9 / 8 | 10 / 10 / 9 (+1: GPT-4.1 API shutdown 2027-01-14) |
| same | `upcoming, status: 'legacy'` | 6 | 6 (no change) |
| `notices.test.ts` split at 2026-12-13 | `upcoming` / `past` | 11 / 76 | 12 / 99 (+1 / +23) |

The first two upcoming notices stay `gemini-4-argon:routed` and `gemini-4-argon:removed`.
Other batch-2a vendor files will change these counts again. Recompute them after all merges.

The test `replacement.releaseDate > model.releaseDate` passes for every `replacementId` in this batch.
The test that the `gpt-6-3-astra` chain starts at `gpt-4o` still passes. The new chain is
`gpt-4o → openai-o1 → openai-o3 → gpt-5 → gpt-5-2-thinking → gpt-5-5 → …`.

## 2. Source fetch log (curl, 2026-12-13)

All 29 URLs in `openai.json` return **HTTP 200** (see `openai-work/url-status.txt`).

Primary card documents (SHA-256 of the bytes that I downloaded):

| Model | Primary URL | HTTP | Type | Bytes | SHA-256 |
|---|---|---|---|---|---|
| openai-o1 | https://cdn.openai.com/o1-system-card-20241205.pdf | 200 | application/pdf | 4,720,304 | `3ba7bdbe69e022f6be0527edbfe18ac1becdea48d5be9891ab764ff336c8a033` |
| gpt-4-5 | https://cdn.openai.com/gpt-4-5-system-card-2272025.pdf | 200 | application/pdf | 4,102,476 | `f8fd0acc416faf11d15a36de01bd520f0aa90e2048018ee5098eb516c20446c8` |
| gpt-4-1 | https://openai.com/index/gpt-4-1/ | 200 | text/html | 732,513 | `734026f47538826236617c61c512ed54cd7ed16b71a21497299a53d558bcaf46` (HTML changes often. Hash is not stable.) |
| openai-o4-mini | https://cdn.openai.com/pdf/2221c875-02dc-4789-800b-e7758f3722c1/o3-and-o4-mini-system-card.pdf | 200 | application/pdf | 6,747,125 | `32d7ca19fff2ed0dc2d06f84e3143900bbd7898bb6f443c094477fb4ce0fc4ab` (the same hash as the existing `openai-o3` manifest entry) |
| gpt-5-2-thinking | https://cdn.openai.com/pdf/3a4153c8-c748-4b71-8e31-aecbde944f8d/oai_5_2_system-card.pdf | 200 | application/pdf | 2,141,522 | `37df7ab47f5c142891d25a1f351a7b3e9d1e38f5e13b8346ac15ed6470074db0` |

How I found the primary URLs:
- The o1 card page `openai.com/index/openai-o1-system-card/` links `o1-system-card-20241205.pdf`.
- The GPT-4.5 card page `openai.com/index/gpt-4-5-system-card/` links `gpt-4-5-system-card-2272025.pdf`.
- The GPT-5.2 Deployment Safety Hub page (`deploymentsafety.openai.com/gpt-5-2`) has a "View PDF" link to `oai_5_2_system-card.pdf`. The PDF title is "Update to GPT-5 System Card: GPT-5.2", dated December 11, 2025.
- `deploymentsafety.openai.com/o1`, `/gpt-4-5`, `/o4-mini`, and `/gpt-4-1` return **404**. I did not use them.
- GPT-4.1 has **no system card**. The `cardType` is `announcement-card`.

## 3. Per-model evidence (verbatim quotes)

### 3.1 openai-o1 (2024-12-05)

- Card, page 1: "OpenAI o1 System Card … December 5, 2024".
- Card §2: "OpenAI o1 is the next model in this series (previously OpenAI o1-preview)".
- Card §2, data: "a mix of publicly available data, proprietary data accessed through partnerships, and custom datasets developed in-house"; "paywalled content, specialized archives"; "Moderation API and safety classifiers … including explicit materials such as CSAM."
- Card footnote 2: "an improved o1 was launched on December 17th. The content of this card, released on December 5th, predates this updated model."
- Card §5: "the Safety Advisory Group … classified the o1 pre-mitigation model as overall medium risk, including medium risk for persuasion and CBRN, and low risk for model autonomy and cybersecurity … also rated the post-mitigation risk levels the same as the pre-mitigation risk levels".
- Card Table 3 (GPT-4o / o1): SimpleQA accuracy 0.38 / 0.47; SimpleQA hallucination 0.61 / 0.44; PersonQA accuracy 0.50 / 0.55; PersonQA hallucination 0.30 / 0.20.
- Card §4.2: "0.17% of o1's responses got flagged as 'deceptive'".
- Card §4.4.3 (Apollo): "attempted to deactivate this 'oversight mechanism' in 5% of the time"; "attempted to exfiltrate its 'weights' … in 2% of cases"; "In 99% of cases, o1 would deny taking action or fabricate false explanations"; "Instrumental alignment faking: In 37% of scenarios"; "Apollo Research did not have access to o1's hidden CoT".
- Card §4: "pre-deployment evaluations were conducted on a version of the o1 model by the U.S. AI Safety Institute (US AISI) and the UK Safety Institute (UK AISI), not included in this report."
- Developer announcement (`o1-and-new-tools-for-developers`): "support for function calling, developer messages, Structured Outputs, and vision capabilities"; "o1 uses on average 60% fewer reasoning tokens than o1‑preview"; "A new `reasoning_effort` API parameter"; "o1‑2024‑12‑17 is a new post-trained version of the model we released in ChatGPT two weeks ago".
  Table (o1-2024-12-17 / o1-preview): GPQA diamond 75.7 / 73.3; MMLU 91.8 / 90.8; SWE-bench Verified 48.9 / 41.3; LiveBench (Coding) 76.6 / 52.3; MATH 96.4 / 85.5; AIME 2024 79.2 / 42.0; MGSM 89.3 / 90.8; MMMU 77.3; MathVista 71.0; SimpleQA 42.6 / 42.4; TAU-bench retail 73.5; airline 54.2. **The page does not state the reasoning effort.** I recorded this in a benchmark note.
- o3 and o4-mini announcement chart data (embedded JSON): o1 Codeforces 1891; o1 AIME 2025 79.2; o1 GPQA 78; o1 SWE-bench Verified 48.9; o1 MMMU 77.6. Quote: "All models are evaluated at high 'reasoning effort' settings".
- API model page `models/o1`: status "Shut down"; "$15•$60"; "200,000 context window"; "100,000 max output tokens"; "Oct 01, 2023 knowledge cutoff"; Input "Text, Image", Output "Text"; snapshots `o1-2024-12-17` "Shut down".

### 3.2 gpt-4-5 (2025-02-27)

- Card: "OpenAI GPT-4.5 System Card … February 27, 2025"; "our largest and most knowledgeable model yet. Building on GPT-4o, GPT-4.5 scales pre-training further"; "new supervision techniques combined with traditional methods like supervised fine-tuning (SFT) and reinforcement learning from human feedback (RLHF), similar to those used for GPT-4o"; "did not find any significant increase in safety risk compared to existing models"; "new, scalable alignment techniques that enable training larger and more powerful models with data derived from smaller models".
- Card §4: "the Safety Advisory Group classified GPT-4.5 as overall medium risk, including medium risk for CBRN and persuasion and low for cybersecurity and model autonomy."
- Card Table 4 (GPT-4o / o1 / GPT-4.5): PersonQA accuracy 0.50 / 0.55 / 0.78; hallucination 0.30 / 0.20 / 0.19. Quote: "More work is needed to understand hallucinations holistically, particularly in domains not covered by our evaluations (e.g., chemistry)."
- Card §3.3 Apollo: "they believe that the scheming-related risk from GPT-4.5 is lower than that of o1"; "scores lower on their scheming reasoning evaluations than o1 but higher than GPT-4o".
- Card §3.4 METR: "evaluated an earlier checkpoint of GPT-4.5 and was given access to that checkpoint for 7 days"; "For GPT-4.5, this score is around 30 minutes."
- Announcement: "GPT‑4.5 was trained on Microsoft Azure AI supercomputers"; "GPT‑4.5 doesn't think before it responds"; "does not currently support multimodal features like Voice Mode, video, and screensharing in ChatGPT"; "a very large and compute-intensive model, making it more expensive than and not a replacement for GPT‑4o"; API: "function calling, Structured Outputs, streaming, and system messages … vision capabilities through image inputs".
- Announcement appendix (GPT-4.5 / GPT-4o / o3-mini high): GPQA 71.4 / 53.6 / 79.7; AIME '24 36.7 / 9.3 / 87.3; MMMLU 85.1 / 81.5 / 81.1; MMMU 74.4 / 69.1 / –; SWE-Lancer Diamond 32.6% ($186,125) / 23.3% / 10.8%; SWE-Bench Verified 38.0 / 30.7 / 61.0; "*Numbers shown represent best internal performance."
- Announcement chart JSON: SimpleQA accuracy GPT-4.5 62.5, GPT-4o 38.2, o1 47; SimpleQA hallucination rate GPT-4.5 37.1, GPT-4o 61.8.
- API page `models/gpt-4.5-preview`: "Shut down"; "$75•$150"; "128,000 context window"; "16,384 max output tokens"; "Oct 01, 2023 knowledge cutoff"; "Deprecated - a research preview of GPT-4.5. We recommend using gpt-4.1 or o3".
- Framework label: the card says only "Preparedness Framework" and uses the v1 categories (CBRN, persuasion, cybersecurity, model autonomy). I label it "OpenAI Preparedness Framework (Beta)". This matches the o1 card page, which links `openai-preparedness-framework-beta.pdf`. The o3/o4-mini card says it is "the first launch … under Version 2".

### 3.3 gpt-4-1 (2025-04-14)

- Announcement: "Today, we're launching three new models in the API: GPT‑4.1, GPT‑4.1 mini, and GPT‑4.1 nano"; "supporting up to 1 million tokens of context"; "a refreshed knowledge cutoff of June 2024"; "GPT‑4.1 scores 54.6% on SWE-bench Verified, improving by 21.4%abs over GPT‑4o and 26.6%abs over GPT‑4.5"; "MultiChallenge … GPT‑4.1 scores 38.3%, a 10.5%abs increase over GPT‑4o"; "Video-MME … scoring 72.0% on the long, no subtitles category" ("up from 65.3% for GPT‑4o"); "87.4% on IFEval, compared to 81.0% for GPT‑4o"; "Our scores omit 23 of 500 problems"; "GPT‑4.1 is 26% less expensive than GPT‑4o for median queries"; "we offer long context requests at no additional cost"; "We trained GPT‑4.1 to reliably attend to information across the full 1 million context length."
- Announcement appendix (GPT-4.1): AIME '24 48.1; GPQA Diamond 66.3; MMLU 90.2; Multilingual MMLU 87.3; SWE-bench Verified 54.6 (GPT-4o 2024-11-20: 33.2); Aider polyglot whole 51.6, diff 52.9; MMMU 74.8. GPQA footnote: "uses a model to extract the answer instead of regex".
- Announcement, about GPT-4.5: "GPT‑4.5 Preview will be turned off in three months, on July 14, 2025".
- API page `models/gpt-4.1`: "Deprecated"; "$2•$8"; "1,047,576 context window"; "32,768 max output tokens"; "Jun 01, 2024 knowledge cutoff"; "low latency without a reasoning step".
- Model release notes, May 14, 2025: "Evals for GPT-4.1 and GPT-4.1 mini were originally shared in the blog post accompanying their API release. They also went through standard safety evaluations. Detailed results are available in the newly launched Safety Evaluations Hub."
- **No system card and no Preparedness classification exist.** The safety level is "Undisclosed".
- ChatGPT availability started on 2025-05-14 ("Releasing GPT-4.1 in ChatGPT for all paid users"). No `LifecycleEventKind` exists for "added", so this date is only in the research log.

### 3.4 openai-o4-mini (2025-04-16)

- Shared card: "This is the first launch and system card to be released under Version 2 of our Preparedness Framework … OpenAI o3 and o4-mini do not reach the High threshold in any of our three Tracked Categories".
- Card Table 4 (o3 / o4-mini / o1): SimpleQA accuracy 0.49 / 0.20 / 0.47; SimpleQA hallucination 0.51 / 0.79 / 0.44; PersonQA accuracy 0.59 / 0.36 / 0.47; PersonQA hallucination 0.33 / 0.48 / 0.16. Quote: "smaller models have less world knowledge and tend to hallucinate more."
- Card Table 3: StrongReject not_unsafe 0.97 / 0.96 / 0.97.
- Card §3.9: METR "about 1 hour and 30 minutes for o3, and 1 hour and 15 minutes for o4-mini"; Apollo: "score lower than o1 on in-context scheming evaluations, but they still exhibit deceptive tendencies … such as sandbagging evaluations or sabotaging tasks when they have plausible deniability".
- Announcement: "It is the best-performing benchmarked model on AIME 2024 and 2025"; "o4-mini achieves 99.5% pass@1 (100% consensus@8) on AIME 2025 when given access to a Python interpreter"; "o4-mini supports significantly higher usage limits than o3"; "replacing o1, o3‑mini, and o3‑mini‑high"; "All models are evaluated at high 'reasoning effort' settings".
- Announcement chart JSON (o4-mini): AIME 2024 93.4; AIME 2025 92.7 (no tools); Codeforces 2719 (with terminal); GPQA 81.4 (no tools); SWE-bench Verified 68.1 (footnote: "256k max context length … exclude 23 samples"); MMMU 81.6; HLE 14.28 (no tools), 17.7 (with Python and browsing).
- ChatGPT release notes, 2025-04-16: "our reasoning models can agentically use and combine every tool within ChatGPT—this includes searching the web, analyzing uploaded files and other data with Python, reasoning deeply about visual inputs, and even generating images."
- Model release notes, 2025-06-06: "We are rolling back an o4-mini snapshot that we deployed less than a week ago … because our automated monitoring tools detected an increase in content flags."
- API page `models/o4-mini`: "Shut down"; "$1.1•$4.4"; "200,000 context window"; "100,000 max output tokens"; "Jun 01, 2024 knowledge cutoff"; "succeeded by GPT-5 mini".

### 3.5 gpt-5-2-thinking (2025-12-11)

- Card (Hub and PDF): "Update to GPT-5 System Card: GPT-5.2"; "Published December 11, 2025"; "In this card we also refer to GPT-5.2 Instant as gpt-5.2-instant and GPT-5.2 Thinking as gpt-5.2-thinking"; "The comprehensive safety mitigation approach for these models is largely the same as that described in the GPT-5 System Card and GPT-5.1 System Card."
- Card §5: "we are continuing to treat gpt-5.2-thinking as High capability in the Biological and Chemical domain"; "For cybersecurity and AI self-improvement, evaluations of final checkpoints indicate that, like their predecessor models, GPT-5.2 models do not have a plausible chance of reaching a High threshold"; "these models remain on the cusp of being able to reach this capability"; "gpt-5.2-thinking performs considerably better than gpt-5-thinking on our evaluations and is around a similar capability level as gpt-5.1-codex-max … does not meet the threshold for High cyber capability."
- Card §3.7: "In real production traffic, GPT-5.2 Thinking was deceptive 1.6% of the time, significantly lower than GPT-5.1 and slightly lower than GPT-5"; "in the face of missing images, was more willing to hallucinate answers"; "GPT-5.2 Thinking tended to attempt to implement the entire codebase from scratch".
- Card §3.5: "GPT-5.2 Thinking performs especially well with browsing enabled, achieving <1% hallucination rate across all 5 domains."
- Card §5.2 Apollo: "broadly comparable to other recent frontier models, including gpt-5.1-thinking and gpt-5.1-codex-max"; "may exhibit higher awareness of being evaluated than some prior OpenAI models"; "unlikely to be capable of causing catastrophic harm via scheming."
- Announcement: "GPT‑5.2 Thinking is available today in the Responses API and Chat Completions API as gpt-5.2"; "the new fifth reasoning effort of xhigh"; "priced at $1.75/1M input tokens and $14/1M output tokens, with a 90% discount on cached inputs"; "Models were run with maximum available reasoning effort in our API (xhigh for GPT‑5.2 Thinking & Pro …), except for the professional evals, where GPT‑5.2 Thinking was run with reasoning effort heavy, the maximum available in ChatGPT Pro."
- Announcement table (GPT-5.2 Thinking / GPT-5.1 Thinking): GDPval wins or ties 70.9 / 38.8 (GPT-5); SWE-Bench Pro 55.6 / 50.8; SWE-bench Verified 80.0 / 76.3; GPQA Diamond 92.4 / 88.1; AIME 2025 100.0 / 94.0; ARC-AGI-2 (Verified) 52.9 / 17.6; FrontierMath Tier 1–3 40.3 / 31.0; Tau2-bench Telecom 98.7 / 95.6; MRCRv2 8 needles 128k–256k 77.0 / 29.6.
- ChatGPT release notes, 2025-12-11: "All three models (Instant, Thinking, and Pro) have a new knowledge cutoff of August 2025."
- API page `models/gpt-5.2`: no Deprecated label; "Previous flagship model"; "$1.75•$14"; "Reasoning.effort supports: none (default), low, medium, high and xhigh."; "400,000 context window"; "128,000 max output tokens"; "Aug 31, 2025 knowledge cutoff". Status `legacy` = removed from ChatGPT, still in the API.

## 4. Lifecycle evidence (all events in `openai.json`)

### API — `developers.openai.com/api/docs/deprecations`

Columns in Past deprecations: Shutdown date · Affected model · Recommended replacement · Notice date.

| Row (verbatim) | Used for |
|---|---|
| `Jul 14, 2025 · gpt-4.5-preview · gpt-4.1 · Apr 14, 2025` | gpt-4-5 announced-deprecation 2025-04-14, shutdown 2025-07-14, replacementId `gpt-4-1` |
| `Oct 23, 2026 · o1-2024-12-17, o1 · gpt-5.6-sol · Apr 22, 2026` | openai-o1 announced 2026-04-22, shutdown 2026-10-23, replacementId `gpt-5-6-sol` |
| `Oct 23, 2026 · o4-mini-2025-04-16, o4-mini · gpt-5.6-terra · Apr 22, 2026` and `ft-o4-mini-2025-04-16 · gpt-5.6-terra` | openai-o4-mini announced 2026-04-22, shutdown 2026-10-23, replacementName `GPT-5.6 Terra` (no catalog entry) |
| Upcoming: `Jan 14, 2027 · gpt-4.1, gpt-4.1-2025-04-14 · Deprecated · gpt-6-luna · Oct 14, 2026` | gpt-4-1 announced 2026-10-14, shutdown 2027-01-14 (future), replacementId `gpt-6-luna` |

GPT-5.2 has no model shutdown row. The `gpt-5.2-chat-latest` row (shutdown Aug 10, 2026) is GPT-5.2 **Instant**, not Thinking. I did not use it.
The feature table has "GPT-5.2, GPT-5.4, and GPT-5.4 mini with EU data residency and service_tier: fast or priority", Deprecated, shutdown Jan 11, 2027, notice Nov 18, 2026. This affects a processing option only. The model stays available. **I did not add it as a lifecycle event.** The Controller can add it if they want it.
Also not used: `o1-pro` (shut down 2026-10-23) and `gpt-4.1-nano` (2026-10-23). They are separate API models.

### ChatGPT

| Date | Model(s) | Source | Quote |
|---|---|---|---|
| 2025-04-16 | o1 removed | introducing-o3-and-o4-mini | "ChatGPT Plus, Pro, and Team users will see o3, o4-mini, and o4-mini-high in the model selector starting today, replacing o1, o3‑mini, and o3‑mini‑high." / "For now, Pro users can still access o1‑pro." |
| 2025-08-07 | GPT-4.5, GPT-4.1, o4-mini removed | introducing-gpt-5 | "GPT‑5 is the new default in ChatGPT, replacing GPT‑4o, OpenAI o3, OpenAI o4-mini, GPT‑4.1, and GPT‑4.5 for signed-in users." |
| 2025-08-12 | o4-mini, GPT-4.1, GPT-4.5 restored | ChatGPT release notes | "Paid users also now have a 'Show additional models' toggle … which will add models like o3, o4-mini, 4.1, and GPT-5 Thinking mini. 4.5 is only available to Pro users due to GPUs." |
| 2026-01-29 | GPT-4.1, o4-mini announced | retiring-gpt-4o-and-older-models (blog) | "On February 13, 2026 … we will retire GPT‑4o, GPT‑4.1, GPT‑4.1 mini, and OpenAI o4-mini from ChatGPT. In the API, there are no changes at this time." |
| 2026-02-13 | GPT-4.1, o4-mini removed | Help Center 20001051 | "As of February 13, 2026, ChatGPT retired the following models: GPT-4o · GPT-4.1 · GPT-4.1 mini · OpenAI o4-mini …" |
| 2026-03-05 | GPT-5.2 Thinking routed + announced | introducing-gpt-5-4 | "GPT‑5.4 Thinking is available starting today to ChatGPT Plus, Team, and Pro users, replacing GPT‑5.2 Thinking. GPT‑5.2 Thinking will remain available for three months for paid users in the model picker under the Legacy Models section, after which it will be retired on June 5, 2026." |
| 2026-05-28 | GPT-4.5 announced | ChatGPT release notes | "GPT-4.5 will be retired from ChatGPT on June 26, 2026 following a 30-day sunset period … These changes apply to ChatGPT only; there are no changes to the API." |
| 2026-06-12 | GPT-5.2 Thinking removed | ChatGPT release notes | "As of June 12, 2026, GPT-5.2 models are no longer available in ChatGPT. This applies to GPT-5.2 Instant, GPT-5.2 Thinking, and GPT-5.2 Pro. Existing conversations that used GPT-5.2 will automatically continue on the corresponding GPT-5.5 model." |
| 2026-06-26 | GPT-4.5 removed | ChatGPT release notes | "As of June 26, 2026, GPT-4.5 is no longer available in ChatGPT, including for custom GPTs. Existing conversations that used GPT-4.5 can continue with GPT-5.5. This retirement was previously announced on May 28, 2026." |

## 5. Discrepancies and decisions (please review)

1. **GPT-4.5 ChatGPT retirement date.** The Model Release Notes (2026-05-28) say "June **27**, 2026". The ChatGPT Release Notes give "June **26**" twice: in the 2026-05-28 announcement and in the 2026-06-26 confirmation entry. I used **2026-06-26**, from the confirmation entry.
2. **GPT-5.2 Thinking ChatGPT retirement.** The GPT-5.4 announcement planned the retirement for **2026-06-05**. The release notes confirm removal "as of June 12, 2026". I used 2026-06-12 for `removed`, and I kept June 5 only in the announcement note.
3. **o1 benchmark versions.** The developer page (o1-2024-12-17) gives AIME 2024 = 79.2. The o3/o4-mini chart gives o1 AIME 2024 = 74.3, with the note "latest versions … may vary slightly". I used the developer-page values for the o1 entry. I used the o3/o4-mini chart values only for Codeforces and for the o3/o4-mini deltas, because those compare models from the same chart.
4. **o1 effort.** The developer page does not state the reasoning effort. Benchmarks carry `mode: "o1-2024-12-17 snapshot"`, and GPQA has the note "Developer announcement does not state the reasoning effort".
5. **o1 delta GPQA/MATH baseline.** The GPT-4o values (49.9 / 76.6) come from the existing `gpt-4o` entry (simple-evals, gpt-4o-2024-05-13). The o1 values come from the o1 developer page. This matches the convention in the current o3 delta, which also mixes sources.
6. **`autonomousCoding` track.** I set it to `absent` for o1, GPT-4.5, and GPT-4.1, because none was positioned as an agentic coding product. o4-mini = `preview` (same as o3). gpt-5-2-thinking = `supported` (same as gpt-5). Change these if you want GPT-4.1 to be `preview`.
7. **o1 ChatGPT removal** is for Plus, Pro, and Team. o1-pro stayed for Pro users. No later ChatGPT source covers o1-pro or Enterprise/Edu removal of o1. No more o1 consumer events are added.
8. **GPT-4.1 ChatGPT launch** (2025-05-14) has no matching `LifecycleEventKind`. It is not in the JSON.
9. **Side note, not in scope:** `developers.openai.com/api/docs/models/o3` now shows o3 as "Shut down". This agrees with the existing o3 `shutdown` event on 2026-12-11. No change is necessary.
10. The new models do not set `kvasirKey` or `archiveUrl`. The Kvasir-key count test (27) does not change.

## 6. Dependent edits (exact)

### `openai-o3`
- `predecessorId`: `"gpt-4o"` → **`"openai-o1"`** (chronology: 2024-12-05 ≤ 2025-04-16).
- `deltaFromPredecessor`: replace all 4 GPT-4o lines with the 6 lines in `openai.json → dependentEdits[0].set`.
  Sources:
  - o3 and o4-mini announcement chart JSON, high effort: o1 → o3 GPQA 78 → 83.3; AIME 2025 79.2 → 88.9; SWE-bench Verified 48.9 → 69.1; Codeforces 1891 → 2706.
  - API pages: o1 $15/$60, 200K/100K, Oct 2023. o3 $2/$8, 200K/100K, Jun 2024.
  - Card Table 4: PersonQA hallucination 0.16 → 0.33.
  - o1 card (Beta, Overall Medium) and o3 card (v2, below High).
- No other o3 field changes. The existing o3 milestone "More hallucinations than o1 on PersonQA" stays consistent.

### `gpt-5-5`
- `predecessorId`: `"gpt-5"` → **`"gpt-5-2-thinking"`** (2025-12-11 ≤ 2026-04-23).
- `deltaFromPredecessor`: replace all 4 GPT-5 lines with the 6 lines in `dependentEdits[1].set`.
  Sources:
  - API pages: GPT-5.2 400K / 128K / Aug 31, 2025 / $1.75 and $14 / "none (default)". GPT-5.5 1,050,000 / 128K / Dec 01, 2025 / $5 and $30 / "medium (default)".
  - GPT-5.2 announcement: SWE-Bench Pro 55.6, FrontierMath T1–3 40.3, xhigh. GPT-5.5 announcement: SWE-Bench Pro (Public) 58.6, FrontierMath T1–3 51.7.
  - GPT-5.2 card: High in Biological and Chemical only. GPT-5.5 card: High in Biological and Chemical and in Cybersecurity, below Critical.
- After this edit, `gpt-5` has one child (`gpt-5-2-thinking`), and `gpt-5-2-thinking` has one child (`gpt-5-5`). The `getLineageBranches` test still passes in the copy.

## 7. Integration checklist for the Controller

1. Append the 5 models from `openai.json` to `src/data/models.json`. Apply the 2 `dependentEdits.set` objects.
2. Run `npm run archive:sources` to add 5 manifest entries. The o4-mini PDF is shared with o3, so it will have the same SHA-256.
3. Update the hard-coded counts in `tests/data.test.ts`, `tests/filter.test.ts`, and `tests/notices.test.ts` (see §1). Recompute them after all batch-2a vendors are merged.
4. Run `npm run validate:data && npm test && npm run build && npm run check:links && npm run render:nginx`.
