# Google DeepMind, Meta, and xAI model card research

Verified on **2026-12-06 UTC** against live official sources. The selection covers nine releases from 2024 to 2026. Eight have formal model cards. Grok 3 uses its first-party launch article.

## Catalog conventions

- `releaseDate` records the first documented availability for the selected release family, including a public preview or a limited rollout. For Grok 3, it records the official launch broadcast in UTC. The article confirms beta availability the following day.
- `cardDate` records the dated card revision or the first public card when the vendor supplies only a release date. For Grok 3, it records the publication date of the launch article.
- `predecessorId` connects comparison points in this selection. The entries identify the documented training dependency where the selected pair skips an intermediate model.
- `status` and `featured` are catalog recommendations. For open weights, `legacy` means a historical release whose weights Meta still lists.
- `supported` requires official evidence of a shipped model or product integration. `preview` covers early access or evidence limited to launch evaluation. `absent` means the checked sources do not establish support for this release. For `nativeAudioOrVideo`, the track concerns input.
- `Undisclosed` means the linked sources supply no verified value at the stated scope. Use `null` for the corresponding numeric field. A hosted context limit and a separate output cap are different fields.
- Benchmark scores are from the named vendor's card or release. A score can describe an entire model and agent setup. Keep the listed effort, version, settings, and attribution with each score.
- The HTTP results are final responses after redirects from `curl -sIL --max-time 15`. A GET also returned the expected document for each primary URL. Each entry uses `source.verifiedAt = 2026-12-06`.

## Release and source index

| Model | Release date | Card date | Primary HTTP | Content type |
|---|---|---|---|---|
| Gemini 2.5 Pro | 2025-03-25 | 2025-06-27 | 200 | `application/pdf` |
| Gemini 3.8 Flash | 2026-09-02 | 2026-09-02 | 200 | `application/pdf` |
| Gemini 4 Argon | 2026-09-30 | 2026-10-13 | 200 | `application/pdf` |
| Gemini 4 Neon | 2026-11-18 | 2026-11-18 | 200 | `application/pdf` |
| Llama 3.1 405B Instruct | 2024-07-23 | 2024-07-23 | 200 | `text/html; charset=utf-8` |
| Llama 4 Scout | 2025-04-05 | 2025-04-05 | 200 | `text/html; charset=utf-8` |
| Llama 4 Maverick | 2025-04-05 | 2025-04-05 | 200 | `text/html; charset=utf-8` |
| Grok 3 | 2025-02-18 | 2025-02-19 | 200 | `text/html; charset=utf-8` |
| Grok 4.7 | 2026-09-21 | 2026-09-21 | 200 | `application/pdf` |

## Capability tracks

These values use the eight keys in the Edda `ModelCard` schema. The model sections give the evidence and any product scope.

| Track | 2.5 Pro | 3.8 Flash | 4 Argon | 4 Neon | 3.1 405B | 4 Scout | 4 Maverick | Grok 3 | Grok 4.7 |
|---|---|---|---|---|---|---|---|---|---|
| `reasoningEffortControl` | supported | supported | supported | supported | absent | absent | absent | preview | supported |
| `nativeMultimodalVision` | supported | supported | supported | supported | absent | supported | supported | preview | supported |
| `nativeAudioOrVideo` | supported | supported | supported | supported | absent | absent | absent | preview | absent |
| `agenticComputerUse` | absent | supported | supported | supported | absent | absent | absent | absent | absent |
| `autonomousCoding` | supported | supported | supported | supported | absent | absent | absent | absent | supported |
| `longContext1M` | supported | supported | supported | supported | absent | supported | supported | preview | absent |
| `structuredToolUse` | supported | supported | supported | supported | supported | supported | supported | supported | supported |
| `openWeights` | absent | absent | absent | absent | supported | supported | supported | absent | absent |

## Google DeepMind

The official index lists Gemini 3 Pro, Gemini 3.1 Pro, Gemini 3.5 Flash, and Gemini 3.8 Flash. It also lists Gemini 4 Argon, Carbon, Hydrogen, Neon, and Audio. The checked release catalog provides no entry named Gemini 4 Pro. Google AI Pro is a subscription name in the Neon announcement. [DeepMind card index][g-index] · [Gemini API model catalog][g-models] · [Neon announcement][g-n-launch]

### Gemini 2.5 Pro

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `gemini-2-5-pro` / Gemini 2.5 Pro / 2.5 Pro |
| `vendorId` / `vendorGroup` | `google` / `google` |
| `familyId` / `familyName` / `generation` | `gemini` / Gemini / `2.5` |
| `predecessorId` | `null` |
| `releaseDate` / `cardDate` | 2025-03-25 / 2025-06-27 |
| `status` / `featured` | `deprecated` / `false` |
| `summary` | Multimodal Gemini model with a configurable thinking budget and a one-million-token input limit. |
| `releaseHighlight` | Google released the experimental model on March 25 and the stable model on June 17, 2025. |
| `primaryUrl` / `primaryLabel` / `cardType` | [Gemini 2.5 Pro Model Card][g-25-card] / Gemini 2.5 Pro Model Card / `model-card-pdf` |
| Primary response | HTTP 200, `application/pdf` |

Google began routing requests for `gemini-2.5-pro` to Gemini 3.8 Flash on December 1, 2026. [Gemini API changelog][g-change]

**Secondary URLs.** [Experimental release][g-25-launch] · [Stable release][g-25-ga] · [June preview and thinking budgets][g-25-preview] · [Gemini 2.5 technical report][g-25-report] · [API model specifications][g-25-api] · [Gemini API changelog][g-change]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `moe`. Sparse mixture-of-experts Transformer with native multimodal input. |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `false` / `null` / `null` / Undisclosed |
| `weights` / `license` | `proprietary` / Google hosted service. Gemini API terms apply. |
| `contextWindowTokens` / `contextLabel` | 1,048,576 / 1,048,576 input tokens |
| `maxOutputTokens` / `outputLabel` | 65,536 / 65,536 output tokens |
| `knowledgeCutoff` | January 2025 |
| `modalitiesIn` / `modalitiesOut` | `[text, image, audio, video, pdf]` / `[text, structured]` |
| `reasoningMode` / `reasoningNote` | `adaptive-effort`. The API controls dynamic thinking with a numeric budget. Google documents budgets in the June preview. |
| `trainingDisclosure` / `trainingNotes` | `partial`. Pretraining included public web documents, code, images, audio, and video. Post-training used multimodal instruction-response pairs, human preferences, and tool data. Google reports filtering, TPUs, JAX, and ML Pathways. Dataset totals and per-source weights are Undisclosed. |

The API documents structured output and function calls. The card reports agentic coding with a task harness. Google lists the separate Gemini 2.5 Computer Use model as a separate card. [2.5 Pro Model Card][g-25-card] · [API model specifications][g-25-api] · [June preview][g-25-preview] · [DeepMind card index][g-index]

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `reasoning` | Configurable thinking | Google added numeric thinking budgets in the June preview. | `new` |
| `multimodal` | Native audio and video input | One model accepts visual, audio, and text inputs. | `upgraded` |
| `coding` | Agentic coding evaluations | The card reports single- and multiple-attempt SWE-bench Verified results. | `upgraded` |

**`deltaFromPredecessor`.** The previous Pro baseline in the technical report is Gemini 1.5 Pro. The selection starts at Gemini 2.5 Pro.

- Built-in thinking and its API budget give callers an explicit reasoning control.
- The technical report shows 2.5 Pro more than 120 Elo points ahead of 1.5 Pro on its reported LMArena comparison. This result is tied to the report's snapshot. [Gemini 2.5 technical report, Figure 1][g-25-report] · [June preview][g-25-preview]

**Safety.** `framework` is Google DeepMind Frontier Safety Framework, February 2025. `level` is no Critical Capability Level reached in the completed assessments. Cyber Uplift Level 1 reached an early alert threshold.

- Google repeated its priority assessments for general availability and reported the same threshold findings.
- Manual red teaming reported low policy violation rates across the tested modalities relative to Gemini 1.5.
- The card reports dataset filtering, safety tuning, and product-level filters.

Limitations. The GA deceptive-alignment evaluation was incomplete at card revision. The model can hallucinate or make errors in causal reasoning. It can refuse permitted requests. [2.5 Pro Model Card, Ethics and Safety and Frontier Safety Critical Capability Evaluations][g-25-card]

**Vendor-reported benchmarks.** Use the GA column. Google evaluated the June 5 preview build with default sampling for the GA figures. [2.5 Pro Model Card, Evaluation][g-25-card]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| GPQA Diamond | 86.4% | Single attempt, pass@1, default sampling |
| AIME 2025 | 88.0% | Single attempt, pass@1, default sampling |
| Aider Polyglot | 82.2% | Default sampling, diff-fenced edits, mean pass rate over three trials |
| SWE-bench Verified | 59.6% | Single attempt, Google agent setup |
| MMMU | 82.0% | Single attempt, pass@1, default sampling |
| MRCR v2 (8-needle) | 16.4% | One-million-token pointwise result |

### Gemini 3.8 Flash

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `gemini-3-8-flash` / Gemini 3.8 Flash / 3.8 Flash |
| `vendorId` / `vendorGroup` | `google` / `google` |
| `familyId` / `familyName` / `generation` | `gemini` / Gemini / `3.8` |
| `predecessorId` | `gemini-2-5-pro` |
| `releaseDate` / `cardDate` | 2026-09-02 / 2026-09-02 |
| `status` / `featured` | `legacy` / `false`. Google still lists it as stable and calls it previous-generation Flash. |
| `summary` | A multimodal Flash model for software engineering and tool-based workflows. |
| `releaseHighlight` | The September release improved coding results over Gemini 3.7 Flash and exposed three thinking levels. |
| `primaryUrl` / `primaryLabel` / `cardType` | [Gemini 3.8 Flash Model Card][g-38-card] / Gemini 3.8 Flash Model Card / `model-card-pdf` |
| Primary response | HTTP 200, `application/pdf` |

**Secondary URLs.** [Dated HTML card][g-38-html] · [Release announcement][g-38-launch] · [API model specifications][g-38-api] · [API migration guide][g-38-guide] · [Evaluation methodology][g-38-eval] · [Computer use guide][g-computer] · [Gemini 3.7 Flash card][g-37-card] · [Gemini 3.6 Flash card][g-36-card] · [Gemini 3.5 Flash card][g-35-card] · [Gemini 3 Flash card][g-3f-card] · [Gemini 3 Pro card][g-3p-card]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `moe` by reference. The card refers to 3.7 Flash. The architecture references continue through 3.6 Flash, 3.5 Flash, and 3 Flash to the sparse mixture-of-experts Transformer in 3 Pro. Flash-specific topology changes are Undisclosed. |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `false` / `null` / `null` / Undisclosed |
| `weights` / `license` | `proprietary` / Google hosted service. Gemini API terms apply. |
| `contextWindowTokens` / `contextLabel` | 1,048,576 / 1,048,576 input tokens |
| `maxOutputTokens` / `outputLabel` | 65,536 / 65,536 output tokens |
| `knowledgeCutoff` | March 2026. The card states that some domains may remain limited to January 2025. |
| `modalitiesIn` / `modalitiesOut` | `[text, image, audio, video, pdf]` / `[text, structured]` |
| `reasoningMode` / `reasoningNote` | `adaptive-effort`. API levels are `low`, `medium` by default, and `high`. |
| `trainingDisclosure` / `trainingNotes` | `partial`. Google identifies 3.7 Flash as the immediate base and refers to its training documentation. The upstream 3 Pro card describes multimodal pretraining, instruction tuning, and reinforcement learning. The 3.8-specific data mix, volume, and compute are Undisclosed. |

The API lists computer use, function calling, and structured outputs. Gemini Antigravity supports the model for agentic software work. This entry covers standard 3.8 Flash. Google lists the Cyber and Audio variants separately. [3.8 Flash Model Card][g-38-card] · [Release announcement][g-38-launch] · [API migration guide][g-38-guide]

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `coding` | Longer software engineering tasks | Google reports 73.7% on DeepSWE v1.1 at high thinking. | `upgraded` |
| `reasoning` | Named thinking levels | The API exposes three effort levels. | `upgraded` |
| `agentic` | Computer interaction | Google publishes an OSWorld 2.0 result and lists a computer-use tool. | `upgraded` |

**`deltaFromPredecessor`.** This pair compares the earlier Pro release with its documented API replacement. Google's card identifies 3.7 Flash as the actual base.

- The API changes from numeric `thinking_budget` to named `thinking_level` values.
- The standard 3.8 Flash model exposes API computer use. The original 2.5 Pro API specification does not list that tool.
- For the direct 3.7 Flash comparison, the 3.8 card reports DeepSWE v1.1 at 73.7% versus 65.3%. Terminal-Bench 2.1 rises from 85.8% to 89.4%. [2.5 Pro API model page][g-25-api] · [3.8 Flash migration guide][g-38-guide] · [3.8 Flash Model Card][g-38-card]

**Safety.** `framework` is Google DeepMind Frontier Safety Framework, April 2026. `level` is unlikely to reach any Tracked or Critical Capability Level, based on the 3.7 Flash assessment and the capability-change review.

- Human red teaming found that 3.8 Flash met the child safety launch thresholds.
- Automated image-to-text safety showed no change from 3.7 Flash.
- The automated multilingual safety metric regressed by 5.4 percentage points. The card marks lower values as better.

Limitations. The model can hallucinate. Long or high-effort tasks can use more tokens and can slow down or time out. Google identifies jailbreak resistance as ongoing work. [3.8 Flash Model Card, Intended Usage and Frontier Safety Assessment][g-38-card]

**Vendor-reported benchmarks.** Google uses the Gemini API and default sampling. Pass@1 applies unless the methodology states a different metric. [3.8 Flash Model Card, Evaluation][g-38-card] · [Evaluation methodology][g-38-eval]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| DeepSWE v1.1 | 73.7% | `high` thinking, mini-SWE harness |
| Terminal-Bench 2.1 | 89.4% | Terminus 2 harness. Effort Undisclosed for this row. |
| GDP.PDF | 35.0% | All-pass rate. Effort Undisclosed for this row. |
| HLE-Verified | 54.9% | Accuracy on the full verified set of 1,811 items. Effort Undisclosed for this row. |
| OSWorld 2.0 | 59.0% | Partial score, best of three single-attempt runs, batched tool calls, before the August 8 patch. Effort Undisclosed for this row. |

### Gemini 4 Argon

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `gemini-4-argon` / Gemini 4 Argon / 4 Argon |
| `vendorId` / `vendorGroup` | `google` / `google` |
| `familyId` / `familyName` / `generation` | `gemini` / Gemini / `4` |
| `predecessorId` | `gemini-3-8-flash` |
| `releaseDate` / `cardDate` | 2026-09-30 / 2026-10-13 |
| `status` / `featured` | `deprecated` / `false` |
| `summary` | Gemini 4 model for complex coding and knowledge work, with a unified input and output budget. |
| `releaseHighlight` | Limited access began on September 30 through Fairwind. The model reached Gemini API general availability on October 13. |
| `primaryUrl` / `primaryLabel` / `cardType` | [Gemini 4 Argon Model Card][g-a-card] / Gemini 4 Argon Model Card / `model-card-pdf` |
| Primary response | HTTP 200, `application/pdf` |

Google announced deprecation on December 1, 2026. Google scheduled API routing to Gemini 4 Carbon for December 15, after this report's verification date. [Gemini API changelog][g-change]

**Secondary URLs.** [Dated HTML card][g-a-html] · [Limited release][g-a-launch] · [General availability][g-a-ga] · [API model specifications][g-a-api] · [API guide][g-a-guide] · [Evaluation methodology][g-a-eval] · [Safety and Security Report][g-a-safe] · [Gemini API changelog][g-change]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `moe`. A new sparse mixture-of-experts Transformer with native multimodal input. Google describes a new base model. |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `false` / `null` / `null` / Undisclosed |
| `weights` / `license` | `proprietary` / Google hosted service. Gemini API terms apply. |
| `contextWindowTokens` / `contextLabel` | 1,048,576 / 1,048,576 shared by input, thinking, and output |
| `maxOutputTokens` / `outputLabel` | 1,048,576 / 65,536 synchronous. Background long decode permits up to 1,048,576 within the unified window. |
| `knowledgeCutoff` | March 2026. Some domains may be older. |
| `modalitiesIn` / `modalitiesOut` | `[text, image, audio, video, pdf]` / `[text, structured]` |
| `reasoningMode` / `reasoningNote` | `adaptive-effort`. API levels are `low`, `medium` by default, and `high`. Thinking counts toward the response budget. |
| `trainingDisclosure` / `trainingNotes` | `partial`. Google lists public, licensed, product, workforce, and synthetic sources. Its post-training uses instruction, reinforcement learning, and preference data. Google reports deduplication, safety filtering, TPUs, JAX, and ML Pathways. Dataset size and source shares are Undisclosed. |

The API lists computer use, function calling, and structured outputs. The model card and launch describe long-running software engineering in an agent setup. [Argon Model Card][g-a-card] · [API model specifications][g-a-api] · [General availability][g-a-ga]

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `long-context` | Unified context | Input, thinking, and generated output use a shared token budget. | `new` |
| `coding` | Long software engineering tasks | Google reports 77.9% on DeepSWE v1.1. | `upgraded` |
| `reasoning` | Background long decode | The API supports generation beyond the synchronous cap. | `new` |
| `safety` | Phased release | The limited Fairwind rollout preceded general availability. | `new` |

**`deltaFromPredecessor`.** Argon is the next selected generation. Google describes it as a new base model.

- Flash has separate input and output limits. Argon introduces a unified context and optional long decode.
- DeepSWE v1.1 rises from 73.7% to 77.9% in Google's results. Both use a mini-SWE harness at high thinking.
- Terminal-Bench 4.0 rises from 19.1% to 57.4% in the cards. The Flash value comes from the leaderboard and Google computed the Argon value. [3.8 Flash Model Card][g-38-card] · [Argon Model Card][g-a-card] · [Flash methodology][g-38-eval] · [Argon methodology][g-a-eval] · [Argon API guide][g-a-guide]

**Safety.** `framework` is Google DeepMind Frontier Safety Framework, April 2026. `level` is that Google cannot rule out the inherent biological and cybersecurity Critical Capability Levels or the stealth and situational awareness Tracked Capability Level.

- Google assesses that its deployment mitigations reduce residual risk below those respective thresholds.
- The evaluation places harmful manipulation and machine-learning research acceleration below their Critical Capability Levels.
- Human red teaming found that Argon met child safety launch thresholds.

Limitations. The model can hallucinate. Some requests can be slow or time out. Some knowledge domains can have older coverage than the stated cutoff. [Argon Model Card, Safety and Security][g-a-card] · [Safety and Security Report][g-a-safe]

**Vendor-reported benchmarks.** The methodology uses `high`, Argon's maximum documented thinking level, unless a benchmark states an exception. Pass@1 applies unless a row specifies a different metric. [Argon Model Card, Evaluation][g-a-card] · [Evaluation methodology][g-a-eval] · [API guide][g-a-guide]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| DeepSWE v1.1 | 77.9% | `high`, mini-SWE harness, Google run |
| Terminal-Bench 4.0 | 57.4% | `high`, Google run under the card's highest-effort convention |
| Agent's Last Exam | 39.5% | `high`, binary pass rate, default ALE-Claw harness, five hours, safety filters enabled |
| OSWorld 2.0 | 69.2% | `high`, offline subset partial score, best of three single attempts, batched calls, August 8 patch |
| GraphWalks | 84.2% | `high`, breadth-first-search F1, 200 tasks within 256K to 1M tokens |
| LVBench | 91.7% | `high`, one frame per second, tools disabled |

### Gemini 4 Neon

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `gemini-4-neon` / Gemini 4 Neon / 4 Neon |
| `vendorId` / `vendorGroup` | `google` / `google` |
| `familyId` / `familyName` / `generation` | `gemini` / Gemini / `4` |
| `predecessorId` | `gemini-4-argon` |
| `releaseDate` / `cardDate` | 2026-11-18 / 2026-11-18 |
| `status` / `featured` | `current` / `true` |
| `summary` | Gemini 4 model for frequent complex coding and analytical workflows. |
| `releaseHighlight` | Google released Neon with four thinking levels, including `xhigh`. |
| `primaryUrl` / `primaryLabel` / `cardType` | [Gemini 4 Neon Model Card][g-n-card] / Gemini 4 Neon Model Card / `model-card-pdf` |
| Primary response | HTTP 200, `application/pdf` |

**Secondary URLs.** [Dated HTML card][g-n-html] · [Release announcement][g-n-launch] · [API model specifications][g-n-api] · [API guide][g-n-guide] · [Evaluation methodology][g-n-eval] · [Safety and Security Report][g-n-safe] · [Gemini 4 Carbon card][g-c-card] · [Gemini API changelog][g-change]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `moe` by reference. Google adapted Neon from Carbon, whose card refers to Argon's sparse mixture-of-experts Transformer. Neon-specific topology changes are Undisclosed. |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `false` / `null` / `null` / Undisclosed |
| `weights` / `license` | `proprietary` / Google hosted service. Gemini API terms apply. |
| `contextWindowTokens` / `contextLabel` | 1,048,576 / 1,048,576 shared by input, thinking, and output |
| `maxOutputTokens` / `outputLabel` | 1,048,576 / 65,536 synchronous. Background long decode permits up to 1,048,576 within the unified window. |
| `knowledgeCutoff` | March 2026. Some domains may be older. |
| `modalitiesIn` / `modalitiesOut` | `[text, image, audio, video, pdf]` / `[text, structured]` |
| `reasoningMode` / `reasoningNote` | `adaptive-effort`. API levels are `low`, `medium`, `high` by default, and `xhigh`. |
| `trainingDisclosure` / `trainingNotes` | `partial`. Google identifies Carbon as the base and describes data filtering, supervised fine-tuning, and reinforcement learning for alignment. The Carbon card refers to Argon for its data sources and infrastructure. Neon's specific data mix, quantities, and training compute are Undisclosed. |

The API lists computer use, structured outputs, and function calling. The model guide documents Neon in managed Antigravity agents. [Neon Model Card][g-n-card] · [Carbon Model Card][g-c-card] · [API model specifications][g-n-api] · [API guide][g-n-guide]

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `reasoning` | Extra-high thinking | `xhigh` is available for tasks that need more reasoning. | `new` |
| `agentic` | Managed agent use | Google supports Neon in Antigravity, alone or with Hydrogen. | `upgraded` |
| `long-context` | Long graph reasoning | Google reports 95.2% F1 on GraphWalks at 256K to 1M tokens. | `upgraded` |
| `safety` | Fewer unjustified refusals | The automated metric improves by 3.00 percentage points versus Hydrogen. | `upgraded` |

**`deltaFromPredecessor`.** Neon comes from Carbon, which comes from Argon. Argon is the selected comparison point and Google's reference in its material capability change assessment.

- Neon adds `xhigh` and changes the default from Argon's `medium` to `high`.
- On the same GraphWalks context band and F1 metric, the scores are 84.2% for Argon and 95.2% for Neon. Each used its maximum documented thinking setting.
- Google reports higher general capability than Argon in its material capability change assessment. The increase was below its threshold for a full new assessment. [Neon API guide][g-n-guide] · [Neon Model Card][g-n-card] · [Argon Model Card][g-a-card] · [Carbon Model Card][g-c-card]

**Safety.** `framework` is Google DeepMind Frontier Safety Framework, April 2026. `level` carries forward Argon's threshold findings. Google still cannot rule out the inherent biological and cybersecurity Critical Capability Levels or the stealth and situational awareness Tracked Capability Level.

- Neon remained below Google's material capability change threshold. The report carries forward Argon's critical capability results.
- Google reports content safety comparable to Hydrogen within confidence intervals. Automated unjustified refusals fell by 3.00 percentage points.
- Google reports additional safeguards against harmful dual-use requests and continued work on resistance to misuse.

Limitations. The model can hallucinate. Some knowledge domains may be older than March 2026. The card identifies jailbreak resistance and indirect prompt injection resistance as ongoing work. [Neon Model Card, Safety and Security][g-n-card] · [Safety and Security Report][g-n-safe]

**Vendor-reported benchmarks.** Google uses the highest documented setting, `xhigh`, and enables safety filters for these evaluations. The methodology states the listed per-benchmark settings. [Neon Model Card, Evaluation][g-n-card] · [Evaluation methodology][g-n-eval] · [API guide][g-n-guide]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| SWE-sweep | 39.0% | `xhigh`, Antigravity CLI 1.5.9, subtask-weighted reward |
| Agents' Last Exam v1.1 | 75.8% | `xhigh`, averaged rubric score over 122 tasks, Antigravity CLI 1.4.8, five hours |
| Terminal-Bench Science 0.1 | 70.5% | `xhigh`, mini-SWE-agent vision harness, average reward over five attempts per task |
| LVBench | 89.0% | `xhigh`, vision only, one low-resolution frame per second, tools disabled |
| GraphWalks | 95.2% | `xhigh`, breadth-first-search F1, 200 tasks within 256K to 1M tokens |

## Meta

Meta lists Llama 4 Scout and Maverick as released models. The Llama 4 announcement describes Behemoth as a teacher model still in training. The checked official Llama catalog provides no public Behemoth checkpoint or model card. Meta introduced Muse Spark as a different model family in 2026. Scout and Maverick share a release day and use the same earlier Llama comparison point. [Llama 4 announcement][m-4-launch] · [Meta Llama downloads][m-download] · [Muse Spark release][m-muse]

### Llama 3.1 405B Instruct

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `llama-3-1-405b-instruct` / Llama 3.1 405B Instruct / Llama 3.1 405B |
| `vendorId` / `vendorGroup` | `meta` / `meta` |
| `familyId` / `familyName` / `generation` | `llama` / Llama / `3.1` |
| `predecessorId` | `null` |
| `releaseDate` / `cardDate` | 2024-07-23 / 2024-07-23, first publication of Meta's family card |
| `status` / `featured` | `legacy` / `false` |
| `summary` | Open-weight multilingual text model with 405 billion parameters and structured function calls. |
| `releaseHighlight` | Meta added the 405B checkpoint to the Llama 3 family and extended context to 128K tokens. |
| `primaryUrl` / `primaryLabel` / `cardType` | [Llama 3.1 405B Instruct Model Card][m-31-card] / Llama 3.1 405B Instruct Model Card / `web-model-card` |
| Primary response | HTTP 200, `text/html; charset=utf-8` |

**Secondary URLs.** [Release announcement][m-31-launch] · [First card revision][m-31-first] · [Technical report][m-31-report] · [Prompt and tool format][m-31-prompt] · [Meta sequence limits][m-seq] · [Community License][m-31-license] · [Earlier Llama 3 release][m-3-launch]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `dense`. Autoregressive Transformer with grouped-query attention. |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `true` / 405 / `null` / 405B total. The card reports one size for the dense model. |
| `weights` / `license` | `open-weights` / Llama 3.1 Community License, a custom commercial license. |
| `contextWindowTokens` / `contextLabel` | 131,072 / 128K sequence limit in Meta's model definitions |
| `maxOutputTokens` / `outputLabel` | `null` / Undisclosed as a separate model-wide cap |
| `knowledgeCutoff` | December 2023 |
| `modalitiesIn` / `modalitiesOut` | `[text]` / `[text, code]` |
| `reasoningMode` / `reasoningNote` | `none`. The chat and function formats expose no reasoning-effort setting. Meta evaluates some tasks with chain-of-thought prompts. |
| `trainingDisclosure` / `trainingNotes` | `detailed`. Meta reports about 15 trillion pretraining tokens from public sources and more than 25 million synthetic fine-tuning examples. It describes supervised fine-tuning and reinforcement learning from human feedback. The record-level corpus is Undisclosed. |

The tool prompt supports JSON function calls. The technical report also describes separate multimodal experiments. The 405B Instruct checkpoint listed here takes text. [405B Instruct Model Card][m-31-card] · [Prompt and tool format][m-31-prompt] · [Technical report][m-31-report]

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `long-context` | 128K context | Meta's model definitions specify a 131,072-token sequence limit. | `upgraded` |
| `tool-use` | Native tool calls | The instruction format supports built-in tools and custom function calls. | `new` |
| `coding` | 405B instruction checkpoint | Meta reports 89.0% pass@1 on zero-shot HumanEval. | `upgraded` |
| `safety` | Llama Guard 3 | Meta supplies input and output filtering in its reference system. | `new` |

**`deltaFromPredecessor`.** The earlier comparison point is Llama 3 70B Instruct from April 2024. The selection starts at Llama 3.1.

- Meta increased the supported sequence length from 8,192 to 131,072 tokens.
- The release added the 405B instruction checkpoint and official support for eight languages. Earlier Llama 3 Instruct targeted English.
- Meta added native tool use. The 405B card reports a zero-shot API-Bank accuracy of 92.0% versus 14.7% for Llama 3 70B Instruct. [Llama 3 release][m-3-launch] · [Meta sequence limits][m-seq] · [405B Instruct Model Card][m-31-card] · [Technical report, Table 1][m-31-report]

**Safety.** `framework` is Meta's responsible release process and system protections. `level` is Undisclosed as a formal tier.

- Meta reports no statistically significant increase in the tested cyber tasks when participants used the 405B model in addition to internet access.
- Meta reports no statistically significant increase in the tested chemical and biological misuse studies. The result is specific to those studies.
- Meta tested systems with Llama Guard 3 for input and response filtering. It also used child safety red teaming to extend its benchmark coverage.

Limitations. The model can produce inaccurate, biased, or objectionable responses. Meta states that testing cannot cover all scenarios. The card limits supported use to eight languages. [405B Instruct Model Card, Responsibility and Safety][m-31-card] · [Technical report, §5.4][m-31-report]

**Vendor-reported benchmarks.** Use the Meta card's 405B Instruct column. The settings below come from its benchmark tables. [405B Instruct Model Card, Benchmarks][m-31-card]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| MMLU | 87.3% | Five shots, macro-average accuracy |
| GPQA | 50.7% | Zero shots, exact match |
| HumanEval | 89.0% | Zero shots, pass@1 |
| API-Bank | 92.0% | Zero shots, accuracy |
| BFCL | 88.5% | Zero shots, accuracy |
| Multilingual MGSM | 91.6% | Zero shots, chain-of-thought prompt, exact match |

### Llama 4 Scout

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `llama-4-scout` / Llama 4 Scout 17B-16E Instruct / Llama 4 Scout |
| `vendorId` / `vendorGroup` | `meta` / `meta` |
| `familyId` / `familyName` / `generation` | `llama` / Llama / `4` |
| `predecessorId` | `llama-3-1-405b-instruct` |
| `releaseDate` / `cardDate` | 2025-04-05 / 2025-04-05, first shared Llama 4 card |
| `status` / `featured` | `legacy` / `false` |
| `summary` | Open-weight text and image model with a 10M-class sequence limit. |
| `releaseHighlight` | Meta released Scout with 109B total parameters and 17B active parameters. |
| `primaryUrl` / `primaryLabel` / `cardType` | [Llama 4 Scout Instruct Model Card][m-s-card] / Llama 4 Scout Instruct Model Card / `web-model-card` |
| Primary response | HTTP 200, `text/html; charset=utf-8` |

**Secondary URLs.** [Release announcement][m-4-launch] · [Shared Llama 4 Model Card][m-4-card] · [First card revision][m-4-first] · [Prompt and tool format][m-4-prompt] · [Meta sequence limits][m-seq] · [Community License][m-4-license] · [Meta Llama downloads][m-download]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `moe`. Autoregressive mixture of experts with 16 experts and early fusion of image and text tokens. |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `true` / 109 / 17 / 109B total, 17B active |
| `weights` / `license` | `open-weights` / Llama 4 Community License Agreement, a custom commercial license. Meta distributes Scout in BF16. |
| `contextWindowTokens` / `contextLabel` | 10,485,760 / 10M-class Instruct sequence limit in Meta's model definitions |
| `maxOutputTokens` / `outputLabel` | `null` / Undisclosed as a separate model-wide cap |
| `knowledgeCutoff` | August 2024 |
| `modalitiesIn` / `modalitiesOut` | `[text, image]` / `[text, code]` |
| `reasoningMode` / `reasoningNote` | `none`. Meta documents visual reasoning and function calls. The prompt format exposes no reasoning-effort setting. |
| `trainingDisclosure` / `trainingNotes` | `detailed`. Meta reports about 40 trillion pretraining tokens and 5 million H100 GPU-hours. Sources include public, licensed, and Meta product data. Training included still frames from videos. The exact data mixture is Undisclosed. |

Meta publishes a custom function format. The input contract covers text and images. Training on video frames does not establish a native video input interface. [Scout Instruct Model Card][m-s-card] · [Release announcement][m-4-launch] · [Prompt and tool format][m-4-prompt]

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `multimodal` | Native vision | The same backbone processes text and images through early fusion. | `new` |
| `long-context` | 10M-class sequence | Meta declares 10,485,760 tokens for Scout Instruct. | `upgraded` |
| `efficiency` | 17B active parameters | Scout has 16 experts and 109B total parameters. | `new` |
| `efficiency` | Single-GPU option | Meta states that on-the-fly INT4 quantization fits on one H100 GPU. | `new` |

**`deltaFromPredecessor`.**

- The sequence limit grows from 131,072 to 10,485,760 tokens.
- Early fusion adds native image input to the earlier text-only comparison point.
- The dense 405B model gives way to 109B total and 17B active parameters in Scout.
- In the shared Llama 4 evaluation, zero-shot LiveCodeBench pass@1 rises from 27.7% to 32.8% for the same evaluation date band. [405B Instruct Model Card][m-31-card] · [Shared Llama 4 Model Card][m-4-card] · [Meta sequence limits][m-seq]

**Safety.** `framework` is Meta's Llama 4 release process and Developer Use Guide for AI Protections. `level` is Undisclosed as a formal tier. Meta reports these results for the shared Llama 4 system.

- Meta used Llama Guard to assess system safety for chat and visual question answering.
- Meta expanded child safety evaluation to multiple images and multiple languages.
- Meta assessed that the tested models did not introduce risk that could plausibly enable catastrophic cyber outcomes.

Limitations. Meta's card supports 12 languages and reports image evaluation for up to five inputs. Meta calls for further evaluation for deployment above that tested image count. The model can generate inaccurate or objectionable responses. [Scout Instruct Model Card, Intended Use and Safeguards][m-s-card] · [Shared Llama 4 Model Card][m-4-card]

**Vendor-reported benchmarks.** Use the Scout Instruct column. Meta evaluated BF16 checkpoints. [Shared Llama 4 Model Card, Benchmarks][m-4-card]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| MMMU | 69.4% | Zero shots, accuracy |
| MathVista | 70.7% | Zero shots, accuracy |
| ChartQA | 88.8% | Zero shots, relaxed accuracy |
| LiveCodeBench | 32.8% | Zero shots, pass@1, items from 2024-10-01 through 2025-02-01 |
| MMLU Pro | 74.3% | Zero shots, macro-average accuracy |
| GPQA Diamond | 57.2% | Zero shots, accuracy |

### Llama 4 Maverick

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `llama-4-maverick` / Llama 4 Maverick 17B-128E Instruct / Llama 4 Maverick |
| `vendorId` / `vendorGroup` | `meta` / `meta` |
| `familyId` / `familyName` / `generation` | `llama` / Llama / `4` |
| `predecessorId` | `llama-3-1-405b-instruct` |
| `releaseDate` / `cardDate` | 2025-04-05 / 2025-04-05, first shared Llama 4 card |
| `status` / `featured` | `legacy` / `true`, as the selected Llama representative |
| `summary` | Open-weight text and image model with 128 experts and a 1M-class sequence limit. |
| `releaseHighlight` | Meta released a 400B total, 17B active checkpoint with native vision. |
| `primaryUrl` / `primaryLabel` / `cardType` | [Llama 4 Maverick Instruct Model Card][m-m-card] / Llama 4 Maverick Instruct Model Card / `web-model-card` |
| Primary response | HTTP 200, `text/html; charset=utf-8` |

**Secondary URLs.** [Release announcement][m-4-launch] · [Shared Llama 4 Model Card][m-4-card] · [First card revision][m-4-first] · [Prompt and tool format][m-4-prompt] · [Meta sequence limits][m-seq] · [Community License][m-4-license] · [Meta Llama downloads][m-download]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `moe`. Autoregressive mixture of experts with 128 experts and early fusion of image and text tokens. |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `true` / 400 / 17 / 400B total, 17B active |
| `weights` / `license` | `open-weights` / Llama 4 Community License Agreement. Meta distributes BF16 and FP8 checkpoints. |
| `contextWindowTokens` / `contextLabel` | 1,048,576 / 1M-class Instruct sequence limit in Meta's model definitions |
| `maxOutputTokens` / `outputLabel` | `null` / Undisclosed as a separate model-wide cap |
| `knowledgeCutoff` | August 2024 |
| `modalitiesIn` / `modalitiesOut` | `[text, image]` / `[text, code]` |
| `reasoningMode` / `reasoningNote` | `none`. The model can perform visual reasoning. The prompt format exposes no reasoning-effort setting. |
| `trainingDisclosure` / `trainingNotes` | `detailed`. Meta reports about 22 trillion pretraining tokens and 2.38 million H100 GPU-hours. It describes co-distillation from Behemoth. Post-training used supervised fine-tuning, online reinforcement learning, and direct preference optimization. Exact source shares are Undisclosed. |

Meta publishes a function-call format. The card lists text and image as model inputs. The 1M-class context is for Maverick Instruct. [Maverick Instruct Model Card][m-m-card] · [Release announcement][m-4-launch] · [Prompt and tool format][m-4-prompt] · [Meta sequence limits][m-seq]

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `multimodal` | Native vision | Maverick processes images with early fusion in the main backbone. | `new` |
| `long-context` | 1M-class sequence | Meta declares 1,048,576 tokens for Maverick Instruct. | `upgraded` |
| `efficiency` | Sparse routing | Maverick has 128 experts and activates 17B of 400B parameters. | `new` |
| `efficiency` | FP8 checkpoint | Meta supplies an FP8 checkpoint that it says fits on one H100 DGX host. | `new` |

**`deltaFromPredecessor`.**

- The sequence limit grows from 131,072 to 1,048,576 tokens.
- Input adds native vision. The earlier 405B Instruct model accepted text.
- The architecture changes from a dense 405B model to a sparse 400B model with 17B active.
- In the Llama 4 card's common zero-shot evaluation, LiveCodeBench rises from 27.7% to 43.4%. MMLU Pro rises from 73.4% to 80.5%. [405B Instruct Model Card][m-31-card] · [Shared Llama 4 Model Card][m-4-card] · [Meta sequence limits][m-seq]

**Safety.** `framework` is Meta's Llama 4 release process and Developer Use Guide for AI Protections. `level` is Undisclosed as a formal tier. Meta reports these results for the shared Llama 4 system.

- Meta evaluated chat and visual question answering with Llama Guard filtering.
- It expanded child safety testing to cover multiple images and languages.
- Meta assessed that the tested models did not introduce risk that could plausibly enable catastrophic cyber outcomes.

Limitations. Meta's card describes testing with up to five images. Languages outside the 12 supported languages require additional evaluation and controls. The model can generate inaccurate or objectionable responses. [Maverick Instruct Model Card, Intended Use and Safeguards][m-m-card] · [Shared Llama 4 Model Card][m-4-card]

**Vendor-reported benchmarks.** Use the Maverick Instruct BF16 column. The results describe the released instruction-tuned checkpoint. [Shared Llama 4 Model Card, Benchmarks][m-4-card]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| MMMU | 73.4% | Zero shots, accuracy |
| MathVista | 73.7% | Zero shots, accuracy |
| ChartQA | 90.0% | Zero shots, relaxed accuracy |
| LiveCodeBench | 43.4% | Zero shots, pass@1, items from 2024-10-01 through 2025-02-01 |
| MMLU Pro | 80.5% | Zero shots, macro-average accuracy |
| GPQA Diamond | 69.8% | Zero shots, accuracy |

## xAI

The vendor's current catalog identifies Grok 4.7 as its flagship. The first Grok 4 remains part of the evidence trail. It launched on July 9, 2025, and has an August 20, 2025 Model Card. The selected 4.7 checkpoint extends Grok 4.6. [xAI model catalog][x-models] · [Grok 4 announcement][x-4-launch] · [Grok 4 Model Card][x-4-card] · [Grok 4.7 Model Card][x-47-card]

### Grok 3

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `grok-3` / Grok 3 / Grok 3 |
| `vendorId` / `vendorGroup` | `xai` / `xai` |
| `familyId` / `familyName` / `generation` | `grok` / Grok / `3` |
| `predecessorId` | `null` |
| `releaseDate` / `cardDate` | 2025-02-18 UTC / 2025-02-19. The broadcast started on February 17 Pacific time. The article confirms beta access. |
| `status` / `featured` | `deprecated` / `false` |
| `summary` | Grok generation with standard chat and a consumer Think beta. |
| `releaseHighlight` | The February beta introduced Grok 3 Think and DeepSearch. Grok 3 reached API general availability in April 2025. |
| `primaryUrl` / `primaryLabel` / `cardType` | [Grok 3 Beta launch article][x-3-card] / Grok 3 Beta — The Age of Reasoning Agents / `announcement-card` |
| Primary response | HTTP 200, `text/html; charset=utf-8`. The x.ai URL redirects to the vendor's spacexsi.com site. |

The launch broadcast metadata records February 18 at 03:58 UTC. The article is dated February 19. [Official launch broadcast][x-3-broadcast] · [Launch article][x-3-card]

The vendor safety index supplies no dedicated Grok 3 Model Card or System Card. xAI retired the `grok-3` API model on May 15, 2026. Requests to that slug route to Grok 4.3 with reasoning disabled. [Vendor safety index][x-safety-index] · [Retirement notice][x-3-retire]

**Secondary URLs.** [Official launch broadcast][x-3-broadcast] · [API release notes][x-3-api-start] · [Historical Management API response example][x-3-api] · [May 15 retirement notice][x-3-retire] · [Contemporary draft Risk Management Framework][x-3-rmf] · [Grok 2 release][x-2-launch] · [Successor launch with Grok 3 pretraining description][x-4-launch] · [Vendor safety index][x-safety-index]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `undisclosed`. xAI reports scaled next-token pretraining and reinforcement learning. The card substitute supplies no dense or mixture-of-experts classification. |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `false` / `null` / `null` / Undisclosed |
| `weights` / `license` | `proprietary` / Hosted xAI product and API. Standalone checkpoint license Undisclosed. |
| `contextWindowTokens` / `contextLabel` | 131,072 / Historical API maximum prompt length. The launch article separately states a 1M-token model context. |
| `maxOutputTokens` / `outputLabel` | `null` / Undisclosed in the checked official sources |
| `knowledgeCutoff` | Undisclosed in the checked official sources |
| `modalitiesIn` / `modalitiesOut` | `[text]` / `[text, structured]` for the historical API. The beta article reports image and video evaluations on a launch configuration. |
| `reasoningMode` / `reasoningNote` | `hybrid-toggle` for the consumer launch family. The Think button selected the beta reasoning configuration. The historical standard API slug lists reasoning as disabled. |
| `trainingDisclosure` / `trainingNotes` | `partial`. xAI reports Colossus pretraining and large-scale reinforcement learning for Think. It reports 10 times the compute of prior state-of-the-art models. Absolute compute, corpus composition, and dataset size are Undisclosed. |

xAI's API example lists function calling and structured outputs for `grok-3`. Its launch article reports image and video evaluation results and claims a 1M-token context. The API example lists text input and a 131,072-token prompt limit. The `preview` tracks refer to evidence from the beta launch. [Launch article][x-3-card] · [Historical Management API response example][x-3-api]

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `reasoning` | Think beta | xAI added a selectable reasoning configuration to consumer Grok. | `new` |
| `tool-use` | DeepSearch | The launch included a search and synthesis agent for eligible subscribers. | `new` |
| `long-context` | One-million-token launch claim | xAI states a 1M-token model context. The published API example has a lower prompt cap. | `upgraded` |
| `multimodal` | Image and video evaluations | The release reports MMMU and EgoSchema results for Grok 3 Beta. | `upgraded` |

**`deltaFromPredecessor`.** Grok 2 is the earlier external comparison point.

- Grok 3 introduced Think as a dedicated consumer beta mode.
- xAI reports an eightfold model-context increase over previous models in its Grok 3 launch article. The historical API example separately documents its prompt limit.
- DeepSearch added a dedicated research agent to the Grok 3 launch. [Grok 2 release][x-2-launch] · [Grok 3 Beta launch article][x-3-card] · [Historical Management API response example][x-3-api]

**Safety.** `framework` is the contemporary xAI draft Risk Management Framework, cited for context. `level` is Undisclosed. `findings` is empty because a Grok 3 assessment is unavailable in the checked official material.

- The launch article identifies scalable oversight and adversarial robustness as work in progress.
- The draft applies to future models. It supplies no Grok 3 threshold result or release assessment.

Limitations. Training was ongoing at the beta launch. Think and DeepSearch had subscription restrictions at launch. The historical standard API has a narrower input contract and prompt limit than the beta model description. [Grok 3 Beta launch article][x-3-card] · [Draft Risk Management Framework][x-3-rmf] · [Historical Management API response example][x-3-api]

**Vendor-reported benchmarks.** `cons@64` means the consensus result across 64 samples in the Think chart. The launch also lists separate non-thinking benchmark rows. [Grok 3 Beta launch article, Think chart and pretraining table][x-3-card]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| AIME 2025 | 93.3% | Grok 3 Beta Think, `cons@64` |
| GPQA Diamond | 84.6% | Grok 3 Beta Think, `cons@64` |
| LiveCodeBench | 79.4% | Grok 3 Beta Think, `cons@64`, 2024-10-01 through 2025-02-01 |
| MMLU-Pro | 79.9% | Grok 3 Beta, reasoning off. Prompt settings Undisclosed. |
| LOFT | 83.3% | Grok 3 Beta, reasoning off, 128K setting, average across 12 tasks |
| EgoSchema | 74.5% | Grok 3 Beta, reasoning off, video benchmark. Prompt settings Undisclosed. |

### Grok 4.7

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `grok-4-7` / Grok 4.7 / Grok 4.7 |
| `vendorId` / `vendorGroup` | `xai` / `xai` |
| `familyId` / `familyName` / `generation` | `grok` / Grok / `4.7` |
| `predecessorId` | `grok-3` |
| `releaseDate` / `cardDate` | 2026-09-21 / 2026-09-21 |
| `status` / `featured` | `current` / `true` |
| `summary` | Hosted reasoning model for long-running software engineering and knowledge work. |
| `releaseHighlight` | xAI released Grok 4.7 in the API, Grok Build, and Cursor. |
| `primaryUrl` / `primaryLabel` / `cardType` | [Grok 4.7 Model Card][x-47-card] / Grok 4.7 Model Card / `model-card-pdf` |
| Primary response | HTTP 200, `application/pdf`. The official HTML card links to this PDF on the vendor's media.x.ai host. |

**Secondary URLs.** [Vendor HTML card][x-47-html] · [Release announcement][x-47-launch] · [API model specifications][x-47-api] · [API release notes][x-47-api-start] · [Reasoning settings][x-reason] · [API model catalog and knowledge cutoff][x-models] · [June 2026 Frontier AI Framework][x-framework] · [Grok 4.6 release][x-46-launch]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `undisclosed`. The announcement describes a new, larger base model than Grok 4.6. Layer topology and routing are Undisclosed. |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `false` / `null` / `null` / Undisclosed |
| `weights` / `license` | `proprietary` / Hosted service under xAI's applicable consumer and enterprise terms and Acceptable Use Policy. |
| `contextWindowTokens` / `contextLabel` | 500,000 / 500,000 tokens in the public API |
| `maxOutputTokens` / `outputLabel` | `null` / The release notes specify no separate text output cap. Use the context limit for total capacity. |
| `knowledgeCutoff` | May 2026 in the API catalog. The card reports a June 2026 pretraining data cutoff and supplemental training data through August 2026. |
| `modalitiesIn` / `modalitiesOut` | `[text, image]` / `[text, structured]`. The API implements structured output in text. |
| `reasoningMode` / `reasoningNote` | `adaptive-effort`. The API supports `low`, `medium`, `high` by default, and `xhigh`. Reasoning remains enabled. |
| `trainingDisclosure` / `trainingNotes` | `partial`. The card describes public, internal, and rights-cleared data. It reports supervised fine-tuning, reinforcement learning, and supplemental training on curated data. Grok 4.6 generated some fine-tuning examples. Exact dataset totals, shares, and compute are Undisclosed. |

The API supports structured output and function calls. The card documents autonomous coding through Grok Build and Cursor. The checked model interfaces establish image input and agent tool use. The card's benchmark descriptions do not establish a general GUI-control interface for 4.7. [API model specifications][x-47-api] · [Grok 4.7 Model Card, §§1–3][x-47-card]

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `coding` | Longer coding tasks | The card reports 46.0% at high effort on SWE-Marathon v1.1. | `upgraded` |
| `reasoning` | Four API effort settings | The public endpoint exposes selectable reasoning depth. | `upgraded` |
| `agentic` | Knowledge-work evaluation | The model card reports results on a held-out legal-work suite. | `upgraded` |
| `safety` | Lower jailbreak compliance | At high effort, standard jailbreak compliance fell from 0.04% to 0.01% versus 4.6. | `upgraded` |

**`deltaFromPredecessor`.** Grok 3 is the historical comparison point in Edda. The 4.7 card names Grok 4.6 as the model it extends.

- The documented standard API moves from text input in Grok 3 to text and image input in Grok 4.7.
- The standard API moves from a non-thinking Grok 3 endpoint to four configurable reasoning levels in Grok 4.7. Grok 3 Think was a separate beta experience.
- The published API capacity moves from a 131,072-token prompt cap for Grok 3 to a 500,000-token context window for Grok 4.7. The documentation uses different scope labels.
- In the card's direct 4.6 comparison, DeepSWE v1.1 rises from 65.2% to 71.0% at high effort with the same mini-SWE harness. [Historical Management API response example][x-3-api] · [Grok 3 launch][x-3-card] · [Grok 4.7 API model specifications][x-47-api] · [Grok 4.7 Model Card, §§1–2][x-47-card]

**Safety.** `framework` is the xAI Frontier Artificial Intelligence Framework, June 2026. `level` is Undisclosed as an overall tier. The card reports scores below the framework's thresholds on the tested dual-use knowledge evaluations.

- At high effort, standard jailbreak compliance was 0.01%. The long-horizon suite reported 0.65%.
- At high effort, the internal multi-turn child safety suite reported 0.0% measured noncompliance for its tested dialogues.
- The general refusal suite reported 1.10% policy failures at high effort. Grok 4.6 scored 0.93% under that metric.
- The card describes layered safeguards, including safety tuning and runtime filters on some deployment surfaces.

Limitations. The card specifies human oversight and expert validation for high-stakes autonomous decisions. It reports residual jailbreak failures. Runtime safeguards depend on the deployment surface. [Grok 4.7 Model Card, §§1 and 7–9][x-47-card] · [Frontier Artificial Intelligence Framework][x-framework]

**Vendor-reported benchmarks.** The model card reports the deployed checkpoint unless the benchmark states an exception. Scores that use the vendor's agent include harness behavior. [Grok 4.7 Model Card, §§2–4][x-47-card]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| CursorBench 4.0 | 46.3% | `xhigh`, long-horizon Cursor tasks |
| DeepSWE v1.1 | 71.0% | `high`, mini-SWE-agent harness, 113 tasks |
| Terminal-Bench 4.0 | 38.0% | `xhigh`, Grok Build harness, task success rate |
| SWE-Marathon v1.1 | 46.0% | `high`, native agent harness, eight trials per task |
| Legal Agent Benchmark | 19.6% | `xhigh`, Valkyrie harness, 120 held-out tasks, internet disabled, two judges |
| EEBench | 66.0% | `xhigh`, Grok Build harness. The card attributes the evaluation to Atopile. |

## Source files

The primary URLs above are the archive candidates. This report uses links to the vendor documents.

[g-index]: https://deepmind.google/models/model-cards/
[g-models]: https://ai.google.dev/gemini-api/docs/models
[g-change]: https://ai.google.dev/gemini-api/docs/changelog
[g-computer]: https://ai.google.dev/gemini-api/docs/computer-use
[g-25-card]: https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-5-Pro-Model-Card.pdf
[g-25-launch]: https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-model-thinking-updates-march-2025/
[g-25-ga]: https://blog.google/products-and-platforms/products/gemini/gemini-2-5-model-family-expands/
[g-25-preview]: https://blog.google/products-and-platforms/products/gemini/gemini-2-5-pro-latest-preview/
[g-25-report]: https://storage.googleapis.com/deepmind-media/gemini/gemini_v2_5_report.pdf
[g-25-api]: https://ai.google.dev/gemini-api/docs/models/gemini-2.5-pro
[g-38-card]: https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-8-Flash-Model-Card.pdf
[g-38-html]: https://deepmind.google/models/model-cards/gemini-3-8-flash/
[g-38-launch]: https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/
[g-38-api]: https://ai.google.dev/gemini-api/docs/models/gemini-3.8-flash
[g-38-guide]: https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.8
[g-38-eval]: https://storage.googleapis.com/deepmind-media/gemini/gemini_3-8_flash_model_evaluation.pdf
[g-37-card]: https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-7-Flash-Model-Card.pdf
[g-36-card]: https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-6-Flash-Model-Card.pdf
[g-35-card]: https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-5-Flash-Model-Card.pdf
[g-3f-card]: https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-Flash-Model-Card.pdf
[g-3p-card]: https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-Pro-Model-Card.pdf
[g-a-card]: https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-4-Argon-Model-Card.pdf
[g-a-html]: https://deepmind.google/models/model-cards/gemini-4-argon/
[g-a-launch]: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/
[g-a-ga]: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/
[g-a-api]: https://ai.google.dev/gemini-api/docs/models/gemini-4-argon
[g-a-guide]: https://ai.google.dev/gemini-api/docs/whats-new-gemini-4-argon
[g-a-eval]: https://storage.googleapis.com/deepmind-media/gemini/gemini_4_argon_model_evaluation.pdf
[g-a-safe]: https://storage.googleapis.com/deepmind-media/gemini/gemini_4_safety_report.pdf
[g-c-card]: https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-4-Carbon-Model-Card.pdf
[g-n-card]: https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-4-Neon-Model-Card.pdf
[g-n-html]: https://deepmind.google/models/model-cards/gemini-4-neon/
[g-n-launch]: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/
[g-n-api]: https://ai.google.dev/gemini-api/docs/models/gemini-4-neon
[g-n-guide]: https://ai.google.dev/gemini-api/docs/whats-new-gemini-4-neon
[g-n-eval]: https://storage.googleapis.com/deepmind-media/gemini/gemini_4_neon_model_evaluation.pdf
[g-n-safe]: https://storage.googleapis.com/deepmind-media/gemini/gemini_4_neon_safety_report.pdf
[m-download]: https://ai.meta.com/resources/models-and-libraries/llama-downloads/
[m-muse]: https://ai.meta.com/blog/introducing-model-meta-superintelligence-labs/
[m-3-launch]: https://ai.meta.com/blog/meta-llama-3/
[m-31-card]: https://huggingface.co/meta-llama/Llama-3.1-405B-Instruct
[m-31-first]: https://github.com/meta-llama/llama-models/commit/1f0feb795a4130697ced243fb53051670d591653
[m-31-launch]: https://ai.meta.com/blog/meta-llama-3-1/
[m-31-report]: https://arxiv.org/pdf/2407.21783
[m-31-prompt]: https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/prompt_format.md
[m-31-license]: https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/LICENSE
[m-seq]: https://github.com/meta-llama/llama-models/blob/main/models/sku_types.py
[m-s-card]: https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct
[m-m-card]: https://huggingface.co/meta-llama/Llama-4-Maverick-17B-128E-Instruct
[m-4-card]: https://github.com/meta-llama/llama-models/blob/main/models/llama4/MODEL_CARD.md
[m-4-first]: https://github.com/meta-llama/llama-models/commit/5fdf83110cc9daa7435dfba6eb304892cc0041b8
[m-4-launch]: https://ai.meta.com/blog/llama-4-multimodal-intelligence/
[m-4-prompt]: https://github.com/meta-llama/llama-models/blob/main/models/llama4/prompt_format.md
[m-4-license]: https://github.com/meta-llama/llama-models/blob/main/models/llama4/LICENSE
[x-2-launch]: https://x.ai/news/grok-2
[x-3-card]: https://x.ai/news/grok-3
[x-3-broadcast]: https://x.com/i/broadcasts/1gqGvjeBljOGB
[x-3-api-start]: https://docs.grok.com/developers/release-notes#grok-3-models-launch-on-api
[x-3-api]: https://docs.grok.com/developers/rest-api-reference/management/auth
[x-3-retire]: https://docs.grok.com/developers/migration/may-15-retirement
[x-3-rmf]: https://data.x.ai/2025.02.20-RMF-Draft.pdf
[x-4-launch]: https://x.ai/news/grok-4
[x-4-card]: https://data.x.ai/2025-08-20-grok-4-model-card.pdf
[x-46-launch]: https://x.ai/news/grok-4-6
[x-47-card]: https://media.x.ai/v1/website/card4p7-3a96f40b.pdf
[x-47-html]: https://spacexsi.com/safety/model-cards/grok-4-7
[x-47-launch]: https://x.ai/news/grok-4-7
[x-47-api]: https://docs.grok.com/developers/models/grok-4.7
[x-47-api-start]: https://docs.grok.com/developers/release-notes#grok-47
[x-models]: https://docs.grok.com/developers/models
[x-reason]: https://docs.grok.com/developers/model-capabilities/text/reasoning
[x-framework]: https://media.x.ai/v1/website/xai-frontier-artificial-intelligence-framework-30-june-2026-f1f0c916.pdf
[x-safety-index]: https://spacexsi.com/safety
