# Chinese frontier model cards and technical reports

**Evidence snapshot:** 2026-12-06 UTC, from the workspace clock and the HTTP response dates. **Coverage:** Eight checkpoints from four vendors, with public release dates from December 2024 to December 2026.

The HTTP results give the final response after redirects from `curl -sIL --max-time 15`. The PDFs were also downloaded and read. The sources are vendor publications, repositories, weight configurations, or author-submitted reports on arXiv. `cardDate` is the first publication date of the selected report version or public model card. `verifiedAt` uses the evidence snapshot date.

Use `null` for an undisclosed numerical value. Output limits distinguish hosted limits, local recommendations, and evaluation budgets. Code is a text specialization. Structured output marks a documented interface or output protocol. `absent` means the cited release sources do not substantiate the track. `preview` marks a beta capability or a research demonstration. External tools can give a model capabilities beyond its native modalities.

The catalog links below connect the selected records within each family. When a release falls between two selected records, the comparison also identifies the relevant omitted baseline. Root records have a null `predecessorId` and provide an external comparison for editorial use. Status and featured flags are catalog recommendations for this snapshot.

| Model | Release date | Card date | Primary document | Final HTTP | Content type |
| --- | --- | --- | --- | --- | --- |
| DeepSeek-V3 | 2024-12-26 | 2024-12-27 | [arXiv PDF][v3-report] | 200 | `application/pdf` |
| DeepSeek-R1 | 2025-01-20 | 2025-01-22 | [arXiv PDF][r1-report] | 200 | `application/pdf` |
| Qwen3-235B-A22B | 2025-04-29 | 2025-05-14 | [arXiv PDF][q3-report] | 200 | `application/pdf` |
| Kimi K2.5 | 2026-01-27 | 2026-02-02 | [arXiv PDF][k25-report] | 200 | `application/pdf` |
| GLM-5 | 2026-02-11 | 2026-02-17 | [arXiv PDF][g5-report] | 200 | `application/pdf` |
| GLM-5.3 | 2026-08-14 | 2026-08-27 | [Hugging Face card][g53-card] | 200 | `text/html; charset=utf-8` |
| DeepSeek-V4.1-Flash-1017 | 2026-10-17 | 2026-10-17 | [Hugging Face card][v41-card] | 200 | `text/html; charset=utf-8` |
| Qwen4-35B-A3B | 2026-12-04 | 2026-12-04 | [Hugging Face card][q4-card] | 200 | `text/html; charset=utf-8` |

DeepSeek’s API change log, GitHub organization, and Hugging Face model list support the selection of 1017 as its latest verified general-purpose release in this snapshot. The September V4.1 Flash PDF covers the prior checkpoint. Alibaba published Qwen4-Max in November and an Apache-licensed Qwen4 checkpoint with a dedicated model card in December. Z.ai published GLM-5.4 in November and describes its planned weights release. This set retains GLM-5.3 as the requested public-weight checkpoint. The GLM-4.5 report is a lineage reference. The Moonshot selection follows the requested K2 series. [DeepSeek change log][ds-log] · [DeepSeek GitHub][ds-github] · [DeepSeek weights][ds-models] · [Qwen4-Max][q4-max] · [Qwen4 repository][q4-github] · [GLM-5.4 announcement][g54-launch] · [GLM-4.5 report][g45-report] · [Kimi research index][k-index]

## DeepSeek-V3

| Field | Recommendation |
| --- | --- |
| `id`, `name`, `shortName` | `deepseek-v3`, DeepSeek-V3, V3 |
| `vendorId`, `vendorGroup` | `deepseek`, `china` |
| `familyId`, `familyName`, `generation` | `deepseek`, DeepSeek, `V3` |
| `predecessorId` | `null`. External comparison baseline is DeepSeek-V2.5-0905. |
| `releaseDate`, `cardDate` | `2024-12-26`, `2024-12-27` |
| `status`, `featured` | `legacy`, `false` |
| `summary` | DeepSeek-V3 is a general-purpose mixture-of-experts model with 37 billion active parameters per token. |
| `releaseHighlight` | DeepSeek publishes a training compute breakdown and an estimated cost of US$5.576 million for the reported run. |

**Source.** `primaryUrl` is the [DeepSeek-V3 Technical Report][v3-report], HTTP 200, `application/pdf`. `primaryLabel` is “DeepSeek-V3 Technical Report.” `cardType` is `technical-report-pdf`. `secondaryUrls` are the [release announcement][v3-launch], [GitHub repository][v3-github], [Hugging Face card][v3-card], and [model license][v3-license]. [arXiv version history][v3-history]

### Specs

| Field | Value |
| --- | --- |
| `architectureType`, `architectureDetails` | `moe`. DeepSeekMoE and Multi-head Latent Attention. A mixture-of-experts layer has 256 routed experts, of which eight activate per token, and one shared expert. Auxiliary-loss-free load balancing and multi-token prediction supplement the architecture. |
| `parametersDisclosed`, `parametersTotalBillions`, `parametersActiveBillions` | `true`, `671`, `37` |
| `parametersLabel` | 671B main-model parameters, 37B active per token. The weight repository includes a separate 14B multi-token prediction module. |
| `weights`, `license` | `open-weights`, DeepSeek Model License for the original weights. The code uses MIT. |
| `contextWindowTokens`, `contextLabel` | `131072`, 128K checkpoint context. The report documents the 128K training extension and position tests. |
| `maxOutputTokens`, `outputLabel` | `8192`, documented beta API limit under the API compatibility retained at launch. The report also caps chat evaluations at 8K. A universal local checkpoint output limit is Undisclosed. |
| `knowledgeCutoff` | Undisclosed. |
| `modalitiesIn`, `modalitiesOut` | `[text, code]`, `[text, code, structured]` with the hosted API. |
| `reasoningMode`, `reasoningNote` | `none`. DeepSeek uses reasoning distillation during training. The original chat release has no documented thinking control. |
| `trainingDisclosure` | `detailed` |

`trainingNotes`

- Pre-training used 14.8T tokens and 2,664,000 NVIDIA H800 GPU-hours. DeepSeek used mixed-precision FP8 training.
- Context extension used 119,000 H800 GPU-hours. Post-training used 5,000 H800 GPU-hours and included supervised fine-tuning and reinforcement learning.
- The reported total was 2,788,000 H800 GPU-hours. US$5.576 million assumes US$2 per GPU-hour and excludes prior research and ablation runs. [Report §§2, 4–5][v3-report] · [Release announcement][v3-launch] · [Compatible API features][ds-legacy]

### Capability tracks and milestones

Tracks are in the [capability matrix](#capability-tracks). [Report §§2–5][v3-report] · [API feature history][ds-legacy]

| Area | Title | Detail | Kind |
| --- | --- | --- | --- |
| `efficiency` | FP8 pre-training | Mixed-precision training supports the 671B main model. | `new` |
| `efficiency` | Expert load balancing | The router uses expert-specific bias updates to balance load. | `upgraded` |
| `long-context` | 128K context | DeepSeek extends context from 4K to 32K and then to 128K. | `upgraded` |
| `reasoning` | Reasoning distillation | DeepSeek uses responses from an internal R1 model during post-training. | `new` |

`deltaFromPredecessor` research against V2.5-0905, the comparison checkpoint in Table 6. The root catalog record can keep an empty array while this baseline is outside Edda.

- Main-model size increases from 236B to 671B. Active parameters increase from 21B to 37B.
- AIME 2024 pass@1 increases from 16.7% to 39.2%.
- SWE-bench Verified resolved tasks increase from 22.6% to 42.0%. [Report Table 6][v3-report]

### Safety

`framework` is Undisclosed. `level` is Undisclosed.

- **Findings.** DeepSeek uses rule-based and model-based rewards during alignment. The RewardBench safety subset scores 87.0 for single judgments and 89.5 with six judgments and majority voting. These scores assess the model in the judge role. [Report §§5.1, 5.3 and Table 8][v3-report]
- **Limitations.** The vendor reports factual accuracy of 24.9% on SimpleQA. It states that efficient deployment needs a relatively large hardware unit. [Report Table 6 and §6][v3-report]

### Benchmarks

DeepSeek evaluated the chat checkpoint with an 8K output cap. The report repeats tests on sets with fewer than 1,000 items. [Report §5.3.2 and Table 6][v3-report]

| Benchmark | Value | Mode or effort |
| --- | --- | --- |
| GPQA Diamond | 59.1% | Chat, pass@1, simple-evals prompts. |
| AIME 2024 | 39.2% | Chat, pass@1, 16 runs at temperature 0.7. |
| LiveCodeBench | 40.5% | Chat, pass@1 with a chain-of-thought prompt, August to November 2024 tasks. |
| SWE-bench Verified | 42.0% | Chat, resolved tasks, Agentless evaluation framework. |
| LongBench v2 | 48.7% | Chat, accuracy. |

## DeepSeek-R1

| Field | Recommendation |
| --- | --- |
| `id`, `name`, `shortName` | `deepseek-r1`, DeepSeek-R1, R1 |
| `vendorId`, `vendorGroup` | `deepseek`, `china` |
| `familyId`, `familyName`, `generation` | `deepseek`, DeepSeek, `R1` |
| `predecessorId` | `deepseek-v3`. R1 starts from DeepSeek-V3-Base. |
| `releaseDate`, `cardDate` | `2025-01-20`, `2025-01-22` |
| `status`, `featured` | `legacy`, `true` |
| `summary` | DeepSeek-R1 adds long-form reasoning through reinforcement learning on the DeepSeek-V3 base. |
| `releaseHighlight` | The report compares a reinforcement-only experiment with a multi-stage training pipeline for the released reasoning checkpoint. |

**Source.** `primaryUrl` is the [DeepSeek-R1 technical report][r1-report], HTTP 200, `application/pdf`. `primaryLabel` is “DeepSeek-R1 Technical Report.” `cardType` is `technical-report-pdf`. `secondaryUrls` are the [release announcement][r1-launch], [GitHub repository][r1-github], and [Hugging Face card][r1-card]. The selected report is the launch-era arXiv version. [arXiv version history][r1-history]

### Specs

| Field | Value |
| --- | --- |
| `architectureType`, `architectureDetails` | `moe`. Inherits the DeepSeek-V3-Base architecture with Multi-head Latent Attention, 256 routed experts, eight routed experts per token, and one shared expert. |
| `parametersDisclosed`, `parametersTotalBillions`, `parametersActiveBillions` | `true`, `671`, `37` |
| `parametersLabel` | 671B total, 37B active per token for the full R1 checkpoint. |
| `weights`, `license` | `open-weights`, MIT for the full R1 checkpoint. |
| `contextWindowTokens`, `contextLabel` | `131072`, 128K checkpoint context. |
| `maxOutputTokens`, `outputLabel` | `null`, Undisclosed as a general checkpoint limit. The benchmark budget is 32,768 generated tokens. |
| `knowledgeCutoff` | Undisclosed. |
| `modalitiesIn`, `modalitiesOut` | `[text, code]`, `[text, code]`. |
| `reasoningMode`, `reasoningNote` | `fixed-cot`. The model produces a reasoning trace before the final answer. The launch material documents no effort selector. |
| `trainingDisclosure` | `partial` |

`trainingNotes`

- The underlying V3 base used 14.8T pre-training tokens. Its reported cost belongs to the V3 training run.
- R1 uses cold-start supervised examples, reasoning reinforcement learning, rejection sampling and supervised fine-tuning, then reinforcement learning for all scenarios.
- The report describes approximately 600,000 reasoning examples and 200,000 other examples for the post-rejection fine-tuning stage. Total R1-specific token count and cost are Undisclosed. [R1 report §§2.3–2.4][r1-report] · [R1 checkpoint card][r1-card] · [V3 base details][v3-report]

### Capability tracks and milestones

Tracks are in the [capability matrix](#capability-tracks). [R1 report §§2–5][r1-report] · [Release announcement][r1-launch]

| Area | Title | Detail | Kind |
| --- | --- | --- | --- |
| `reasoning` | Long reasoning traces | Cold-start data and reinforcement learning support reflection and verification. | `new` |
| `efficiency` | Dense distillations | DeepSeek releases six smaller Qwen- and Llama-derived checkpoints trained on R1 examples. | `new` |
| `safety` | Harmlessness reward | The final reinforcement stage evaluates both reasoning and final output for harmful content. | `new` |
| `tool-use` | Weaker structured tasks | DeepSeek reports weaker function calling and JSON generation than V3. | `limitation` |

`deltaFromPredecessor`

- Adds explicit long reasoning on the same 671B-total and 37B-active architecture.
- AIME 2024 pass@1 increases from 39.2% to 79.8% in the R1 report comparison.
- GPQA Diamond pass@1 increases from 59.1% to 71.5%.
- SWE-bench Verified resolved tasks increase from 42.0% to 49.2%. [R1 report §§2–3 and Table 4][r1-report]

### Safety

`framework` is Undisclosed as a named release framework. `level` is Undisclosed.

- **Findings.** The final reinforcement stage scores helpfulness on the final answer and harmlessness on the complete response. DeepSeek attributes some refusals on Chinese SimpleQA to safety reinforcement learning. [R1 report §§2.3.4, 3.1][r1-report]
- **Limitations.** DeepSeek reports language mixing outside English and Chinese and weaker function calling and JSON output than V3. It also reports degraded results with few-shot prompts in its evaluations. [R1 report §5][r1-report]

### Benchmarks

DeepSeek caps generation at 32,768 tokens. For sampled tests it uses temperature 0.6, top-p 0.95, and 64 responses per question to estimate pass@1. [R1 report §3 and Table 4][r1-report]

| Benchmark | Value | Mode or effort |
| --- | --- | --- |
| AIME 2024 | 79.8% | Full R1 reasoning checkpoint, pass@1. |
| MATH-500 | 97.3% | Full R1, pass@1. |
| GPQA Diamond | 71.5% | Full R1, pass@1. |
| LiveCodeBench | 65.9% | Full R1, chain-of-thought pass@1, August 2024 to January 2025 tasks. |
| SWE-bench Verified | 49.2% | Full R1, resolved tasks, Agentless evaluation framework. |

## DeepSeek-V4.1-Flash-1017

| Field | Recommendation |
| --- | --- |
| `id`, `name`, `shortName` | `deepseek-v4-1-flash-1017`, DeepSeek-V4.1-Flash-1017, V4.1 Flash 1017 |
| `vendorId`, `vendorGroup` | `deepseek`, `china` |
| `familyId`, `familyName`, `generation` | `deepseek`, DeepSeek, `V4.1 1017` |
| `predecessorId` | `deepseek-r1` in this catalog subset. The direct release baseline is the September V4.1 Flash checkpoint. |
| `releaseDate`, `cardDate` | `2026-10-17`, `2026-10-17` |
| `status`, `featured` | `current`, `true` |
| `summary` | DeepSeek updates its multimodal V4.1 Flash checkpoint for longer and more efficient agent workflows. |
| `releaseHighlight` | DeepSeek reports stronger software and vision benchmarks than September V4.1 Flash, with shorter generated outputs. |

**Source.** `primaryUrl` is the [DeepSeek-V4.1-Flash-1017 model card][v41-card], HTTP 200, `text/html; charset=utf-8`. `primaryLabel` is “DeepSeek-V4.1-Flash-1017 Model Card.” `cardType` is `web-model-card`. `secondaryUrls` are the [release announcement][v41-launch], [release commit history][v41-history], [1017 checkpoint configuration][v41-config], [API model limits][ds-pricing], and [V4.1 Flash architecture report][v41-report]. The last source resolved to HTTP 200, `application/pdf`, and assesses the September baseline.

### Specs

| Field | Value |
| --- | --- |
| `architectureType`, `architectureDetails` | `moe`. The V4.1 Flash architecture uses a causal encoder-decoder, a vision encoder, and Compressed Sparse Attention 2. The 1017 config confirms 384 routed experts, six active routed experts per token, and one shared expert. |
| `parametersDisclosed`, `parametersTotalBillions`, `parametersActiveBillions` | `true`, `552`, `null`. The disclosed V4.1 Flash backbone has different active counts for prefill and decode. |
| `parametersLabel` | The V4.1 Flash report gives 552B backbone and 196B Engram parameters. It reports 8B active per token during prefill and 16B during decode. A 1017-only architecture count and a single active figure are Undisclosed. |
| `weights`, `license` | `open-weights`, MIT. |
| `contextWindowTokens`, `contextLabel` | `1048576`, 1M context in the card and API. The checkpoint configuration specifies 1,048,576 positions. |
| `maxOutputTokens`, `outputLabel` | `393216`, hosted 384K maximum. The checkpoint card recommends a local token budget of at least 256K. |
| `knowledgeCutoff` | Undisclosed. |
| `modalitiesIn`, `modalitiesOut` | `[text, code, image]`, `[text, code, structured]`. |
| `reasoningMode`, `reasoningNote` | `adaptive-effort`. Hosted settings are `none`, `low`, `high`, and `max`. The local reference encoder also describes numeric effort. |
| `trainingDisclosure` | `partial` |

`trainingNotes`

- The September report gives 45T multimodal pre-training tokens and says training extended from 64K to 1M at 34T tokens.
- DeepSeek says 1017 uses reinforcement learning with self-feedback to improve end-to-end project development.
- The token count and compute cost for the 1017 update are Undisclosed. The Hugging Face registry counts 763,205,315,794 stored tensor elements for the 1017 package. [Architecture report §§2, 4.2][v41-report] · [1017 card][v41-card] · [Launch announcement][v41-launch] · [Weights metadata][v41-registry] · [Chat Completions API][ds-chat]

### Capability tracks and milestones

Tracks are in the [capability matrix](#capability-tracks). The card demonstrates tool-assisted vision and coding. General-purpose desktop control remains unverified for this checkpoint. [1017 card][v41-card] · [API model schema][ds-api-models]

| Area | Title | Detail | Kind |
| --- | --- | --- | --- |
| `multimodal` | Native image input | The model can combine images with text and tool calls in a conversation. | `upgraded` |
| `efficiency` | Asymmetric active parameters | The V4.1 Flash backbone activates 8B parameters at prefill and 16B at decode. | `upgraded` |
| `long-context` | One-million-token context | Sparse attention and cache compression support the larger context. | `upgraded` |
| `agentic` | End-to-end project development | Reinforcement learning with self-feedback improves project execution in DeepSeek's release demonstrations. | `upgraded` |

`deltaFromPredecessor`

- Against catalog predecessor R1, checkpoint context increases from 128K to 1M and native image input becomes available.
- Against R1, selectable reasoning effort and documented structured tool calls replace the launch-era R1 interface.
- Against September V4.1 Flash, Terminal-Bench 4.0 increases from 31.2% to 42.3% and DeepSWE v1.1 from 74.2% to 77.0% in the 1017 card. [R1 report §5][r1-report] · [R1 card][r1-card] · [1017 card][v41-card] · [API model schema][ds-api-models]

### Safety

`framework` and `level` are Undisclosed for 1017. DeepSeek documents hosted content filtering separately. [1017 card][v41-card] · [Content safety API][ds-safety]

- **Findings.** The hosted service can filter a request before generation or filter model output after generation. The September report found no systematic degradation within its cache robustness tests. [Content safety API][ds-safety] · [Architecture report §6][v41-report]
- **Limitations.** The September report says sparse selection can fail at untested boundaries. It also identifies approximate reconstruction during sliding-window cache resumption as a possible source of degradation. [Architecture report §6][v41-report]

### Benchmarks

The 1017 card identifies the test variants and selected harnesses. Exact per-test reasoning effort is Undisclosed. [1017 card][v41-card]

| Benchmark | Value | Mode or effort |
| --- | --- | --- |
| Humanity’s Last Exam | 42.6% | Without tools, full set. The separate text-only result is 44.0%. |
| Terminal-Bench 4.0 | 42.3% | Claude Code harness. |
| DeepSWE v1.1 | 77.0% | Mini-SWE-V2 harness. |
| Chartography | 83.0% | With tools. |
| BabyVision | 92.5% | With tools. |

## Qwen3-235B-A22B

| Field | Recommendation |
| --- | --- |
| `id`, `name`, `shortName` | `qwen3-235b-a22b`, Qwen3-235B-A22B, Qwen3 235B |
| `vendorId`, `vendorGroup` | `qwen`, `china` |
| `familyId`, `familyName`, `generation` | `qwen`, Qwen, `3` |
| `predecessorId` | `null`. External comparison baseline is Qwen2.5-72B-Instruct. |
| `releaseDate`, `cardDate` | `2025-04-29`, `2025-05-14` |
| `status`, `featured` | `legacy`, `true` |
| `summary` | The Qwen3 launch flagship supports thinking and direct answers in one open-weight text model. |
| `releaseHighlight` | The model combines 22B active parameters with explicit thinking controls and structured function calls. |

**Source.** `primaryUrl` is the [Qwen3 Technical Report][q3-report], HTTP 200, `application/pdf`. `primaryLabel` is “Qwen3 Technical Report.” `cardType` is `technical-report-pdf`. `secondaryUrls` are the [launch announcement][q3-launch], [GitHub repository][q3-github], and [Hugging Face model card][q3-card]. [arXiv version history][q3-history]

### Specs

| Field | Value |
| --- | --- |
| `architectureType`, `architectureDetails` | `moe`. A 94-layer Transformer with grouped-query attention and query-key normalization. Of 128 routed experts, eight activate per token. The model has no shared experts. |
| `parametersDisclosed`, `parametersTotalBillions`, `parametersActiveBillions` | `true`, `235`, `22` |
| `parametersLabel` | 235B total, 22B active per token, 234B non-embedding. |
| `weights`, `license` | `open-weights`, Apache 2.0. |
| `contextWindowTokens`, `contextLabel` | `131072`, 32,768 native and 131,072 with YaRN scaling. |
| `maxOutputTokens`, `outputLabel` | `null`, Undisclosed as a hard checkpoint limit. Qwen recommends 32,768 generated tokens for most queries and used 38,912 for AIME. |
| `knowledgeCutoff` | Undisclosed. |
| `modalitiesIn`, `modalitiesOut` | `[text, code]`, `[text, code, structured]` with the function-call interface. |
| `reasoningMode`, `reasoningNote` | `hybrid-toggle`. Switch between thinking and non-thinking in the chat template. The report also describes budget control by ending the thinking phase at an allocated token count. |
| `trainingDisclosure` | `detailed` |

`trainingNotes`

- Qwen reports 36T pre-training tokens, covering 119 languages and dialects.
- Training proceeds through general data, a reasoning-heavy stage with about 5T tokens, then long-context training up to 32,768 tokens.
- The flagship post-training uses long chain-of-thought cold start, reasoning reinforcement learning, thinking-mode fusion, and general reinforcement learning. Monetary training cost is Undisclosed. [Report §§2–4][q3-report] · [Checkpoint card][q3-card]

### Capability tracks and milestones

Tracks are in the [capability matrix](#capability-tracks). The documented thinking token budget supports effort control. The report evaluates tool calls and code generation. Autonomous codebase work is unverified for this checkpoint. [Report §§4.3, 4.6][q3-report] · [Checkpoint card][q3-card]

| Area | Title | Detail | Kind |
| --- | --- | --- | --- |
| `reasoning` | Thinking mode fusion | One checkpoint supports direct answers and explicit reasoning. | `new` |
| `efficiency` | Sparse routing | Eight of 128 experts activate per token. | `upgraded` |
| `tool-use` | Function-call format | Qwen evaluates structured calls in single-turn and multi-turn tool tasks. | `upgraded` |
| `long-context` | YaRN scaling | The checkpoint can reach 131,072 tokens with the documented configuration. | `upgraded` |

`deltaFromPredecessor` research against Qwen2.5-72B-Instruct. The root catalog record can keep an empty array while this baseline is outside Edda.

- Moves from a dense 72B-class instruct model to 235B total and 22B active.
- Adds two selectable thinking modes to the flagship open-weight checkpoint.
- In the non-thinking comparison, GPQA Diamond increases from 49.0% to 62.9% and MATH-500 from 83.6% to 91.2%. [Qwen2.5 report][q25-report] · [Qwen3 report Table 12][q3-report]

### Safety

`framework` is Undisclosed as a named release framework. `level` is Undisclosed.

- **Findings.** Qwen uses safety as a dimension in pre-training data assessment. Post-training includes retrieval-grounded reward signals intended to reduce hallucinations. The report evaluates user preference and instruction following in separate tests. [Report §§3.1, 4.4, 4.6][q3-report]
- **Limitations.** A Qwen3-32B ablation shows errors on false-premise questions in thinking mode. The 235B checkpoint card warns that static YaRN can reduce performance on short text. [Report Table 22][q3-report] · [Checkpoint card, Processing Long Texts][q3-card]

### Benchmarks

For thinking mode, Qwen uses temperature 0.6, top-p 0.95, and top-k 20. The standard output budget is 32,768 tokens. [Report §4.6 and Tables 11–12][q3-report]

| Benchmark | Value | Mode or effort |
| --- | --- | --- |
| AIME 2025 | 81.5% | Thinking, Parts I and II, 64 samples per question, 38,912 output tokens. |
| GPQA Diamond | 71.1% | Thinking, mean accuracy over ten samples per question. |
| LiveCodeBench v5 | 70.7% | Thinking, October 2024 to February 2025 tasks, reasoning-permissive prompt. |
| Berkeley Function Calling Leaderboard v3 | 70.8 score | Thinking, function-call format, YaRN at 64K for multi-turn tests. |
| MATH-500 | 91.2% | Non-thinking, temperature 0.7, top-p 0.8, top-k 20, presence penalty 1.5. |

## Qwen4-35B-A3B

| Field | Recommendation |
| --- | --- |
| `id`, `name`, `shortName` | `qwen4-35b-a3b`, Qwen4-35B-A3B, Qwen4 35B |
| `vendorId`, `vendorGroup` | `qwen`, `china` |
| `familyId`, `familyName`, `generation` | `qwen`, Qwen, `4` |
| `predecessorId` | `qwen3-235b-a22b` in this catalog subset. The closer architecture baseline is Qwen3.8-Flash-Next. |
| `releaseDate`, `cardDate` | `2026-12-04`, `2026-12-04` |
| `status`, `featured` | `current`, `true` |
| `summary` | Qwen4-35B-A3B brings native vision, video input, and one-million-token context to an open Qwen4 checkpoint. |
| `releaseHighlight` | The sparse architecture activates about 3B language-model parameters per token and supports four reasoning settings. |

**Source.** `primaryUrl` is the [Qwen4-35B-A3B model card][q4-card], HTTP 200, `text/html; charset=utf-8`. `primaryLabel` is “Qwen4-35B-A3B Model Card.” `cardType` is `web-model-card`. `secondaryUrls` are the [dated GitHub release entry][q4-github], [QwenCloud model reference][q4-api], [card benchmark figure][q4-figure], and [weight license][q4-license]. The [Qwen3.8-Next architecture PDF][q4-arch] resolves to HTTP 200, `application/octet-stream` with PDF content. It describes the earlier architecture baseline.

### Specs

| Field | Value |
| --- | --- |
| `architectureType`, `architectureDetails` | `moe`. A 40-layer causal language model with a vision encoder. It combines Gated DeltaNet with Qwen Sparse Attention. Each mixture-of-experts layer activates eight routed experts of 256 and one shared expert. |
| `parametersDisclosed`, `parametersTotalBillions`, `parametersActiveBillions` | `true`, `35`, `3` |
| `parametersLabel` | 35B language model, approximately 3B active. The card separately lists 20B n-gram embedding parameters and 2B multi-token prediction parameters. The vision encoder count is Undisclosed. |
| `weights`, `license` | `open-weights`, Apache 2.0. |
| `contextWindowTokens`, `contextLabel` | `1048576`, native checkpoint context. Hosted QwenCloud specifies 1,000,000 tokens. |
| `maxOutputTokens`, `outputLabel` | `262144`, hosted 256K in thinking mode and 128K in non-thinking mode. The local card recommends separate budgets of 262,144 for reasoning and 131,072 for the final response where supported. |
| `knowledgeCutoff` | Undisclosed. |
| `modalitiesIn`, `modalitiesOut` | `[text, code, image, video]`, `[text, code, structured]`. Hosted PDF parsing is a separate API feature. |
| `reasoningMode`, `reasoningNote` | `adaptive-effort`. The available settings are `off`, `low`, `high`, and `xhigh`. Default is `high` with thinking preserved between turns. |
| `trainingDisclosure` | `partial` |

`trainingNotes`

- The model card documents pre-training and post-training and identifies architecture shared with the Qwen4 family.
- The card identifies a separately counted n-gram embedding table and a multi-token prediction layer that was trained across multiple steps.
- Checkpoint training tokens, compute cost, and detailed post-training quantities are Undisclosed. [Checkpoint card, Model Overview][q4-card] · [Qwen4 repository][q4-github] · [Hosted model reference][q4-api]

### Capability tracks and milestones

Tracks are in the [capability matrix](#capability-tracks). The native video input satisfies `nativeAudioOrVideo`. The card documents professional tools and image-based workflows. It gives no checkpoint-specific proof of general desktop control. [Checkpoint card][q4-card] · [Hosted model reference][q4-api]

| Area | Title | Detail | Kind |
| --- | --- | --- | --- |
| `long-context` | Native one-million-token context | Sparse and linear attention support 1,048,576 positions in the checkpoint. | `upgraded` |
| `multimodal` | Native vision and video | The vision encoder accepts images and video frames with text prompts. | `new` |
| `reasoning` | Named effort settings | The inference interface provides four settings from off to extra-high. | `upgraded` |
| `tool-use` | Structured calls on QwenCloud | The hosted model documents function calls and JSON object output. | `upgraded` |

`deltaFromPredecessor`

- Against Qwen3-235B-A22B, native context increases from 32,768 to 1,048,576 positions.
- Against Qwen3-235B-A22B, the checkpoint adds image and video input, and uses four named reasoning effort settings.
- Against Qwen3.8-Flash-Next in the official chart, DeepSWE v1.1 increases from 58.7 to 61.8 while Work360 decreases from 43.7 to 42.9. The chart does not disclose per-model effort. [Qwen3 model card][q3-card] · [Qwen4 model card][q4-card] · [Benchmark figure][q4-figure]

### Safety

`framework` and `level` are Undisclosed. Checkpoint-specific safety evaluation findings are Undisclosed.

- **Findings.** The card reports two operational risks relevant to deployment. Low effort can increase failures and retries on multi-turn tasks. A high presence penalty can cause language mixing and reduce performance. [Model card, Thinking Control and Best Practices][q4-card]
- **Limitations.** The model can answer directly at a non-off effort setting. The default video preprocessing caps video tokens conservatively and requires different settings for higher frame rates in long videos. [Model card, Thinking Control and Best Practices][q4-card]

### Benchmarks

Scores are on the vendor card’s chart scale. The rows below omit scores the card credits to Artificial Analysis or Mercor. Exact per-test reasoning effort is Undisclosed. [Model card, Benchmark Results][q4-card] · [Benchmark figure][q4-figure]

| Benchmark | Value | Mode or effort |
| --- | --- | --- |
| DeepSWE v1.1 | 61.8 score | Software engineering. Harness and effort are Undisclosed. |
| NL2Repo | 51.7 score | Repository development. Harness and effort are Undisclosed. |
| Work360 | 42.9 score | Qwen's internal industrial and professional workflow suite. Effort is Undisclosed. |
| Chartography | 27.8 score | Image chart understanding. Qwen sets `min_pixels` to 4096 × 32 × 32. Effort is Undisclosed. |
| VideoIndex | 52.9 score | Video understanding. Video sampling and effort are Undisclosed. |

## GLM-5

| Field | Recommendation |
| --- | --- |
| `id`, `name`, `shortName` | `glm-5`, GLM-5, GLM-5 |
| `vendorId`, `vendorGroup` | `zhipu`, `china` |
| `familyId`, `familyName`, `generation` | `glm`, GLM, `5` |
| `predecessorId` | `null`. GLM-4.7 is the matched benchmark baseline. GLM-4.5 is the architecture and training scale baseline. |
| `releaseDate`, `cardDate` | `2026-02-11`, `2026-02-17` |
| `status`, `featured` | `legacy`, `false` |
| `summary` | GLM-5 combines sparse attention and asynchronous reinforcement learning for long-horizon engineering tasks. |
| `releaseHighlight` | Z.ai scales the model to 744B total and 40B active parameters while extending the text context to about 200K. |

**Source.** `primaryUrl` is the [GLM-5 technical report][g5-report], HTTP 200, `application/pdf`. `primaryLabel` is “GLM-5 Technical Report.” `cardType` is `technical-report-pdf`. `secondaryUrls` are the [GitHub repository][g5-github], [Hugging Face model card][g5-card], [weight repository history][g5-history], [hosted model reference][g5-api], and [API release notes][glm-releases]. The weight repository was created and updated on February 11 UTC. Z.ai dates its developer-platform release February 12. [Weights metadata][g5-registry] · [arXiv version history][g5-paper-history]

### Specs

| Field | Value |
| --- | --- |
| `architectureType`, `architectureDetails` | `moe`. Multi-latent attention and DeepSeek Sparse Attention. The released configuration has 256 routed experts, eight routed experts active per token, and one shared expert. |
| `parametersDisclosed`, `parametersTotalBillions`, `parametersActiveBillions` | `true`, `744`, `40` |
| `parametersLabel` | 744B total, 40B active per token, on Z.ai's report basis. |
| `weights`, `license` | `open-weights`, MIT. |
| `contextWindowTokens`, `contextLabel` | `202752`, about 200K. The model configuration and report give 202,752 tokens. |
| `maxOutputTokens`, `outputLabel` | `131072`, hosted 128K maximum. Research evaluations can use different per-task limits. |
| `knowledgeCutoff` | Undisclosed. |
| `modalitiesIn`, `modalitiesOut` | `[text, code]`, `[text, code, structured]`. |
| `reasoningMode`, `reasoningNote` | `hybrid-toggle`. The API describes thinking modes. The report trains interleaved thinking with tool use and evaluates a default-effort think setting in Claude Code. |
| `trainingDisclosure` | `detailed` |

`trainingNotes`

- Z.ai gives a 28.5T token budget for the base training stages, compared with 23T for GLM-4.5.
- Mid-training stages use about 1T tokens at 32K, 500B at 128K, and 50B at 200K context.
- Post-training uses supervised fine-tuning, domain-specific and general reinforcement learning, and cross-stage distillation. Z.ai describes the asynchronous `slime` stack. Monetary training cost is Undisclosed. [Report §§2–4][g5-report] · [Checkpoint configuration][g5-config] · [Hosted model reference][g5-api]

### Capability tracks and milestones

Tracks are in the [capability matrix](#capability-tracks). A thinking toggle is documented. Public evidence for a checkpoint-native graded effort control is Undisclosed. [Hosted model reference][g5-api] · [Report §6][g5-report]

| Area | Title | Detail | Kind |
| --- | --- | --- | --- |
| `efficiency` | Sparse attention | Z.ai introduces DeepSeek Sparse Attention for longer contexts. | `new` |
| `long-context` | 200K mid-training stage | The final mid-training stage adds examples at 200K context. | `upgraded` |
| `agentic` | Asynchronous reinforcement learning | The training stack supports long agent interactions and delayed feedback. | `new` |
| `coding` | Repository tasks | Z.ai measures completed repository changes in the OpenHands harness. | `upgraded` |

`deltaFromPredecessor` research against the baselines in the report. The root catalog record can keep an empty array.

- Against GLM-4.5, parameters increase from 355B total and 32B active to 744B total and 40B active. The base training token budget increases from 23T to 28.5T.
- Against GLM-4.7, SWE-bench Verified increases from 73.8% to 77.8% in the report comparison.
- Against GLM-4.7, the public MCP-Atlas result increases from 52.0% to 67.8%. [GLM-4.5 report][g45-report] · [GLM-5 report §§2, 6 and Table 7][g5-report]

### Safety

`framework` is Undisclosed as a named release framework. `level` is Undisclosed.

- **Findings.** The pre-training pipeline filters noise and applies deduplication. The general reinforcement stage targets factual errors and hallucinations with a combination of learned and rule-based rewards. [Report §§2.3, 3.3][g5-report]
- **Limitations.** Z.ai reports that learned evaluators can introduce systematic bias in BrowseComp. It also reports that outcome reward models can reward superficial patterns during reinforcement learning. [Report §§3.3, 5][g5-report]

### Benchmarks

Results use the GLM-5 column of Table 7. The report and card document test-specific modes. [Report §§6.1, B.2 and Table 7][g5-report] · [Card evaluation footnotes][g5-card]

| Benchmark | Value | Mode or effort |
| --- | --- | --- |
| Humanity’s Last Exam | 30.5% | Text-only, no tools, GPT-5.2 medium judge, 131,072 generation budget. |
| SWE-bench Verified | 77.8% | OpenHands with a tailored prompt, 16,384 generated tokens and 200K context. |
| Terminal-Bench 2.0 | 56.2% | Original task set, Claude Code 2.1.14, think mode at default effort, averaged over five runs. |
| BrowseComp | 75.9% | With discard-all context management. |
| MCP-Atlas | 67.8% | Think mode, public 500-task set, ten minutes per task, Gemini 3 Pro judge. |

## GLM-5.3

| Field | Recommendation |
| --- | --- |
| `id`, `name`, `shortName` | `glm-5-3`, GLM-5.3, GLM-5.3 |
| `vendorId`, `vendorGroup` | `zhipu`, `china` |
| `familyId`, `familyName`, `generation` | `glm`, GLM, `5.3` |
| `predecessorId` | `glm-5` in this catalog subset. Z.ai identifies GLM-5.2 as the immediate baseline and shared base. |
| `releaseDate`, `cardDate` | `2026-08-14`, `2026-08-27` UTC |
| `status`, `featured` | `current`, `true` |
| `summary` | GLM-5.3 uses the GLM-5.2 base and extends post-training for complex software engineering and long tasks. |
| `releaseHighlight` | Z.ai reports gains within the same base model and documents three levels of reasoning effort. |

**Source.** `primaryUrl` is the [GLM-5.3 model card][g53-card], HTTP 200, `text/html; charset=utf-8`. `primaryLabel` is “GLM-5.3 Model Card.” `cardType` is `web-model-card`. `secondaryUrls` are the [August 14 research launch][g53-launch], [weight repository history][g53-history], [hosted model reference][g53-api], [configuration][g53-config], and [checkpoint license][g53-license]. Z.ai's API notes list August 18. The public repository history shows the initial card commit on August 27 UTC, with an August 28 label. The linked GLM-5 paper describes the earlier checkpoint. [API release notes][glm-releases] · [GLM-5 report][g5-report]

### Specs

| Field | Value |
| --- | --- |
| `architectureType`, `architectureDetails` | `moe`. Same base as GLM-5.2. The public configuration uses 78 hidden layers, 256 routed experts, eight routed experts per token, and one shared expert. Its sparse attention index is reused every four layers. |
| `parametersDisclosed`, `parametersTotalBillions`, `parametersActiveBillions` | `false`, `null`, `null` |
| `parametersLabel` | The vendor leaves architecture total and active counts Undisclosed for 5.3. The checkpoint registry counts 753,329,940,480 stored tensor elements. The 744B and 40B figures apply to the original GLM-5 report. |
| `weights`, `license` | `open-weights`, GLM-5.3 License. Its terms include a security review requirement for qualifying model-as-a-service operators with over US$10 billion aggregate revenue in a consecutive 12-month period. |
| `contextWindowTokens`, `contextLabel` | `1048576`, 1M context. The configuration specifies 1,048,576 positions. |
| `maxOutputTokens`, `outputLabel` | `131072`, hosted 128K maximum. The card used different budgets in some controlled benchmark runs. |
| `knowledgeCutoff` | Undisclosed. |
| `modalitiesIn`, `modalitiesOut` | `[text, code]`, `[text, code, structured]` with the hosted API. |
| `reasoningMode`, `reasoningNote` | `adaptive-effort`. Thinking is always enabled. The effort settings are `low`, `high`, and `max`. Default is `max`. |
| `trainingDisclosure` | `partial` |

`trainingNotes`

- Z.ai says that the improvements come from post-training on the GLM-5.2 base.
- Post-training expands the number and diversity of training environments and allocates more compute to them. It carries forward the asynchronous agent training stack and context management from GLM-5.2.
- Checkpoint-specific training token counts, compute quantities, and monetary cost are Undisclosed. [GLM-5.3 card][g53-card] · [GLM-5.3 overview][g53-api] · [GLM-5.2 baseline][g52-launch] · [Weights metadata][g53-registry]

### Capability tracks and milestones

Tracks are in the [capability matrix](#capability-tracks). Z.ai documents text inputs, function calls, structured output, and supported coding harnesses. [Card][g53-card] · [Hosted model reference][g53-api]

| Area | Title | Detail | Kind |
| --- | --- | --- | --- |
| `reasoning` | Three effort settings | The interface exposes three reasoning budgets with reasoning always active. | `upgraded` |
| `long-context` | One-million-token context | The 5.2 base provides the context expansion relative to GLM-5. | `upgraded` |
| `coding` | Long software engineering tasks | Added post-training environments support longer repository workflows. | `upgraded` |
| `safety` | Staged publication | Z.ai announces a delay before publishing weights for additional evaluation and hardening. | `new` |

`deltaFromPredecessor`

- Against catalog predecessor GLM-5, the published context grows from about 200K to 1M. The increase was introduced in GLM-5.2.
- Against GLM-5, the inference interface moves from a thinking toggle to always-on reasoning with three effort settings.
- Against GLM-5.2, Terminal-Bench 3.0 increases from 4.6% to 28.3% and DeepSWE v1.1 from 46.2% to 66.9% in the card comparison. [GLM-5 API][g5-api] · [GLM-5.2 announcement][g52-launch] · [GLM-5.3 card][g53-card] · [GLM-5.3 API][g53-api]

### Safety

`framework` is Undisclosed as a named release framework. `level` is Undisclosed.

- **Findings.** Z.ai reports that security-relevant capabilities increased faster than it expected during post-training. Z.ai announced extra evaluation and hardening before weight publication. [Research launch][g53-launch] · [Hosted model reference][g53-api]
- **Limitations.** Z.ai says its environment-generation pipeline still needs human oversight. The API rejects requests that attempt to turn off reasoning. A residual-risk rating for the published weights is Undisclosed. [Hosted model reference][g53-api] · [Checkpoint card][g53-card]

### Benchmarks

The card recommends maximum effort for replication. Entries use Z.ai's reported GLM-5.3 column. [Card benchmark table and footnotes][g53-card]

| Benchmark | Value | Mode or effort |
| --- | --- | --- |
| Terminal-Bench 2.1 | 88.2% | Claude Code 2.1.207, 65,536 maximum new tokens, six-hour timeout. |
| Terminal-Bench 3.0 | 28.3% | Claude Code 2.1.207, max effort, 400K context, 128K output budget, average of three runs. |
| DeepSWE v1.1 | 66.9% | mini-swe-agent, temperature 0.95, top-p 1.0, 400K context, six-hour timeout. |
| Toolathlon Verified | 73.0% | Official evaluation service, pass@1 averaged over three runs. |
| Humanity’s Last Exam | 62.5% | With tools, GPT-5.6-luna medium judge, 300,000 context and 163,840 generation budget. |

## Kimi K2.5

| Field | Recommendation |
| --- | --- |
| `id`, `name`, `shortName` | `kimi-k2-5`, Kimi K2.5, Kimi K2.5 |
| `vendorId`, `vendorGroup` | `moonshot`, `china` |
| `familyId`, `familyName`, `generation` | `kimi-k`, Kimi K, `2.5` |
| `predecessorId` | `null`. Kimi K2 Thinking is the release comparison. The model was initialized from Kimi K2 Base. |
| `releaseDate`, `cardDate` | `2026-01-27`, `2026-02-02` |
| `status`, `featured` | `legacy`, `true` |
| `summary` | Moonshot adds native image and video understanding to its K2 language model and supports parallel agent work. |
| `releaseHighlight` | The checkpoint supports visual software tasks. The hosted Agent Swarm launches as a beta. |

**Source.** `primaryUrl` is the [Kimi K2.5 technical report][k25-report], HTTP 200, `application/pdf`. `primaryLabel` is “Kimi K2.5 Technical Report.” `cardType` is `technical-report-pdf`. `secondaryUrls` are the [technical blog][k25-launch], [GitHub repository][k25-github], [Hugging Face model card][k25-card], [release date confirmation][k25-date], and [checkpoint license][k25-license]. [arXiv version history][k25-history]

### Specs

| Field | Value |
| --- | --- |
| `architectureType`, `architectureDetails` | `moe`. K2 language backbone with MoonViT-3D and a projection network. The language model has 384 routed experts, eight selected per token, and one shared expert. The card lists a 400M vision encoder. |
| `parametersDisclosed`, `parametersTotalBillions`, `parametersActiveBillions` | `true`, `1000`, `32` |
| `parametersLabel` | 1T total and 32B active per token on the reported language-model basis. |
| `weights`, `license` | `open-weights`, Modified MIT. The license adds a display requirement above 100 million monthly active users or US$20 million monthly revenue for a relevant commercial product or service. |
| `contextWindowTokens`, `contextLabel` | `262144`, 256K context. The exact position count is in the checkpoint configuration. |
| `maxOutputTokens`, `outputLabel` | `null`, request-dependent. Moonshot documents a hosted maximum of 262,144 minus prompt tokens. The paper's separate evaluation budgets vary by task. |
| `knowledgeCutoff` | Undisclosed. |
| `modalitiesIn`, `modalitiesOut` | `[text, code, image, video]`, `[text, code, structured]`. Hosted agents can create other artifacts through tools. |
| `reasoningMode`, `reasoningNote` | `hybrid-toggle`. Instant gives direct responses and Thinking gives step-by-step reasoning. Agent and Agent Swarm are orchestration modes. |
| `trainingDisclosure` | `detailed` |

`trainingNotes`

- Moonshot continues training Kimi K2 Base on about 15T mixed vision and text tokens. The stages include standalone vision encoder training, vision-language alignment, and joint training.
- Moonshot applies supervised fine-tuning, joint multimodal reinforcement learning, and parallel-agent reinforcement learning. Native INT4 reduces inference weight memory.
- Monetary training cost and total compute are Undisclosed. [Report §§2–4][k25-report] · [Model card][k25-card] · [Checkpoint configuration][k25-config] · [API output limit][k25-api-limits]

### Capability tracks and milestones

Tracks are in the [capability matrix](#capability-tracks). OSWorld-Verified uses GUI actions as a research evaluation, so `agenticComputerUse` is `preview`. Agent Swarm also launched in beta. The documented model exposes a thinking toggle. [Report §§5.1–5.2][k25-report] · [Model card][k25-card] · [Technical blog][k25-launch]

| Area | Title | Detail | Kind |
| --- | --- | --- | --- |
| `multimodal` | Native vision and video | MoonViT-3D processes images and video frames. | `new` |
| `coding` | Visual software tasks | The model can generate and debug code from visual specifications. | `upgraded` |
| `agentic` | Agent Swarm beta | The hosted agent can coordinate up to 100 subagents on parallel tasks. | `new` |
| `efficiency` | Native INT4 checkpoint | Quantization-aware training supports weight compression for deployment. | `upgraded` |

`deltaFromPredecessor` research against Kimi K2 Thinking. The root catalog record can keep an empty array while this baseline is outside Edda.

- Adds image and video input while retaining the 1T total, 32B active class and 256K context of K2 Thinking.
- Adds Instant mode and adds parallel orchestration alongside the earlier sequential tool use.
- Moonshot reports up to 4.5 times lower completion time for the K2.5 swarm on internal parallel-work tests versus a single K2.5 agent. This isolates the orchestration change. [K2 Thinking card][k2t-card] · [K2.5 report §§2, 5.2][k25-report] · [K2.5 technical blog][k25-launch]

### Safety

`framework` and `level` are Undisclosed. Checkpoint-specific safety benchmark findings are Undisclosed.

- **Findings.** Moonshot limits synthetic captions in training data to reduce hallucinations. Its evaluation blocks access to a model-hosting domain during Humanity’s Last Exam to reduce the risk of data leakage. [Report appendices B.3 and E.3][k25-report] · [Model card evaluation footnotes][k25-card]
- **Limitations.** The vendor reports 9% on ZeroBench without tools. Its thinking-mode context management was incompatible with the Terminus-2 evaluation setup, which used non-thinking mode. [Report §5.1][k25-report] · [Model card evaluation footnotes][k25-card]

### Benchmarks

Moonshot uses thinking mode by default in these tests, temperature 1.0, top-p 0.95, and 256K context. Test-specific settings are below. [Report Table 1 and Appendix E][k25-report] · [Card evaluation footnotes][k25-card]

| Benchmark | Value | Mode or effort |
| --- | --- | --- |
| Humanity’s Last Exam | 50.2% | Thinking, full text and image set, with search, code interpreter and web browsing, 96K completion budget. |
| AIME 2025 | 96.1% | Thinking, averaged over 32 runs, 96K completion budget. |
| MMMU-Pro | 78.5% | Thinking, official image-first input protocol, 64K budget, averaged over three runs. |
| SWE-bench Verified | 76.8% | Non-thinking, Moonshot's internal software engineering harness, averaged over five runs. |
| OSWorld-Verified | 63.3% | GUI actions only, without external tools, one run per task, temperature 0, up to 100 steps. |
| BrowseComp | 78.4% | Agent Swarm, up to 15 steps for the lead agent and 100 per subagent. |

## Capability tracks

These values are catalog classifications based on the cited checkpoint evidence and the definitions in the introduction.

| Model | `reasoningEffortControl` | `nativeMultimodalVision` | `nativeAudioOrVideo` | `agenticComputerUse` | `autonomousCoding` | `longContext1M` | `structuredToolUse` | `openWeights` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DeepSeek-V3 | absent | absent | absent | absent | preview | absent | supported | supported |
| DeepSeek-R1 | absent | absent | absent | absent | preview | absent | absent | supported |
| DeepSeek-V4.1-Flash-1017 | supported | supported | absent | absent | supported | supported | supported | supported |
| Qwen3-235B-A22B | supported | absent | absent | absent | absent | absent | supported | supported |
| Qwen4-35B-A3B | supported | supported | supported | absent | supported | supported | supported | supported |
| GLM-5 | absent | absent | absent | absent | supported | absent | supported | supported |
| GLM-5.3 | supported | absent | absent | absent | supported | supported | supported | supported |
| Kimi K2.5 | absent | supported | supported | preview | supported | absent | supported | supported |

[v3-report]: https://arxiv.org/pdf/2412.19437v1
[v3-history]: https://arxiv.org/abs/2412.19437
[v3-launch]: https://api-docs.deepseek.com/news/news1226/
[v3-github]: https://github.com/deepseek-ai/DeepSeek-V3
[v3-card]: https://huggingface.co/deepseek-ai/DeepSeek-V3
[v3-license]: https://raw.githubusercontent.com/deepseek-ai/DeepSeek-V3/main/LICENSE-MODEL
[ds-legacy]: https://api-docs.deepseek.com/news/news0725/
[ds-log]: https://api-docs.deepseek.com/updates/
[ds-github]: https://github.com/deepseek-ai
[ds-models]: https://huggingface.co/deepseek-ai/models
[ds-pricing]: https://api-docs.deepseek.com/quick_start/pricing/
[ds-chat]: https://api-docs.deepseek.com/api/create-chat-completion/
[ds-api-models]: https://api-docs.deepseek.com/api/list-models/
[ds-safety]: https://api-docs.deepseek.com/guides/safety/
[r1-report]: https://arxiv.org/pdf/2501.12948v1
[r1-history]: https://arxiv.org/abs/2501.12948
[r1-launch]: https://api-docs.deepseek.com/news/news250120/
[r1-github]: https://github.com/deepseek-ai/DeepSeek-R1
[r1-card]: https://huggingface.co/deepseek-ai/DeepSeek-R1
[v41-card]: https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017
[v41-launch]: https://api-docs.deepseek.com/news/news261017/
[v41-history]: https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017/commits/main
[v41-config]: https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017/raw/main/config.json
[v41-registry]: https://huggingface.co/api/models/deepseek-ai/DeepSeek-V4.1-Flash-1017
[v41-report]: https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash/resolve/main/DeepSeek_V41_Tech_Report.pdf
[q25-report]: https://arxiv.org/pdf/2412.15115
[q3-report]: https://arxiv.org/pdf/2505.09388v1
[q3-history]: https://arxiv.org/abs/2505.09388
[q3-launch]: https://qwenlm.github.io/blog/qwen3/
[q3-github]: https://github.com/QwenLM/Qwen3
[q3-card]: https://huggingface.co/Qwen/Qwen3-235B-A22B
[q4-card]: https://huggingface.co/Qwen/Qwen4-35B-A3B
[q4-github]: https://github.com/QwenLM/Qwen4
[q4-api]: https://docs.qwencloud.com/models/qwen4-35b-a3b
[q4-figure]: https://qianwen-res.oss-cn-beijing.aliyuncs.com/qwen4-35ba3b/score.png
[q4-license]: https://huggingface.co/Qwen/Qwen4-35B-A3B/raw/main/LICENSE
[q4-arch]: https://raw.githubusercontent.com/QwenLM/Qwen4/main/tech_report.pdf
[q4-max]: https://github.com/AlibabaCloud-Official/Qwen4/discussions/1
[g45-report]: https://arxiv.org/pdf/2508.06471
[g5-report]: https://arxiv.org/pdf/2602.15763v1
[g5-paper-history]: https://arxiv.org/abs/2602.15763
[g5-github]: https://github.com/zai-org/GLM-5
[g5-card]: https://huggingface.co/zai-org/GLM-5
[g5-history]: https://huggingface.co/zai-org/GLM-5/commits/main
[g5-registry]: https://huggingface.co/api/models/zai-org/GLM-5
[g5-api]: https://docs.z.ai/guides/llm/glm-5
[g5-config]: https://huggingface.co/zai-org/GLM-5/raw/main/config.json
[glm-releases]: https://docs.z.ai/release-notes/new-released
[g52-launch]: https://z.ai/blog/glm-5.2
[g53-card]: https://huggingface.co/zai-org/GLM-5.3
[g53-launch]: https://z.ai/blog/glm-5.3
[g53-history]: https://huggingface.co/zai-org/GLM-5.3/commits/main
[g53-api]: https://docs.z.ai/guides/llm/glm-5.3
[g53-config]: https://huggingface.co/zai-org/GLM-5.3/raw/main/config.json
[g53-registry]: https://huggingface.co/api/models/zai-org/GLM-5.3
[g53-license]: https://huggingface.co/zai-org/GLM-5.3/raw/main/LICENSE
[g54-launch]: https://z.ai/blog/glm-5.4
[k-index]: https://www.kimi.com/blog/
[k2t-card]: https://huggingface.co/moonshotai/Kimi-K2-Thinking
[k25-report]: https://arxiv.org/pdf/2602.02276v1
[k25-history]: https://arxiv.org/abs/2602.02276
[k25-launch]: https://www.kimi.com/en/blog/kimi-k2-5
[k25-github]: https://github.com/MoonshotAI/Kimi-K2.5
[k25-card]: https://huggingface.co/moonshotai/Kimi-K2.5
[k25-date]: https://www.kimi.com/en/help/agent/agent-overview
[k25-license]: https://huggingface.co/moonshotai/Kimi-K2.5/raw/main/LICENSE
[k25-config]: https://huggingface.co/moonshotai/Kimi-K2.5/raw/main/config.json
[k25-api-limits]: https://www.kimi.com/help/kimi-api/api-troubleshooting
