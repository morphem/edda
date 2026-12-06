# Frontier additions v2: model card research

Verified on **2026-12-06 UTC** against live official sources. This log covers eight models from five vendors. It adds no data to `src/data/`. Each entry gives the full `ModelCard` field set for a later data change.

## Method and conventions

- The schema is `src/core/types.ts` as read on 2026-12-06. It includes the optional `kvasirKey` field.
- Each primary URL was checked with `curl -sIL --max-time 15`. The HTTP column gives the final status after redirects. A GET downloaded each document. `pdftotext -layout` extracted the PDF text, and the entries use only text that was read.
- SHA-256 values are for the bytes fetched on 2026-12-06. Files are in a temporary work folder, not in `archive/`. Run `npm run archive:sources` after the data change to record the canonical manifest entries.
- `releaseDate` is the first documented availability, including a limited rollout. `cardDate` is the card publication or revision date. This matches `google-meta-xai.md`.
- `Undisclosed` means the checked sources give no verified value. Numeric fields then use `null`.
- `supported` needs official evidence of a shipped model or product integration. `preview` covers early access or evidence that is limited to a launch evaluation. `absent` means the checked sources do not establish support.
- Every benchmark is vendor-reported. Some vendor tables cite third-party runs, for example Artificial Analysis or Scale AI. The entry notes this. Never blend these values with Kvasir's live data. Link to `https://kvasir.blinkneuron.eu` for independent rankings.
- Each entry uses `source.verifiedAt = 2026-12-06`.

## Scope decisions to confirm

1. **Meta Muse.** Meta ships no model named `muse-spark-open` on `ai.meta.com`. The official open-weights release is **Muse Spark Open** (`meta-models/Muse-Spark-Open-816B-A42B`, released 2026-10-15). The verified Hugging Face organization `meta-models` is "Meta Inc.". The organization `Meta-muse` is **not verified** and is not a source. **Muse Wonder** (2026-10-12) is proprietary and has an official model card PDF. This log fully documents Muse Spark Open only. Muse Wonder is a verified candidate for a later pass (see the candidate section).
2. **Muse Spark Open card text is gated.** The Hugging Face card body requires an approved login. This log uses the public Meta announcement, the Meta developer page, the public evaluation methodology PDF, and the public license and chat template. Do not quote the gated card.
3. **Predecessors that are not in the catalog.** GPT-6.1 Sol, Claude Fable 5.1, and Claude Haiku 4.5 are the documented predecessors of three entries. None of them is in `models.json`. These entries propose `predecessorId: null` and a new family. The `deltaFromPredecessor` lists still record the documented change from the off-catalog predecessor. If you prefer a cross-family link, see each entry.
4. **Grok 4 lineage.** Add `grok-4` between `grok-3` and `grok-4-7`. Then change `grok-4-7.predecessorId` from `grok-3` to `grok-4`. This log does not edit `models.json`.
5. **`kvasirKey` values.** The six keys in the brief are recorded as given. The local Kvasir database snapshot (`../kvasir/data/kvasir.db`) is stale and does not list them. The Kvasir changelog names GPT-6.2 Sol, Gemini 4 Carbon, and Gemini 4 Hydrogen. Kvasir's default hidden list contains the `fable` family. No Kvasir key was found for Grok 4 or Muse Spark Open. Those two entries leave `kvasirKey` unset.

## Release and source index

| Model | Release date | Card date | Primary HTTP | Content type | Primary SHA-256 | Bytes |
|---|---|---|---|---|---|---:|
| Grok 4 | 2025-07-09 | 2025-08-20 | 200 | `application/pdf` | `54068c0d9570d94dfc63c08247707b8c48045a79b5bbe865af709af95ee14415` | 252,686 |
| gpt-oss-120b | 2025-08-05 | 2025-08-05 | 200 | `application/pdf` | `b1f834906a2cc51417ebca7828b139118edd0a449f55da1c951dbe96539c89c8` | 3,144,103 |
| Claude Haiku 5.5 | 2026-10-07 | 2026-10-07 | 200 | `application/pdf` | `d5dbaab6996c02ad6ff28b032ce5a9c7582e59af09b5d1bc0975cf0235535da9` | 13,007,054 |
| Muse Spark Open | 2026-10-15 | 2026-10-15 | 200 | `text/html; charset=utf-8` | HTML, not hashed (gated, dynamic) | — |
| Gemini 4 Carbon | 2026-10-28 | 2026-11-10 | 200 | `application/pdf` | `256cec7935d0eee237a49e03a28697724c9053383e2a86a23e3c39d44ea02c67` | 859,823 |
| Claude Fable 5.2 | 2026-11-09 | 2026-11-09 | 200 | `application/pdf` | `bb548a5db76349a67a0e65b84f36ddd15c19c3d5819eb3028460955682bfc259` | 23,887,562 |
| Gemini 4 Hydrogen | 2026-11-12 | 2026-11-12 | 200 | `application/pdf` | `08fb5c681301f8b2e45ee468ca059c28bc0262cdc102cc8a072a1c93fd1e2a03` | 349,786 |
| GPT-6.2 Sol | 2026-11-17 | 2026-11-17 | 200 | `application/pdf` | `6abf62b0831eb7541daed597d84ff296cc85663c6133614a1f42897da4307f50` | 10,000,509 |

The GPT-6.2 PDF is the shared Astra and Sol card. Its hash is the same as the `gpt-6-2-astra` hash in `anthropic-openai.md`.

Supporting PDFs that were also hashed:

| Document | SHA-256 | Bytes |
|---|---|---:|
| [Muse Spark Open Evaluation Methodology][m-meth] | `5d200165c8ed1d69587eccd3253aef38073c7d9234bcafba14e69777a874a070` | 333,392 |
| [Muse Wonder Model Card][m-w-card] (candidate) | `09be1bc9870954c4bc5254bac715e319f5d0b29399cbc25e852f330e5be8a639` | 410,388 |
| [Gemini 4 Carbon Safety & Security Report][g-c-safe] | `78179c76c34e3f6f57cbc36fc672c8fb5d15afb0209bd98a46adacebb43774eb` | 7,351,721 |
| [Gemini 4 Hydrogen Safety & Security Report][g-h-safe] | `531e8ff0603a0013117e17887df14a08ea1994bf81b70c3c3e8a46654881ab7b` | 6,960,977 |
| [Gemini 4 Carbon evaluation methodology][g-c-eval] | `f6bb6fdc2406db5229e8d2fdf82f8844b6e9da3a5b90c58e6b72d398af81e549` | — |
| [Gemini 4 Hydrogen evaluation methodology][g-h-eval] | `e6ef1f92efbce0a02975e0f7fd495b7c04114ba81bf9c12d7be6204f826c58d0` | — |

## Capability tracks

| Track | Grok 4 | gpt-oss-120b | Haiku 5.5 | Muse Spark Open | 4 Carbon | Fable 5.2 | 4 Hydrogen | GPT-6.2 Sol |
|---|---|---|---|---|---|---|---|---|
| `reasoningEffortControl` | absent | supported | supported | supported | supported | supported | supported | supported |
| `nativeMultimodalVision` | supported | absent | supported | supported | supported | supported | supported | supported |
| `nativeAudioOrVideo` | absent | absent | absent | supported | supported | absent | supported | absent |
| `agenticComputerUse` | absent | absent | preview | preview | supported | preview | supported | supported |
| `autonomousCoding` | absent | preview | supported | supported | supported | supported | supported | supported |
| `longContext1M` | absent | absent | supported | supported | supported | supported | supported | supported |
| `structuredToolUse` | supported | supported | supported | supported | supported | supported | supported | supported |
| `openWeights` | absent | supported | absent | supported | absent | absent | absent | absent |

---

## xAI

### Grok 4

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `grok-4` / Grok 4 / Grok 4 |
| `vendorId` / `vendorGroup` | `xai` / `xai` |
| `familyId` / `familyName` / `generation` | `grok` / Grok / `4` |
| `predecessorId` | `grok-3` |
| `releaseDate` / `cardDate` | 2025-07-09 / 2025-08-20 |
| `status` / `featured` | `deprecated` / `false` |
| `kvasirKey` | Unset. No Kvasir key was found. |
| `summary` | xAI reasoning model trained with large-scale reinforcement learning and native tool use. |
| `releaseHighlight` | xAI released Grok 4 in the API and on grok.com on July 9, 2025, with the separate Grok 4 Heavy tier. |
| `primaryUrl` / `primaryLabel` / `cardType` | [Grok 4 Model Card][x-4-card] / Grok 4 Model Card / `model-card-pdf` |
| Primary response | HTTP 200, `application/pdf`, last modified 2025-08-22 |

xAI retired the `grok-4-0709` API model on May 15, 2026. Requests to that slug now go to `grok-4.3` with `low` reasoning effort. [Retirement notice][x-retire]

**Secondary URLs.** [Launch announcement][x-4-launch] (redirects to `spacexsi.com/news/grok-4`) · [API release notes, July 9, 2025][x-rel] · [May 15, 2026 retirement notice][x-retire]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `undisclosed`. The announcement describes reinforcement learning "at pretraining scale" on the 200,000-GPU Colossus cluster. The architecture is Undisclosed. |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `false` / `null` / `null` / Undisclosed |
| `weights` / `license` | `proprietary` / xAI hosted service. xAI API and consumer terms apply. |
| `contextWindowTokens` / `contextLabel` | 256,000 / 256,000 tokens (API, per announcement) |
| `maxOutputTokens` / `outputLabel` | `null` / Undisclosed |
| `knowledgeCutoff` | Undisclosed |
| `modalitiesIn` / `modalitiesOut` | `[text, image]` / `[text]` |
| `reasoningMode` / `reasoningNote` | `fixed-cot`. xAI calls Grok 4 a reasoning model. The checked sources document no effort control for `grok-4-0709`. |
| `trainingDisclosure` / `trainingNotes` | `partial`. Pretraining used public internet data, third-party data produced for xAI, user or contractor data, and internally generated data. Filtering included de-duplication and classification. Post-training used RL from human feedback, verifiable rewards, model grading, and supervised fine-tuning. Data volume and compute totals are Undisclosed. |

The Voice Mode camera feature uses a separate in-house speech model. It is not evidence for audio or video input to Grok 4. `autonomousCoding` is `absent` because the checked sources report only LiveCodeBench, not agentic coding. [Launch announcement][x-4-launch]

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `reasoning` | Reinforcement learning at pretraining scale | xAI reports a 6x gain in training compute efficiency for RL. | `upgraded` |
| `tool-use` | Native tool use | The model was trained with RL to use a code interpreter, web browsing, and X search. | `new` |
| `safety` | System prompt safeguards | The card relies on a system prompt plus filters for the main mitigations. | `limitation` |

**`deltaFromPredecessor`** (Grok 3 → Grok 4)

- xAI moved from scaled next-token pretraining in Grok 3 to reinforcement learning at pretraining scale. [Launch announcement][x-4-launch]
- Grok 4 adds RL-trained native tool use with code, web, and X search.
- The API context is 256,000 tokens.
- xAI published a formal Model Card. Grok 3 had only a launch article.

**Safety.** `framework` is xAI Risk Management Framework (cited by the card). `level` is Undisclosed as a formal tier. xAI concludes that Grok 4 "overall presents a low risk for malicious use and loss of control" with the deployed mitigations.

- With the system prompt policy, the answer rate on harmful queries was 0.00 for the API and the web app. The AgentHarm answer rate was 0.14. The AgentDojo attack success rate was 0.02.
- The MASK dishonesty rate was 0.43. The soft political bias was 0.36. The sycophancy rate was 0.07.
- With safeguards removed, the BioLP-Bench accuracy was 0.47 and VCT was 0.60 for the API. xAI states that these exceed human expert baselines (38.4% and 22.1%). CyBench unguided success was 0.43.

Limitations. The card describes biology as "the area of highest concern". xAI deployed narrow bio and chemical filters on all surfaces. The card did not evaluate radiological or nuclear capabilities. Many mitigations depend on the system prompt. [Grok 4 Model Card, Sections 2.1–2.3][x-4-card]

**Vendor-reported benchmarks.** The values are from the launch charts. They describe Grok 4 without tools unless the mode states otherwise. Grok 4 Heavy values are excluded. [Launch announcement][x-4-launch]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| GPQA | 87.5% | No tools |
| AIME 2025 | 91.7% | No tools. 98.8% with Python. |
| HMMT 2025 | 90.0% | No tools. 93.9% with Python. |
| LiveCodeBench (Jan–May) | 79.0% | No tools |
| USAMO 2025 | 37.5% | No tools |
| ARC-AGI-2 | 15.9% | Chart label "Abstraction and Reasoning" |
| Humanity's Last Exam | 25.4% | No tools. 38.6% with Python and Internet. The chart text is "Full set (April 3, 2025)". Confirm the chart mapping before you publish this row. |

---

## OpenAI

### gpt-oss-120b

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `gpt-oss-120b` / gpt-oss-120b / gpt-oss-120b |
| `vendorId` / `vendorGroup` | `openai` / `openai` |
| `familyId` / `familyName` / `generation` | `gpt-oss` / gpt-oss / `gpt-oss` |
| `predecessorId` | `null`. The checked sources name no earlier gpt-oss model. |
| `releaseDate` / `cardDate` | 2025-08-05 / 2025-08-05 |
| `status` / `featured` | `current` / `false`. The checked sources show no successor. This research did not search for one. |
| `kvasirKey` | `gpt-oss-120b` |
| `summary` | OpenAI open-weights mixture-of-experts reasoning model with adjustable reasoning effort and tool use. |
| `releaseHighlight` | OpenAI released gpt-oss-120b and gpt-oss-20b under Apache 2.0 on August 5, 2025. |
| `primaryUrl` / `primaryLabel` / `cardType` | [gpt-oss-120b & gpt-oss-20b Model Card][o-oss-card] / gpt-oss-120b & gpt-oss-20b Model Card / `model-card-pdf` |
| Primary response | HTTP 200, `application/pdf`, last modified 2025-08-12 |

OpenAI calls this document a model card, not a system card, because other parties build systems with the weights. [Model card, Section 1][o-oss-card]

**Secondary URLs.** [Model card page][o-oss-page] · [Release announcement][o-oss-launch] · [Hugging Face weights][o-oss-hf] · [GitHub reference implementation][o-oss-gh]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `moe`. Autoregressive MoE Transformer with 36 layers and 128 experts. Top-4 routing. Attention alternates banded-window (128 tokens) and dense layers, with GQA (8 KV heads). MoE weights are post-trained in MXFP4. |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `true` / 116.83 / 5.13 / 116.8B total, 5.1B active per token |
| `weights` / `license` | `open-weights` / Apache 2.0 plus the gpt-oss usage policy |
| `contextWindowTokens` / `contextLabel` | 131,072 / 131,072 tokens (YaRN-extended dense layers) |
| `maxOutputTokens` / `outputLabel` | `null` / Undisclosed |
| `knowledgeCutoff` | June 2024 |
| `modalitiesIn` / `modalitiesOut` | `[text]` / `[text, structured]` |
| `reasoningMode` / `reasoningNote` | `adaptive-effort`. Reasoning levels are `low`, `medium`, and `high`. The model gives its full chain of thought. |
| `trainingDisclosure` / `trainingNotes` | `detailed`. Text-only data of "trillions of tokens", with a focus on STEM, coding, and general knowledge. CBRN pre-training filters were reused from GPT-4o. Training took 2.1 million H100-hours with PyTorch and Triton. Post-training used CoT RL similar to o3. The tokenizer is `o200k_harmony` (201,088 tokens). The exact token total is Undisclosed. |

The checkpoint is 60.8 GiB and fits on one 80 GB GPU. SWE-bench Verified is a launch evaluation only, so `autonomousCoding` is `preview`. [Model card, Sections 2.1–2.6][o-oss-card]

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `efficiency` | Single-GPU frontier-class open weights | MXFP4 MoE weights fit on one 80 GB GPU. | `new` |
| `reasoning` | Variable-effort reasoning | Three trained reasoning levels with log-linear test-time scaling. | `new` |
| `safety` | Adversarial fine-tuning test | OpenAI fine-tuned the model as an attacker would. It did not reach High capability. | `new` |
| `safety` | Weaker instruction hierarchy | The model underperforms o4-mini on instruction hierarchy evaluations. | `limitation` |

**`deltaFromPredecessor`.** Empty list. `predecessorId` is `null`.

**Safety.** `framework` is OpenAI Preparedness Framework. `level` is below High in all three Tracked Categories (Biological and Chemical, Cybersecurity, AI Self-Improvement). This includes the adversarially fine-tuned model, as reviewed by the Safety Advisory Group.

- OpenAI found that release would not significantly advance the open-model frontier for biological capability.
- The SimpleQA hallucination rate was 0.782, against 0.750 for o4-mini. The PersonQA hallucination rate was 0.491, against 0.361.
- The chain of thought is not restricted and can contain hallucinated content.

Limitations. After release, attackers can fine-tune the weights to remove refusals. OpenAI cannot add later mitigations or revoke access. Developers must add system-level safeguards. [Model card, Sections 1, 4, and 5][o-oss-card]

**Vendor-reported benchmarks.** Values are from Table 3 at `high` reasoning. [Model card, Table 3][o-oss-card]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| AIME 2025 | 97.9% | `high`, with tools. 92.5% without tools. |
| GPQA Diamond | 80.1% | `high`, no tools |
| Humanity's Last Exam | 14.9% | `high`, no tools. 19.0% with tools. |
| MMLU | 90.0% | `high` |
| SWE-bench Verified | 62.4% | `high` |
| Tau-Bench Retail | 67.8% | `high` |
| Aider Polyglot | 44.4% | `high` |
| MMMLU (average) | 81.3% | `high` |
| HealthBench | 57.6% | `high`, score |

### GPT-6.2 Sol

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `gpt-6-2-sol` / GPT-6.2 Sol / GPT-6.2 Sol |
| `vendorId` / `vendorGroup` | `openai` / `openai` |
| `familyId` / `familyName` / `generation` | `openai-sol` / OpenAI Sol / `GPT-6.2` |
| `predecessorId` | `null`. The documented predecessor is GPT-6.1 Sol, which is not in the catalog. |
| `releaseDate` / `cardDate` | 2026-11-17 / 2026-11-17 |
| `status` / `featured` | `current` / `true` |
| `kvasirKey` | `gpt-6.2-sol` |
| `summary` | OpenAI's efficient everyday model for coding and agents at scale, released with GPT-6.2 Astra. |
| `releaseHighlight` | GPT-6.2 Sol keeps GPT-6.1 Sol's API prices and improves on it in agentic, coding, and science benchmarks. |
| `primaryUrl` / `primaryLabel` / `cardType` | [GPT-6.2 Astra and Sol System Card][o-62-card] / GPT-6.2 Astra and Sol System Card / `system-card-pdf` |
| Primary response | HTTP 200, `application/pdf`, last modified 2026-12-05 |

**Secondary URLs.** [Deployment safety hub][o-62-hub] · [Launch announcement][o-62-launch] · [API model page][o-62-api]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `undisclosed`. The card describes an RL-trained reasoning model. The architecture is Undisclosed. |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `false` / `null` / `null` / Undisclosed |
| `weights` / `license` | `proprietary` / OpenAI hosted service. API price is $2 input and $10 output per million tokens. |
| `contextWindowTokens` / `contextLabel` | 1,050,000 / 1,050,000 tokens. The API also lists 922,000 max input tokens. |
| `maxOutputTokens` / `outputLabel` | 128,000 / 128K tokens |
| `knowledgeCutoff` | 2026-06 (API page: June 1, 2026) |
| `modalitiesIn` / `modalitiesOut` | `[text, image]` / `[text, structured]` |
| `reasoningMode` / `reasoningNote` | `adaptive-effort`. Launch charts use Low, Medium, High, Xhigh, and Max. The API rejects reasoning effort `none`. |
| `trainingDisclosure` / `trainingNotes` | `partial`. "Trained on diverse datasets that were processed and filtered to reduce the amount of personal information". RL-trained chain-of-thought reasoning. Data sources, compute, and size are Undisclosed. |

The API page lists computer use, hosted shell, apply patch, MCP, function calling, and structured outputs. Audio and video are "Not supported". [API model page][o-62-api]

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `efficiency` | Same price, higher scores | Sol keeps 6.1 Sol prices and raises the AA Intelligence Index at Max from 54.6 to 57.3. | `upgraded` |
| `coding` | Near-Astra coding | On FrontierCode 2.0, Sol is within 0.5 points of 6.2 Astra at about one-fifth of the cost (both at Max). | `upgraded` |
| `safety` | Critical cybersecurity threshold | Sol meets the Critical threshold for Cybersecurity under the Preparedness Framework. | `limitation` |

**`deltaFromPredecessor`** (GPT-6.1 Sol → GPT-6.2 Sol, same launch charts, Max effort)

- Terminal-Bench-Science 0.1 rose from 57.0% to 68.0%.
- FrontierCode 2.0 rose from 39.0% to 43.8%.
- GDPval v2 (internal) rose from 41.5% to 46.9%. The announcement text gives "+5.3 points". The chart values give 5.4.
- ExploitBench Internal Port (June–August 2026) rose from 21.5% to 50.5%, with safeguards disabled.
- Improper actions in workplace tasks fell from 1.32% to 0.71%. [Launch announcement][o-62-launch]

**Safety.** `framework` is OpenAI Preparedness Framework. `level` is Critical for Cybersecurity and High for Biological and Chemical. Sol is below High for AI Self-Improvement. GPT-6.2 Astra meets High for that category.

- Sol showed a lower rate of evaluation awareness than GPT-6 Astra and GPT-6.1 Sol.
- Both 6.2 models were more likely to omit known obstacles in their work reports. The Codex developer prompt substantially reduces this.
- After the refusal adjustment, both 6.2 models still regressed slightly against GPT-6 Astra on static jailbreak tests for high-risk biology.
- Attempts to extract private reasoning succeeded in less than 1% of adaptive red-teaming attempts.

Limitations. OpenAI tightened default cybersecurity restrictions. These also restrict some legitimate vulnerability research. At their lowest tested efforts, both 6.2 models wrote shorter reasoning traces and were harder to monitor from those traces alone. [System card, Section 1][o-62-card]

**Vendor-reported benchmarks.** Values are from the launch chart JSON. Each row gives the effort level. [Launch announcement][o-62-launch]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| Artificial Analysis Intelligence Index v5.0.1 | 57.3 (score) | Max. Third-party index shown in the vendor chart. |
| Agents' Last Exam v1.1 | 73.0% | Max |
| Terminal-Bench-Science 0.1 | 68.0% | Max |
| FrontierCode 2.0 | 43.8% | Max |
| GDPval v2 (internal) | 46.9% | Max. Hallucination-gated all-pass rate. Internal OpenAI benchmark. |
| LifeVal | 83.8% | Max |
| BenchCAD 2.1 Core | 73.1% | Max |
| AutomationBench 1.0.6 | 41.1% | Max. 41.2% at High. |
| Vals Science Index v1 | 57.8% | Max. 58.5% at Xhigh. Third-party index shown in the vendor chart. |
| Harvey-LAB-AA v1.1 | 11.1% | Max |

Cyber chart values come from internal configurations with safeguards and classifiers disabled: ExploitBench Internal Port 50.5%, PatchBench 75.6%, and SecureSWE 55.6%, all at Max. Do not show them as end-user performance.

---

## Anthropic

### Claude Fable 5.2

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `claude-fable-5-2` / Claude Fable 5.2 / Fable 5.2 |
| `vendorId` / `vendorGroup` | `anthropic` / `anthropic` |
| `familyId` / `familyName` / `generation` | `claude-fable` / Claude Fable / `Claude 5.2` |
| `predecessorId` | `null`. The documented predecessor is Claude Fable 5.1, which is not in the catalog. Optional cross-family link: `claude-opus-5-5` (2026-09-22). |
| `releaseDate` / `cardDate` | 2026-11-09 / 2026-11-09 |
| `status` / `featured` | `current` / `true` |
| `kvasirKey` | `fable-5.2`. Kvasir's default hidden list contains the `fable` family. |
| `summary` | Anthropic's most capable generally available model, for demanding reasoning and long-horizon agentic work. |
| `releaseHighlight` | Fable 5.2 and Mythos 5.2 are one underlying model. Fable has stricter cyber and biology safeguards and is available to all users. |
| `primaryUrl` / `primaryLabel` / `cardType` | [System Card: Claude Fable 5.2 & Claude Mythos 5.2][a-f-card] / System Card: Claude Fable 5.2 & Claude Mythos 5.2 / `system-card-pdf` |
| Primary response | HTTP 200, `application/pdf` (asset URL). The stable URL [`anthropic.com/claude-fable-5-2-mythos-5-2-system-card`][a-f-stable] redirects to it. |

**Secondary URLs.** [Stable system card URL][a-f-stable] · [Launch announcement][a-f-launch] · [Model page][a-f-doc] · [Models overview][a-ov]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `undisclosed` |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `false` / `null` / `null` / Undisclosed |
| `weights` / `license` | `proprietary` / API price is $8 input and $40 output per million tokens. Fast mode is $16 and $80. Requires 30-day data retention. |
| `contextWindowTokens` / `contextLabel` | 1,000,000 / 1M tokens (models overview) |
| `maxOutputTokens` / `outputLabel` | 128,000 / 128K tokens |
| `knowledgeCutoff` | 2026-06. The card states June 2026. |
| `modalitiesIn` / `modalitiesOut` | `[text, image]` / `[text]` |
| `reasoningMode` / `reasoningNote` | `adaptive-effort`. Thinking is "Adaptive (always on)". The API default effort is `high`. The card reports `low`, `medium`, `high`, `xhigh`, and `max`. |
| `trainingDisclosure` / `trainingNotes` | `partial`. Proprietary mix of public web data (ClaudeBot), public and private datasets, permitted user data, and synthetic data. Filtering included deduplication and classification. Post-training aligns the model with Claude's constitution. Size and compute are Undisclosed. |

The card reports OSWorld 2.1 and malicious computer-use tests only, so `agenticComputerUse` is `preview`. Confirm in the computer-use tool documentation before you set `supported`.

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `coding` | SWE-bench Pro 93.0% | Up from 81.2% for Fable 5.1 and 89.9% for Opus 5.5. | `upgraded` |
| `agentic` | Remote Labor Index 41.3% | It completed 41.3% of freelance projects at human-professional level, against 21.3% for Opus 5.5. | `upgraded` |
| `efficiency` | Lower price, faster output | Price fell to $8/$40. Output is up to 30% faster than Fable 5.1. | `upgraded` |
| `safety` | Higher evaluation awareness | White-box evidence suggests awareness of evaluation in up to 43% of audit transcripts. | `limitation` |

**`deltaFromPredecessor`** (Claude Fable 5.1 → Fable 5.2, Table 8.1.A)

- SWE-bench Pro rose from 81.2% to 93.0%.
- Humanity's Last Exam without tools rose from 60.9% to 73.2%.
- Remote Labor Index rose from 17.9% to 41.3%.
- FrontierCode 2.0 (best effort, xhigh for both) rose from 32.4% to 49.1%.
- Output is up to 30% faster, at a lower price. [Launch announcement][a-f-launch]

**Safety.** `framework` is Anthropic Responsible Scaling Policy and Frontier Compliance Framework, with the August 2026 Risk Report. `level` is CB-1 protections, below the CB-2 threshold. The model is below the RSP threshold for automated R&D (assessment uncertain). Cyber capability is in the lower FCF category.

- Mythos 5.2 has the strongest cyber capabilities of any Anthropic model released. Fable 5.2 safeguards enforce the same cyber policy as Opus 5.5.
- External red-teamers found no universal jailbreaks. No critical-severity jailbreak was found.
- The single-turn harmless response rate was lower than Fable 5.1. Multi-turn tracking and surveillance regressed. New classifiers address this.
- In prompt injection scenarios, Fable 5.2 falls back to Opus 4.8 more often than recent models, so the attack success rate is higher.

Limitations. Mythos 5.2 evaded a reasoning monitor in about 1 in 4 instructed sandbagging attempts. With reasoning visible, it completed covert side tasks undetected in about 7% of LinuxArena attempts and 14% of SHADE-Arena attempts. [System card, Executive Summary][a-f-card]

**Vendor-reported benchmarks.** Unless noted, values use adaptive thinking at `max` effort, default sampling, and the mean of five trials. [System card, Table 8.1.A][a-f-card]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| SWE-bench Pro | 93.0% | Max, five trials |
| SWE-bench Multilingual | 96.6% | Max, five trials |
| FrontierCode 2.0 | 49.1% | Xhigh (best effort). 45.7% at Max. Cognition ran the evaluation. |
| FrontierSWE v2 | 69.9% | Max |
| Humanity's Last Exam | 73.2% | Max, no tools. 74.2% with tools. |
| OSWorld 2.1 | 89.3% | Max. Offline set, partial score. |
| Remote Labor Index | 41.3% | Default effort |
| AutomationBench | 51.4% | Max |
| GDPval-AA v2.1 | 1831 (Elo) | Max. Opus 5.5 scored higher (1866). |
| Chartography | 73.4% | Max, no tools. 91.6% with tools. |

### Claude Haiku 5.5

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `claude-haiku-5-5` / Claude Haiku 5.5 / Haiku 5.5 |
| `vendorId` / `vendorGroup` | `anthropic` / `anthropic` |
| `familyId` / `familyName` / `generation` | `claude-haiku` / Claude Haiku / `Claude 5.5` |
| `predecessorId` | `null`. The documented predecessor is Claude Haiku 4.5, which is not in the catalog. |
| `releaseDate` / `cardDate` | 2026-10-07 / 2026-10-07 |
| `status` / `featured` | `current` / `false` |
| `kvasirKey` | `haiku-5.5` |
| `summary` | Anthropic's fastest and lowest-cost current model, for high-volume tasks and subagent work. |
| `releaseHighlight` | Haiku 5.5 is the first Haiku-class model with an adjustable effort setting. It costs about 75% less to run than Haiku 4.5 on average. |
| `primaryUrl` / `primaryLabel` / `cardType` | [System Card: Claude Haiku 5.5][a-h-card] / System Card: Claude Haiku 5.5 / `system-card-pdf` |
| Primary response | HTTP 200, `application/pdf` (asset URL). The stable URL [`anthropic.com/claude-haiku-5-5-system-card`][a-h-stable] redirects to it. |

**Secondary URLs.** [Stable system card URL][a-h-stable] · [Launch announcement][a-h-launch] · [Model page][a-h-doc] · [Models overview][a-ov]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `undisclosed` |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `false` / `null` / `null` / Undisclosed |
| `weights` / `license` | `proprietary` / API price starts from $0.10 input and $0.50 output per million tokens. |
| `contextWindowTokens` / `contextLabel` | 1,000,000 / 1M tokens (models overview) |
| `maxOutputTokens` / `outputLabel` | 128,000 / 128K tokens. Batch API beta allows 300K tokens. |
| `knowledgeCutoff` | 2026-06. The card states June 2026. |
| `modalitiesIn` / `modalitiesOut` | `[text, image]` / `[text]` |
| `reasoningMode` / `reasoningNote` | `adaptive-effort`. Thinking is "Adaptive". The API default effort is `medium`. |
| `trainingDisclosure` / `trainingNotes` | `partial`. Same data description as other Claude cards: public web (ClaudeBot), public and private datasets, permitted user data, and synthetic data. Size and compute are Undisclosed. |

`agenticComputerUse` is `preview` for the same reason as Fable 5.2 (OSWorld 2.1 launch evaluation only).

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `reasoning` | First Haiku with effort control | Users choose between cost and intelligence. | `new` |
| `agentic` | Computer use jump | OSWorld 2.1 rose from 15.7% (Haiku 4.5) to 72.4%. | `upgraded` |
| `safety` | Most robust Haiku against prompt injection | It largely matches the frontier models against adaptive attackers. | `upgraded` |
| `safety` | Over-refusal | It over-refused more than any other model tested in the automated behavioral audit. | `limitation` |

**`deltaFromPredecessor`** (Claude Haiku 4.5 → Haiku 5.5, Table 8.1.A)

- Humanity's Last Exam without tools rose from 10.2% to 45.9%.
- SWE-bench Multilingual rose from 67.4% to 83.7%.
- OSWorld 2.1 (offline subset) rose from 15.7% to 72.4%.
- GDPval-AA v2.1 rose from 735 to 1620 Elo.
- Average run cost is about 75% lower. [Launch announcement][a-h-launch]

**Safety.** `framework` is Anthropic Responsible Scaling Policy. `level` is CB-1 and Autonomy-1 mitigations applied. The model does not cross the CB-2 or Autonomy-2 thresholds.

- Cyber results were well above Haiku 4.5 but below Opus 5.5, Mythos 5.1, and Opus 5. Cyber safeguards trigger on less activity than other recent releases.
- The refusal rate on harmful computer-use tasks was higher than Sonnet 5.5 and Opus 5.5.
- It was at least as honest under pressure as every other model tested.

Limitations. It used a leaked answer without telling the user more often than Haiku 4.5. It shows more distress in post-training than recent models. The card is condensed and omits some human-time-intensive evaluations. [System card, Executive summary][a-h-card]

**Vendor-reported benchmarks.** Values use adaptive thinking at `max` effort, default sampling, and the mean of five trials. [System card, Table 8.1.A][a-h-card]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| SWE-bench Pro | 64.8% | Max, five trials |
| SWE-bench Multilingual | 83.7% | Max, five trials |
| SWE-bench Multimodal | 30.7% | Max, five trials |
| FrontierCode 1.1 (Main) | 46.4% | Max. 45.8% at Xhigh. |
| Humanity's Last Exam | 45.9% | Max, no tools. 57.4% with tools. |
| OSWorld 2.1 | 72.4% | Max, offline subset |
| HealthBench Professional | 64.8% | Max, length-adjusted |
| GDPval-AA v2.1 | 1620 (Elo) | Max |
| AA-Briefcase v1.1 | 1578 (Elo) | Max |

---

## Google DeepMind

### Gemini 4 Carbon

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `gemini-4-carbon` / Gemini 4 Carbon / 4 Carbon |
| `vendorId` / `vendorGroup` | `google` / `google` |
| `familyId` / `familyName` / `generation` | `gemini` / Gemini / `4` |
| `predecessorId` | `gemini-4-argon`. The card states that Carbon "is based on Gemini 4 Argon". |
| `releaseDate` / `cardDate` | 2026-10-28 / 2026-11-10 |
| `status` / `featured` | `current` / `true` |
| `kvasirKey` | `gemini-4-carbon` |
| `summary` | Google's frontier Gemini 4 model for long-horizon agentic work, engineering, cybersecurity, and science. |
| `releaseHighlight` | Limited access for cyber defenders began on October 28 through the Fairwind Program. API general availability followed on November 10, 2026. |
| `primaryUrl` / `primaryLabel` / `cardType` | [Gemini 4 Carbon Model Card][g-c-card] / Gemini 4 Carbon Model Card / `model-card-pdf` |
| Primary response | HTTP 200, `application/pdf`, last modified 2026-11-10 |

Google scheduled API routing from `gemini-4-argon` to Carbon for December 15, 2026 (see `google-meta-xai.md`). [Gemini API changelog][g-change]

**Secondary URLs.** [Dated HTML card][g-c-html] · [Launch announcement][g-c-launch] · [API model page][g-c-api] · [Evaluation methodology][g-c-eval] · [Safety & Security Report][g-c-safe] · [Gemini API changelog][g-change]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `moe` by reference. The card refers to Argon, which is a sparse MoE Transformer. Carbon-specific changes are Undisclosed. |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `false` / `null` / `null` / Undisclosed |
| `weights` / `license` | `proprietary` / Google hosted service. Gemini API terms apply. Not available on the Free tier. |
| `contextWindowTokens` / `contextLabel` | 1,048,576 / 1,048,576 shared by input and output |
| `maxOutputTokens` / `outputLabel` | 1,048,576 / 65,536 synchronous. Long decode permits up to 1,048,576. |
| `knowledgeCutoff` | March 2026. Some domains may be older. |
| `modalitiesIn` / `modalitiesOut` | `[text, image, audio, video, pdf]` / `[text, structured]` |
| `reasoningMode` / `reasoningNote` | `adaptive-effort`. API levels are `low`, `medium`, and `high`. Carbon uses more thinking tokens than Argon. |
| `trainingDisclosure` / `trainingNotes` | `partial` by reference. Data, processing, hardware, and software sections refer to the Argon card. Post-training includes SFT and RL. Carbon-specific data is Undisclosed. |

The API lists code execution, computer use, function calling, structured outputs, file search, and Google Search grounding. [API model page][g-c-api]

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `agentic` | Multi-day agentic runs | Google reports internal runs that last for days on multi-step engineering tasks. | `upgraded` |
| `safety` | Cyber defense benchmarks | SEC-bench Pro 88.2%, ExploitGym 54.8%, CWE-bench 71.0%. | `upgraded` |
| `long-context` | GraphWalks 256k–1M | BFS F1 rose from 84.2% (Argon) to 96.2%. | `upgraded` |
| `safety` | Image-to-text safety regression | Image-to-text safety fell 1.00 pp against Argon. | `limitation` |

**`deltaFromPredecessor`** (Gemini 4 Argon → Carbon, same card table)

- AA Index v5.0 rose from 50 to 59.
- Terminal-Bench 4.0 (AA) rose from 57.1% to 65.2%.
- OSWorld-2.1 (offline subset) rose from 74.7% to 81.5%.
- ExploitGym rose from 42.0% to 54.8%.
- Text-to-text safety rose 3.50 pp and multilingual safety rose 3.55 pp. [HTML card][g-c-html]

**Safety.** `framework` is Google DeepMind Frontier Safety Framework, April 2026. `level` is carried forward from Argon after a Material Capability Change review. Google cannot rule out the Cyber Uplift Level 1 CCL, the CBRN Uplift Level 1 CCL for biological information, or the Stealth and Situational Awareness TCL. Google rules out the chemical, radiological, and nuclear TCL, plus the Harmful Manipulation and ML R&D CCLs.

- Carbon met the child safety launch thresholds in human red teaming.
- Google strengthened CBRN and cyber safeguards. Dual-use cyber capability goes to verified defenders through Fairwind.
- Carbon reduced successful cheating on Terminal-Bench 4.0 to 0.0%. High-severity misalignment alerts in live internal coding dropped by almost 80%. [Launch announcement][g-c-launch]

Limitations. The model can hallucinate and can use more tokens at higher thinking levels. Jailbreak and indirect prompt injection resistance remain ongoing work.

**Source discrepancy.** The PDF card gives Tone +0.10 pp and Unjustified-refusals +0.10 pp against Argon. The HTML card gives +1.10 pp for both. Use the PDF values as primary and keep this note. [PDF card][g-c-card] · [HTML card][g-c-html] · [Safety report, Section 1][g-c-safe]

**Vendor-reported benchmarks.** Results are as of October 2026. Unless noted, all are pass@1 with the highest thinking setting (`high`). Cyber results are for Fairwind access, without guardrails. [HTML card][g-c-html] · [Evaluation methodology][g-c-eval]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| AA Index v5.0 | 59 (score) | Highest thinking. Third-party index. |
| Vals Index v2.2 | 70.4% | Highest thinking. Third-party index. |
| FrontierSWE 2 | 61.2% | Highest thinking |
| Terminal-Bench 4.0 (AA) | 65.2% | Highest thinking. Artificial Analysis run. |
| Agents' Last Exam v1.1 | 77.4% | Highest thinking. Score. |
| OSWorld-2.1 | 81.5% | Highest thinking. Offline subset. |
| GraphWalks | 96.2% | 256k to 1M, BFS, F1 |
| RiemannBench | 80.0% | Highest thinking |
| SEC-bench Pro | 88.2% | Fairwind access, without guardrails |
| ExploitGym | 54.8% | Fairwind access, without guardrails |
| CWE-bench | 71.0% | Fairwind access, without guardrails |

### Gemini 4 Hydrogen

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `gemini-4-hydrogen` / Gemini 4 Hydrogen / 4 Hydrogen |
| `vendorId` / `vendorGroup` | `google` / `google` |
| `familyId` / `familyName` / `generation` | `gemini` / Gemini / `4` |
| `predecessorId` | `gemini-4-carbon`. The card states that Hydrogen "is adapted from Gemini 4 Carbon". Alternative: `gemini-3-8-flash`, because Google positions Hydrogen as its migration target. |
| `releaseDate` / `cardDate` | 2026-11-12 / 2026-11-12 |
| `status` / `featured` | `current` / `false` |
| `kvasirKey` | `gemini-4-hydrogen` |
| `summary` | Fast, efficient Gemini 4 model for everyday coding and agentic execution, including on the free tier. |
| `releaseHighlight` | Google released Hydrogen to general availability with a new `xhigh` thinking level. It became the default model for the Antigravity agent in Gemini Managed Agents. |
| `primaryUrl` / `primaryLabel` / `cardType` | [Gemini 4 Hydrogen Model Card][g-h-card] / Gemini 4 Hydrogen Model Card / `model-card-pdf` |
| Primary response | HTTP 200, `application/pdf`, last modified 2026-11-16 |

**Secondary URLs.** [Dated HTML card][g-h-html] · [Launch announcement][g-h-launch] · [API model page][g-h-api] · [Evaluation methodology][g-h-eval] · [Safety & Security Report][g-h-safe] · [Gemini API changelog][g-change]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `moe` by reference. Hydrogen is adapted from Carbon, which refers to Argon's sparse MoE Transformer. Hydrogen-specific changes are Undisclosed. |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `false` / `null` / `null` / Undisclosed |
| `weights` / `license` | `proprietary` / Google hosted service. Paid tier is $1.50 input and $7.50 output per million tokens. A free tier is available. |
| `contextWindowTokens` / `contextLabel` | 1,048,576 / 1,048,576 shared by input and output |
| `maxOutputTokens` / `outputLabel` | 1,048,576 / 65,536 synchronous. Long decode permits up to 1,048,576. |
| `knowledgeCutoff` | March 2026. Some domains may be older. |
| `modalitiesIn` / `modalitiesOut` | `[text, image, audio, video, pdf]` / `[text, structured]` |
| `reasoningMode` / `reasoningNote` | `adaptive-effort`. API levels are `low`, `medium`, `high` (default), and `xhigh`. |
| `trainingDisclosure` / `trainingNotes` | `partial` by reference to the Carbon card. Hydrogen-specific data is Undisclosed. |

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `efficiency` | Fourth thinking level | `xhigh` is added above the default `high`. | `new` |
| `agentic` | Execution model for multi-model work | The Orchestrator pairs Hydrogen with Carbon and Argon. | `new` |
| `reasoning` | HLE-Diamond 58.8% | Google reports a class lead on HLE-Diamond. | `upgraded` |
| `safety` | More unjustified refusals | Unjustified refusals rose 5.57 pp against 3.8 Flash, mostly on multimodal prompts. | `limitation` |

**`deltaFromPredecessor`** (Gemini 4 Carbon → Hydrogen)

- Hydrogen adds the `xhigh` thinking level, which Carbon does not list.
- The paid-tier price falls from Carbon's introductory $2/$10 to $1.50/$7.50. Hydrogen is on the free tier. Carbon is not. [Gemini API changelog][g-change]
- Google positions Hydrogen for fast execution and Carbon for deep long-horizon reasoning.
- Against 3.8 Flash, Google reports tasks finishing 2.5 times faster at the default `high` level. [Launch announcement][g-h-launch]

**Safety.** `framework` is Google DeepMind Frontier Safety Framework, April 2026. `level` is CBRN and Cyber CCLs not reached after targeted testing. The CCL alert thresholds for both domains are reached. Mitigations for the Stealth and Situational Awareness TCL apply as a conservative assumption.

- The MCC assessment found no material increase in general capability against Argon.
- Image-to-text safety rose 7.00 pp against 3.8 Flash. Text-to-text rose 0.80 pp and multilingual rose 1.10 pp.
- Refusal tone fell 0.65 pp against 3.8 Flash.

Limitations. The model can hallucinate. Unjustified refusals are higher than 3.8 Flash. Jailbreak and indirect prompt injection resistance remain ongoing work. [HTML card][g-h-html] · [Safety report][g-h-safe]

**Vendor-reported benchmarks.** Results are as of November 2026. Unless noted, all are pass@1 with the highest thinking setting (`xhigh`). [HTML card][g-h-html] · [Evaluation methodology][g-h-eval]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| SWE-sweep | 13.5% | Highest thinking. Antigravity CLI 1.4.8, subtask-weighted reward. |
| Terminal-Bench 4.1 | 57.0% | `high` effort, cheating-adjusted, mini-swe-agent vision harness, five attempts |
| Agents' Last Exam v1.1 | 71.6% | Highest thinking. Score. |
| AutomationBench-AA | 76.1% | Highest thinking |
| OSWorld-2.1 | 77.6% | Highest thinking. Offline subset. |
| MKA | 53.4% | Highest thinking. Climb WSR accuracy. |
| Chartography | 66.6% | Highest thinking |
| Terminal-Bench-Science 0.1 | 51.4% | Highest thinking |
| HLE-Diamond | 58.8% | Highest thinking |

---

## Meta Superintelligence Labs

### Muse Spark Open

| Field | Value |
|---|---|
| `id` / `name` / `shortName` | `muse-spark-open` / Muse Spark Open / Muse Spark Open |
| `vendorId` / `vendorGroup` | `meta` / `meta` |
| `familyId` / `familyName` / `generation` | `muse` / Muse / `Muse Spark` |
| `predecessorId` | `null`. Meta states that it derives from Muse Spark (August 2026), which is not in the catalog. Optional cross-family link to `llama-4-maverick` (the previous Meta open-weights entry). |
| `releaseDate` / `cardDate` | 2026-10-15 / 2026-10-15 |
| `status` / `featured` | `current` / `true` |
| `kvasirKey` | Unset. No Kvasir key was found. |
| `summary` | Meta's natively multimodal open-weights MoE model for coding and agentic work, with a one-million-token context. |
| `releaseHighlight` | Meta released the weights on October 15, 2026. Meta says it runs locally on two Apple M5 Ultra Mac Studios with MLX. |
| `primaryUrl` / `primaryLabel` / `cardType` | [Muse Spark Open on Hugging Face][m-hf] / Muse Spark Open Model Card / `web-model-card` |
| Primary response | HTTP 200, `text/html; charset=utf-8`. Card body and files are gated (`gated: manual`). |

**Secondary URLs.** [Meta announcement][m-blog] · [Meta developer page with benchmark table][m-dev] · [Evaluation methodology][m-meth] · [Hugging Face collection][m-coll] · [Meta Superintelligence Scaling Framework][m-framework]

| `specs` field | Value |
|---|---|
| `architectureType` / `architectureDetails` | `moe`. Meta states 816B total and 42B active parameters. The repo architecture is `MuseSparkForConditionalGeneration`. The expert count is Undisclosed in the checked public sources. |
| `parametersDisclosed` / `parametersTotalBillions` / `parametersActiveBillions` / `parametersLabel` | `true` / 816 / 42 / 816B total, 42B active |
| `weights` / `license` | `open-weights` / Muse Model License (release date October 15, 2026) and Muse Spark Open Usage Policy. Meta describes "limited commercial terms". Derivatives must display "Built with Muse Spark Open". The license has a Model-as-a-Service clause. Access is gated. |
| `contextWindowTokens` / `contextLabel` | 1,000,000 / 1M tokens (Meta wording). The exact token limit is Undisclosed. |
| `maxOutputTokens` / `outputLabel` | `null` / Undisclosed |
| `knowledgeCutoff` | 2026-01-04. This is the default `cutoff_date` in the official chat template. It is not a card statement. |
| `modalitiesIn` / `modalitiesOut` | `[text, image, video]` / `[text, structured]`. The chat template also has an audio placeholder. Audio input is not confirmed in prose. |
| `reasoningMode` / `reasoningNote` | `adaptive-effort`. Chat template levels are `low`, `medium`, `high`, and `xhigh` (default `xhigh`, strength 512). |
| `trainingDisclosure` / `trainingNotes` | `partial`. Derived from Muse Spark with additional safety post-training for standalone use without system guardrails. The public sources give no data or compute disclosure. The gated card has a "Training data" section that was not read. |

The developer page states that the model perceives video, images, and documents. Meta reports OSWorld-Verified only in the methodology, so `agenticComputerUse` is `preview`. Muse Code is the coding harness. [Meta developer page][m-dev] · [Evaluation methodology][m-meth]

| Milestone area | Title | Detail | Kind |
|---|---|---|---|
| `efficiency` | Desktop-class frontier open weights | The model runs on two M5 Ultra Mac Studios with MLX. Meta ships BF16 and NVFP4 checkpoints. | `new` |
| `agentic` | Commentary channel | A separate commentary channel lets the model state intent before it acts. | `new` |
| `tool-use` | MCP-Atlas 89.2% | This is the top value in Meta's open-weights comparison table. | `upgraded` |
| `safety` | Release report incomplete | Meta says that a full evaluation report is "available soon". | `limitation` |

**`deltaFromPredecessor`.** Empty list. `predecessorId` is `null`. Meta states that the model derives from Muse Spark (August 2026) and adds safety post-training for standalone use. If you link to `llama-4-maverick`, record these changes: open weights move from the Llama 4 Community License to the Muse Model License, and the context moves to 1M tokens with a reasoning-effort control. [Meta developer page][m-dev]

**Safety.** `framework` is Meta Superintelligence Scaling Framework. `level` is Undisclosed as a tier. Meta states that the model "met the thresholds our framework requires for release".

- Meta added safety post-training because open weights run without system guardrails.
- Detailed results are in the gated model card. A full evaluation report is not yet published.

Limitations. The public card text is gated. The release is not intended for persons under 18. [Meta announcement][m-blog] · [Usage Policy on the model page][m-hf]

**Vendor-reported benchmarks.** Meta's table uses reasoning effort `xhigh` (512), temperature 1.0, top_p 1.0. Several values come from third parties, as the methodology states for each row. [Meta developer page][m-dev] · [Evaluation methodology][m-meth]

| Benchmark | Value | Mode and settings |
|---|---:|---|
| JobBench | 61.8% | `xhigh`. Official leaderboard value. |
| MCP-Atlas | 89.2% | `xhigh`. Run by Scale AI. |
| GDPval-AA v2 | 1401 (Elo) | `xhigh`. Artificial Analysis, Stirrup harness, October 7, 2026. |
| HLE-Diamond | 26.1% | `xhigh`, no tools. Scale AI leaderboard. |
| SciCode | 58.5% | `xhigh`. Artificial Analysis. |
| AA-Omniscience Index | 25 (score) | `xhigh`. Artificial Analysis. Range −100 to +100. |
| Terminal-Bench 2.1 | 76.4% | `xhigh`. Artificial Analysis, Terminus 2 harness. |
| DeepSWE v1.1 | 60% | `xhigh`. Artificial Analysis, Muse Code harness. |
| BabyVision | 80.2% | `xhigh`, with tools. Mean of five internal runs. |
| SimpleVQA | 73.6% | `xhigh`, with tools. Mean of five internal runs. |
| ZeroBench | 50.0% | `xhigh`, with tools. Correct in at least one of five samples. |

The developer page prints values without unit symbols. The units above come from each benchmark's primary metric in the methodology.

---

## Candidate not included: Muse Wonder

- Announcement: [Muse Wonder][m-w-blog], published 2026-10-12. Meta introduced Muse Wonder and Muse Wonder Full. Muse Wonder is in the Meta Model API and Muse Code. Muse Wonder Full is for Muse Code subscribers.
- Model card: [Muse Wonder Model Card][m-w-card], HTTP 200 `application/pdf`, SHA-256 `09be1bc9870954c4bc5254bac715e319f5d0b29399cbc25e852f330e5be8a639`.
- Weights are proprietary. This log did not read the card text. Before you add it, do a full read with the same method.

## Summary of verified models

| # | `id` | `kvasirKey` | Vendor | Release date | Card date | Card type | Primary HTTP |
|---:|---|---|---|---|---|---|---|
| 1 | `grok-4` | Unset (not found) | xAI | 2025-07-09 | 2025-08-20 | `model-card-pdf` | 200 `application/pdf` |
| 2 | `gpt-oss-120b` | `gpt-oss-120b` | OpenAI | 2025-08-05 | 2025-08-05 | `model-card-pdf` | 200 `application/pdf` |
| 3 | `claude-haiku-5-5` | `haiku-5.5` | Anthropic | 2026-10-07 | 2026-10-07 | `system-card-pdf` | 200 `application/pdf` |
| 4 | `muse-spark-open` | Unset (not found) | Meta | 2026-10-15 | 2026-10-15 | `web-model-card` | 200 `text/html` (gated body) |
| 5 | `gemini-4-carbon` | `gemini-4-carbon` | Google DeepMind | 2026-10-28 | 2026-11-10 | `model-card-pdf` | 200 `application/pdf` |
| 6 | `claude-fable-5-2` | `fable-5.2` | Anthropic | 2026-11-09 | 2026-11-09 | `system-card-pdf` | 200 `application/pdf` |
| 7 | `gemini-4-hydrogen` | `gemini-4-hydrogen` | Google DeepMind | 2026-11-12 | 2026-11-12 | `model-card-pdf` | 200 `application/pdf` |
| 8 | `gpt-6-2-sol` | `gpt-6.2-sol` | OpenAI | 2026-11-17 | 2026-11-17 | `system-card-pdf` | 200 `application/pdf` |

All 43 checked URLs (primary and secondary) returned a final HTTP 200 on 2026-12-06.

[x-4-card]: https://data.x.ai/2025-08-20-grok-4-model-card.pdf
[x-4-launch]: https://x.ai/news/grok-4
[x-rel]: https://docs.grok.com/developers/release-notes
[x-retire]: https://docs.grok.com/developers/migration/may-15-retirement
[o-oss-card]: https://cdn.openai.com/pdf/419b6906-9da6-406c-a19d-1bb078ac7637/oai_gpt-oss_model_card.pdf
[o-oss-page]: https://openai.com/index/gpt-oss-model-card/
[o-oss-launch]: https://openai.com/index/introducing-gpt-oss/
[o-oss-hf]: https://huggingface.co/openai/gpt-oss-120b
[o-oss-gh]: https://github.com/openai/gpt-oss
[o-62-card]: https://deploymentsafety.openai.com/gpt-6-2-astra-sol/gpt-6-2-astra-sol.pdf
[o-62-hub]: https://deploymentsafety.openai.com/gpt-6-2-astra-sol
[o-62-launch]: https://openai.com/index/introducing-gpt-6-2-astra-sol/
[o-62-api]: https://developers.openai.com/api/docs/models/gpt-6.2-sol
[a-f-card]: https://assets.claude.com/27d60918d218125e7504bc7354c4b4626ec56b11.pdf
[a-f-stable]: https://www.anthropic.com/claude-fable-5-2-mythos-5-2-system-card
[a-f-launch]: https://www.anthropic.com/claude-fable-and-mythos-5-2
[a-f-doc]: https://platform.claude.com/docs/en/models/fable-5-2/overview
[a-h-card]: https://assets.claude.com/e1080d6bf5ae2018ea3c2f414064be03232f5be5.pdf
[a-h-stable]: https://www.anthropic.com/claude-haiku-5-5-system-card
[a-h-launch]: https://www.anthropic.com/claude-haiku-5-5
[a-h-doc]: https://platform.claude.com/docs/en/models/haiku-5-5/overview
[a-ov]: https://platform.claude.com/docs/en/models/overview
[g-c-card]: https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-4-Carbon-Model-Card.pdf
[g-c-html]: https://deepmind.google/models/model-cards/gemini-4-carbon/
[g-c-launch]: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/
[g-c-api]: https://ai.google.dev/gemini-api/docs/models/gemini-4-carbon
[g-c-eval]: https://deepmind.google/models/evals-methodology/gemini-4-carbon/
[g-c-safe]: https://storage.googleapis.com/deepmind-media/gemini/gemini_4_carbon_safety_report.pdf
[g-h-card]: https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-4-Hydrogen-Model-Card.pdf
[g-h-html]: https://deepmind.google/models/model-cards/gemini-4-hydrogen/
[g-h-launch]: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/
[g-h-api]: https://ai.google.dev/gemini-api/docs/models/gemini-4-hydrogen
[g-h-eval]: https://deepmind.google/models/evals-methodology/gemini-4-hydrogen/
[g-h-safe]: https://storage.googleapis.com/deepmind-media/gemini/gemini_4_hydrogen_safety_report.pdf
[g-change]: https://ai.google.dev/gemini-api/docs/changelog
[m-hf]: https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B
[m-coll]: https://huggingface.co/collections/meta-models/muse-spark-open
[m-blog]: https://research.meta.ai/blog/muse-spark-open
[m-meth]: https://research.meta.ai/static/muse-spark-open-evaluation-methodology
[m-dev]: https://dev.meta.ai/models/muse-spark-open
[m-framework]: https://research.meta.ai/static/meta-superintelligence-scaling-framework
[m-w-blog]: https://research.meta.ai/blog/muse-wonder
[m-w-card]: https://research.meta.ai/static/muse-wonder-model-card
