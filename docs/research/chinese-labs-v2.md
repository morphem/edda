# Chinese frontier model cards, second set

**Evidence snapshot:** 2026-12-06 UTC. The final HTTP status and content type come from `curl -sIL --max-time 15`. A separate GET retrieved each primary document. `releaseDate` records first public model access. `cardDate` records the first publication of the selected card or report. `verifiedAt` applies to the evidence snapshot.

Catalog links use the requested `predecessorId` and `kvasirKey` values. A catalog predecessor can precede an intervening vendor release. The named test baseline applies to each comparison. `status` and `featured` are editorial recommendations. `absent` means the checked evidence does not establish support. `preview` marks a beta capability or a research demonstration. `structured` covers documented structured responses or tool-call messages. Benchmarks retain vendor test settings where available. [Prior research](chinese-labs.md) · [Kvasir](https://kvasir.blinkneuron.eu)

Artificial Analysis lists all five models. Its DeepSeek page uses `deepseek-v4-pro` as the URL path for the 0813 release. [GLM-5.4][glm-aa] · [Kimi K3.1 Pro][kimi-aa] · [DeepSeek-V4-Pro-0813][ds-aa] · [Qwen4-Max][qwen-aa] · [MiniMax M4][mini-aa]

## GLM-5.4

| Field | Recommendation |
| --- | --- |
| `id`, `name`, `shortName` | `glm-5-4`, GLM-5.4, GLM-5.4 |
| `vendorId`, `vendorGroup` | `zhipu`, `china` |
| `familyId`, `familyName`, `generation` | `glm`, GLM, `5.4` |
| `predecessorId`, `kvasirKey` | `glm-5-3`, `glm-5.4` |
| `releaseDate`, `cardDate` | `2026-11-23`, `2026-11-23` |
| `status`, `featured` | `current`, `true` |
| `summary` | Z.ai's flagship model adds vision and reuses a block of Transformer layers across two passes. |
| `releaseHighlight` | Z.ai extends coding to tasks such as interpreting visual references and generating editable 3D scenes through code. |

**Source.** `cardType` is `announcement-card`. `primaryUrl` is the [Z.ai launch article][glm-launch]. `primaryLabel` is “GLM-5.4 Launch and Architecture.” The HEAD and GET returned HTTP 200, `text/html`. The article loads its text and publication date from a [JavaScript asset][glm-article]. `secondaryUrls` are the [model reference][glm-api], [ZCode FAQ][glm-zcode], [Model Studio limits][glm-modelstudio], [win-rate chart][glm-win], and [GLM-5.3 card][glm-prev]. `verifiedAt` is `2026-12-06`.

The November 23 launch offered Coding Plan and chat access. The launch article listed the API as forthcoming. Artificial Analysis records December 2 for its GLM-5.4 listing. [Z.ai launch article][glm-launch] · [ZCode release notes][glm-zcode-release] · [Artificial Analysis listing][glm-aa]

### Specs

| Field | Value |
| --- | --- |
| `architectureType`, `architectureDetails` | `moe`. The Loop Transformer reuses 28 layers of the GLM-5 base across two passes. The second pass reuses sparse attention indices and adds a local key-value cache. |
| `parametersDisclosed`, `parametersTotalBillions`, `parametersActiveBillions` | `true`, `750`, `null` |
| `parametersLabel` | Approximately 750B total at the published model scale. Exact total and active parameters are Undisclosed. |
| `weights`, `license` | `proprietary`. Weight license is Undisclosed. Z.ai plans a release after safety hardening. |
| `contextWindowTokens`, `contextLabel` | `1048576`, 1M advertised context. Model Studio lists 1,048,576 context tokens. |
| `maxOutputTokens`, `outputLabel` | `131072`, 128K hosted output cap. Model Studio lists 131,072 tokens. |
| `knowledgeCutoff` | Undisclosed. |
| `modalitiesIn`, `modalitiesOut` | `[text, code, image, video]`, `[text, code, structured]`. Z.ai lists video and file input. Model Studio lists text and image input. Z.ai documents structured JSON output. |
| `reasoningMode`, `reasoningNote` | `adaptive-effort`. Thinking stays enabled. ZCode lists `low`, `high`, and `max`, with `max` as default. |
| `trainingDisclosure`, `trainingNotes` | `partial`. Z.ai uses continued training to adapt a pre-trained GLM-5 base to repeated layers. Z.ai reports controlled ablations on smaller models. The released model's training token count and compute are Undisclosed. |

Sources for the architecture, training and hosted interface. [Launch article][glm-launch] · [GLM-5 report][glm-base] · [Model reference][glm-api] · [ZCode FAQ][glm-zcode] · [Model Studio limits][glm-modelstudio]

### Capability milestones

| Area | Title | Detail | Kind |
| --- | --- | --- | --- |
| `reasoning` | Reused layers | Two passes through the same block increase effective network depth. | `new` |
| `multimodal` | Visual input | The model reference lists image and video input. | `new` |
| `coding` | Visual coding | Z.ai demonstrates code generation for game and 3D scenes. | `upgraded` |
| `efficiency` | Cache reuse | The second pass reuses selected long-context cache entries from the first pass. | `new` |

`deltaFromPredecessor` compares with GLM-5.3. GLM-5.4 adds visual input and the two-pass layer block. Z.ai reports 51.1% wins and 25.7% ties in its GLM-5.3 comparison. GLM-5.3 has public weights. GLM-5.4 weights remain planned. [GLM-5.3 card][glm-prev] · [Launch article][glm-launch] · [Win-rate chart][glm-win]

### Safety

`framework` and `level` are Undisclosed. `findings` records that Z.ai plans to complete safety hardening before it publishes weights. Checkpoint-specific safety results are Undisclosed. `limitations` records Z.ai's report that reasoning can continue for unusually long periods. [Launch article][glm-launch]

### Benchmarks

Z.ai reports these win rates. The chart leaves the test set, grader, and reasoning effort Undisclosed. [Win-rate chart][glm-win] · [Model reference][glm-api]

| Benchmark | Value | Unit | Mode or effort and note |
| --- | ---: | --- | --- |
| Z.ai head-to-head vs GLM-5.3 | 51.1 | `%` | Effort Undisclosed. Win rate. |
| Z.ai head-to-head vs Kimi K3.1 Pro | 41.8 | `%` | Effort Undisclosed. Win rate. |
| Z.ai head-to-head vs DeepSeek-V4.1-Flash-1017 | 36.6 | `%` | Effort Undisclosed. Win rate. |

## Kimi K3.1 Pro

| Field | Recommendation |
| --- | --- |
| `id`, `name`, `shortName` | `kimi-k3-1-pro`, Kimi K3.1 Pro, K3.1 Pro |
| `vendorId`, `vendorGroup` | `moonshot`, `china` |
| `familyId`, `familyName`, `generation` | `kimi-k`, Kimi K, `3.1` |
| `predecessorId`, `kvasirKey` | `kimi-k2-5`, `kimi-k3.1-pro` |
| `releaseDate`, `cardDate` | `2026-10-24`, `2026-11-02` |
| `status`, `featured` | `current`, `true` |
| `summary` | Moonshot post-trains Kimi K3 for coding, visual tasks, and longer workflows. The checkpoint supports 1,048,576 tokens of context. |
| `releaseHighlight` | Moonshot publishes the 2.8T-parameter checkpoint under the Kimi K3.1 Pro License. |

**Source.** `cardType` is `web-model-card`. `primaryUrl` is the [Moonshot model card][kimi-card] and `primaryLabel` is “Kimi K3.1 Pro Model Card.” HEAD and GET returned HTTP 200, `text/html; charset=utf-8`. `secondaryUrls` are the [launch article][kimi-launch], [card history][kimi-history], [first README][kimi-initial], [API guide][kimi-api], [weight license][kimi-license], and [K2.5 card][kimi-prev]. `verifiedAt` is `2026-12-06`. Moonshot dates hosted access to October 24 and the first model card commit to November 2. [Moonshot research index][kimi-index] · [Card history][kimi-history]

### Specs

| Field | Value |
| --- | --- |
| `architectureType`, `architectureDetails` | `moe`. The 93-layer model combines 69 Kimi Delta Attention layers with 24 gated DeepSeek Sparse Attention layers. MoonViT-V2 encodes images. |
| `parametersDisclosed`, `parametersTotalBillions`, `parametersActiveBillions` | `true`, `2800`, `104` |
| `parametersLabel` | Moonshot reports 2.8T total, 104B active, and a 401M-parameter vision encoder. |
| `weights`, `license` | `open-weights`, Kimi K3.1 Pro License. The license adds conditions for model-as-a-service use and for products above specified size or revenue thresholds. |
| `contextWindowTokens`, `contextLabel` | `1048576`, 1,048,576 checkpoint positions. |
| `maxOutputTokens`, `outputLabel` | `1048576`, maximum hosted `max_completion_tokens` setting. The default is 131,072. The setting shares the context window with input. |
| `knowledgeCutoff` | Undisclosed. |
| `modalitiesIn`, `modalitiesOut` | `[text, code, image, video]`, `[text, code, structured]`. The checkpoint card lists text and image. The hosted guide also documents video file input. |
| `reasoningMode`, `reasoningNote` | `adaptive-effort`. Thinking stays enabled. The native API supports `low`, `high`, and `max`. Default is `max`. |
| `trainingDisclosure`, `trainingNotes` | `partial`. Moonshot applies large-scale joint reinforcement learning to Kimi K3 across hundreds of domains. The card documents quantization-aware training. Checkpoint-specific token and compute totals are Undisclosed. |

Sources for deployment, training and license terms. [Model card][kimi-card] · [API guide][kimi-api] · [Weight license][kimi-license] · [Launch article][kimi-launch]

### Capability milestones

| Area | Title | Detail | Kind |
| --- | --- | --- | --- |
| `long-context` | 1M context | The checkpoint increases context to 1,048,576 positions. | `upgraded` |
| `reasoning` | Three effort settings | The API lets callers set reasoning depth. | `new` |
| `multimodal` | Spatial coding | Moonshot tests reconstruction of 3D objects from rendered views. | `upgraded` |
| `agentic` | Computer use | Moonshot evaluates the model on OSWorld V2.1 using Kimi Agent. | `upgraded` |

`deltaFromPredecessor` compares with Kimi K2.5 on disclosed specs. Context expands from 262,144 to 1,048,576 tokens. Published model parameters increase from 1T total and 32B active to 2.8T total and 104B active. The newer API adds three reasoning effort levels. Kimi K3 is Moonshot's direct post-training base. [K2.5 card][kimi-prev] · [K3.1 Pro card][kimi-card] · [API guide][kimi-api]

### Safety

`framework` and `level` are Undisclosed. `findings` records Moonshot's internal factuality stress test. Claim-level hallucinations decrease from 23.4% on Kimi K3 to 8.3% on Kimi K3.1 Pro. `limitations` records that this rate is for deliberately difficult prompts. The API guide also advises against relying on its web search during an update. [Launch article][kimi-launch] · [API guide][kimi-api]

### Benchmarks

These are Moonshot's results for the standard Pro model. The card specifies `max`, temperature 1.0, and top-p 0.95 for these results. [Model card evaluation and footnotes][kimi-card]

| Benchmark | Value | Unit | Mode or effort and note |
| --- | ---: | --- | --- |
| Terminal-Bench 4.0 | 65.7 | `%` | `max`, Claude Code harness. |
| DeepSWE v1.1 | 75.5 | `%` | `max`, Claude Code harness. |
| BenchCAD, without tools | 72.8 | `%` | `max`, single generation per case on 1,000 sampled cases. |
| BenchCAD, with tools | 92.7 | `%` | `max`, Claude Code harness on 1,000 sampled cases. |
| OSWorld V2.1 | 79.6 | `%` | `max`, Kimi Agent harness. |

## DeepSeek-V4-Pro-0813

| Field | Recommendation |
| --- | --- |
| `id`, `name`, `shortName` | `deepseek-v4-pro-0813`, DeepSeek-V4-Pro-0813, V4 Pro 0813 |
| `vendorId`, `vendorGroup` | `deepseek`, `china` |
| `familyId`, `familyName`, `generation` | `deepseek`, DeepSeek, `V4 Pro` |
| `predecessorId`, `kvasirKey` | `deepseek-r1`, `deepseek-v4-pro-0813` |
| `releaseDate`, `cardDate` | `2026-08-13`, `2026-08-13` |
| `status`, `featured` | `current`, `true` |
| `summary` | The general-availability release of DeepSeek-V4-Pro improves agent tasks and adds a DSpark speculative decoding module. |
| `releaseHighlight` | DeepSeek publishes MIT-licensed weights and adds three reasoning effort levels to the hosted service. |

**Source.** `cardType` is `web-model-card`. `primaryUrl` is the [DeepSeek model card][ds-card] and `primaryLabel` is “DeepSeek-V4-Pro-0813 Model Card.” HEAD and GET returned HTTP 200, `text/html; charset=utf-8`. `secondaryUrls` are the [release announcement][ds-launch], [V4 technical report][ds-report], [checkpoint configuration][ds-config], [license][ds-license], [hosted model list][ds-model-list], [reasoning controls][ds-thinking], and [R1 report][ds-prev]. `verifiedAt` is `2026-12-06`.

### Specs

| Field | Value |
| --- | --- |
| `architectureType`, `architectureDetails` | `moe`. It retains the V4-Pro Preview model structure and adds DSpark. The checkpoint configuration lists 384 routed experts, six selected per token, and one shared expert. |
| `parametersDisclosed`, `parametersTotalBillions`, `parametersActiveBillions` | `true`, `1600`, `49` |
| `parametersLabel` | Approximate backbone counts from the V4-Pro report. The 0813 card identifies the retained structure and the additional DSpark module. The exact combined count is Undisclosed in DeepSeek's release card. |
| `weights`, `license` | `open-weights`, MIT. |
| `contextWindowTokens`, `contextLabel` | `1048576`, checkpoint positions. The API also lists a 1M context window. |
| `maxOutputTokens`, `outputLabel` | `393216`, 384K hosted output cap for `deepseek-v4-pro`. The model card also recommends 384K for local use at `high` and `max`. |
| `knowledgeCutoff` | Undisclosed. |
| `modalitiesIn`, `modalitiesOut` | `[text, code]`, `[text, code, structured]`. Hosted support includes JSON responses and tool calls. |
| `reasoningMode`, `reasoningNote` | `hybrid-toggle`. The API supports thinking and non-thinking. Thinking defaults to `high`. The other effort levels are `low` and `max`. |
| `trainingDisclosure`, `trainingNotes` | `partial`. DeepSeek describes V4-Pro Preview training in the V4 report. The 0813 card confirms structural continuity and the added decoding module. The 0813-specific training recipe, token count, and compute are Undisclosed. |

Sources for model structure, weights and hosted limits. [Model card][ds-card] · [V4 report, section 4.2][ds-report] · [Configuration][ds-config] · [License][ds-license] · [Model list][ds-model-list] · [Hosted features][ds-features] · [Reasoning controls][ds-thinking]

### Capability milestones

| Area | Title | Detail | Kind |
| --- | --- | --- | --- |
| `reasoning` | Selectable thinking | The API adds three effort levels and supports disabling thinking. | `upgraded` |
| `long-context` | 1M context | The checkpoint configures 1,048,576 positions. | `upgraded` |
| `coding` | Agent coding | DeepSeek reports gains on repository and terminal tasks against V4-Pro Preview. | `upgraded` |
| `efficiency` | DSpark decoding | The release includes the speculative decoding module. | `new` |

`deltaFromPredecessor` compares with DeepSeek-R1 for catalog lineage. Context increases from 131,072 to 1,048,576 positions. The API adds a thinking toggle, effort levels, and structured tool calls. The release card compares 0813 scores with V4-Pro Preview. During that evaluation, DeepSWE increased from 12.8% to 62.7%. [R1 report][ds-prev] · [Model card][ds-card] · [Reasoning controls][ds-thinking] · [Hosted features][ds-features]

### Safety

`framework` and `level` are Undisclosed for 0813. `findings` records that DeepSeek documents a hosted content review control for inputs and outputs. `limitations` records that checkpoint-specific safety validation is Undisclosed. DeepSeek also describes compatibility limits for sampling controls in thinking mode. [Model card][ds-card] · [Chat API][ds-chat] · [Reasoning controls][ds-thinking]

### Benchmarks

DeepSeek reports these results in the 0813 model card. Its public code-agent evaluations use the minimal DeepSeek Harness, `max` effort, temperature 1.0, and top-p 0.95. [Evaluation table and notes][ds-card]

| Benchmark | Value | Unit | Mode or effort and note |
| --- | ---: | --- | --- |
| Terminal Bench 2.1 | 87.9 | `%` | `max`, minimal DeepSeek Harness. |
| NL2Repo | 61.5 | `%` | `max`, minimal DeepSeek Harness. |
| DeepSWE | 62.7 | `%` | `max`, minimal DeepSeek Harness. |
| Humanity's Last Exam, without tools | 42.7 | `%` | Without tools. Effort Undisclosed. |
| Humanity's Last Exam, with tools | 60.0 | `%` | With tools. Effort Undisclosed. |

## Qwen4-Max

| Field | Recommendation |
| --- | --- |
| `id`, `name`, `shortName` | `qwen4-max`, Qwen4-Max, Qwen4-Max |
| `vendorId`, `vendorGroup` | `qwen`, `china` |
| `familyId`, `familyName`, `generation` | `qwen`, Qwen, `4` |
| `predecessorId`, `kvasirKey` | `qwen3-235b-a22b`, `qwen4-max` |
| `releaseDate`, `cardDate` | `2026-11-16`, `2026-11-16` |
| `status`, `featured` | `current`, `true` |
| `summary` | Alibaba Cloud's hosted Qwen4 flagship combines a sparse mixture of experts with visual inputs and a 1M-token context window. |
| `releaseHighlight` | Qwen4-Max supports image and video inputs and offers up to 262,144 combined thinking and answer tokens through the hosted API. |

**Source.** `cardType` is `announcement-card`. `primaryUrl` is the [Alibaba Cloud GitHub announcement][qwen-primary] and `primaryLabel` is “Qwen4-Max Model Details and Launch.” HEAD and GET returned HTTP 200, `text/html; charset=utf-8`. `secondaryUrls` are the [Qwen Team launch article][qwen-launch], [Alibaba Cloud launch release][qwen-press], [Model Studio reference][qwen-api], [QwenCloud model table][qwen-cloud], and [Qwen3 checkpoint card][qwen-prev]. `verifiedAt` is `2026-12-06`. The Qwen Team blog returned HTTP 405 to HEAD and HTTP 200 to GET. The GitHub announcement passed both checks.

### Specs

| Field | Value |
| --- | --- |
| `architectureType`, `architectureDetails` | `moe`. The architecture combines Gated DeltaNet with Qwen Sparse Attention. It adds gated residual connections and n-gram embeddings. |
| `parametersDisclosed`, `parametersTotalBillions`, `parametersActiveBillions` | `true`, `2400`, `71` |
| `parametersLabel` | 2.4T backbone parameters and 71B active per token. Qwen reports another 328B n-gram embedding parameters separately. |
| `weights`, `license` | `proprietary`. Weight license is Undisclosed. The launch discussion describes plans for smaller Qwen4 checkpoints. |
| `contextWindowTokens`, `contextLabel` | `1000000`, 1,000,000 tokens on QwenCloud. |
| `maxOutputTokens`, `outputLabel` | `262144`, thinking and answer combined. The non-thinking cap is 131,072 tokens. |
| `knowledgeCutoff` | Undisclosed. |
| `modalitiesIn`, `modalitiesOut` | `[text, code, image, video]`, `[text, code, structured]`. Model Studio documents function calls and structured output. |
| `reasoningMode`, `reasoningNote` | `hybrid-toggle`. Thinking can be disabled. Model Studio publishes `low`, `high`, and `xhigh`, with `high` as default. |
| `trainingDisclosure`, `trainingNotes` | `partial`. Qwen describes pre-training stability after architecture and optimizer changes. It adds security checks to software engineering training tasks. Checkpoint-specific training token count and compute are Undisclosed. |

Sources for architecture, training and hosted capabilities. [GitHub announcement][qwen-primary] · [Qwen Team launch article][qwen-launch] · [Model Studio reference][qwen-api] · [QwenCloud model table][qwen-cloud]

### Capability milestones

| Area | Title | Detail | Kind |
| --- | --- | --- | --- |
| `multimodal` | Vision and video | The hosted API accepts images and video. | `new` |
| `long-context` | 1M context | QwenCloud exposes a 1,000,000-token context window. | `upgraded` |
| `efficiency` | Sparse attention | The model interleaves Gated DeltaNet and Qwen Sparse Attention. | `new` |
| `coding` | Long-running coding | The vendor evaluates terminal work and demonstrates coding projects through agent tools. | `upgraded` |

`deltaFromPredecessor` compares with Qwen3-235B-A22B for catalog lineage. Qwen4-Max adds native image and video input. The public context limit increases from 131,072 tokens with YaRN scaling to 1,000,000 hosted tokens. The Qwen3 checkpoint has Apache 2.0 weights. Qwen4-Max is available through hosted services. The launch benchmark baseline is Qwen3.8-Max. [Qwen3 card][qwen-prev] · [GitHub announcement][qwen-primary] · [Qwen Team launch article][qwen-launch] · [QwenCloud model table][qwen-cloud]

### Safety

`framework` is Alibaba's six-principle model governance program. `level` is Undisclosed. `findings` records Alibaba's internal secure-coding evaluation. The function-level joint security and functionality pass rate rose from 22.0% on Qwen3.8-Max to 31.8% on Qwen4-Max. `limitations` records that the launch article reports internal tests and leaves a formal safety tier Undisclosed. [Qwen Team launch article, Safety][qwen-launch]

### Benchmarks

The Qwen Team reports these results. The relative token reductions use Qwen3.8-Max as the baseline. [Qwen Team launch article][qwen-launch] · [Alibaba Cloud launch release][qwen-press]

| Benchmark | Value | Unit | Mode or effort and note |
| --- | ---: | --- | --- |
| Work360 | 52.69 | `score` | Effort Undisclosed for this absolute score. Qwen3.8-Max scored 47.74. |
| Work360, relative token reduction | 35 | `%` | `high`. Approximate reduction versus Qwen3.8-Max. |
| Terminal-Bench 4.0, relative token reduction | 48 | `%` | `xhigh`. Approximate reduction versus Qwen3.8-Max. |
| Last Secure Code Bench, joint function-level pass rate | 31.8 | `%` | Effort Undisclosed. Functions must pass security and functionality checks. |

## MiniMax M4

| Field | Recommendation |
| --- | --- |
| `id`, `name`, `shortName` | `minimax-m4`, MiniMax M4, M4 |
| `vendorId`, `vendorGroup` | `minimax`, `china` |
| `familyId`, `familyName`, `generation` | `minimax`, MiniMax, `M4` |
| `predecessorId`, `kvasirKey` | `null`, `minimax-m4` |
| `releaseDate`, `cardDate` | `2026-12-03`, `2026-12-03` |
| `status`, `featured` | `current`, `true` |
| `summary` | MiniMax M4 is a sparse multimodal mixture-of-experts model for long-running coding and computer tasks. |
| `releaseHighlight` | MiniMax reports 2.74T total parameters, 66B active per token, and a 1M-token context window. |

**Source.** `cardType` is `technical-report-pdf`. `primaryUrl` is the [revision of the MiniMax M4 report][mini-report] published on December 3. `primaryLabel` is “MiniMax M4 Technical Report.” HEAD and GET returned HTTP 200, `application/octet-stream`. The file begins with the PDF signature and the PDF text is readable. `secondaryUrls` are the [report history][mini-history], [release article][mini-launch], [release repository][mini-repo], [official CLI release work][mini-cli], [text generation guide][mini-api], and [tool-use guide][mini-tools]. `verifiedAt` is `2026-12-06`.

The report history records December 3. MiniMax's official CLI added M4 that day. Artificial Analysis records public model availability on December 3. MiniMax's launch article metadata records December 4. [Report history][mini-history] · [Official CLI release work][mini-cli] · [Release article][mini-launch] · [Artificial Analysis release date][mini-aa]

### Specs

| Field | Value |
| --- | --- |
| `architectureType`, `architectureDetails` | `moe`. The 68-layer backbone uses MiniMax Sparse Attention 2 and a vision encoder with cross-frame attention. Expert layers select four routed experts per token and use one shared expert. |
| `parametersDisclosed`, `parametersTotalBillions`, `parametersActiveBillions` | `true`, `2740`, `66` |
| `parametersLabel` | 2.74T total and 66B active per token in the technical report. |
| `weights`, `license` | `proprietary`. Public weight license is Undisclosed. The release repository lists public weights as forthcoming. |
| `contextWindowTokens`, `contextLabel` | `1000000`, 1,000,000 tokens on the MiniMax API. |
| `maxOutputTokens`, `outputLabel` | `null`, maximum hosted generation length is Undisclosed in the checked MiniMax docs. The API's client-supplied output limit includes thinking tokens. |
| `knowledgeCutoff` | Undisclosed. |
| `modalitiesIn`, `modalitiesOut` | `[text, code, image, video]`, `[text, code, structured]`. The report documents native image and video processing. The hosted tool API returns structured calls. |
| `reasoningMode`, `reasoningNote` | `adaptive-effort`. Thinking stays enabled. The API supports `low`, `medium`, `high`, `xhigh`, and `max`. Default is `max`. |
| `trainingDisclosure`, `trainingNotes` | `detailed`. MiniMax pre-trains with a 24K context and extends context during mid-training. It trains specialist models with reinforcement learning, then consolidates them through multi-teacher on-policy distillation. Training token totals and monetary cost are Undisclosed. |

Sources for model design, training and release status. [Technical report, sections 2 and 4–6][mini-report] · [Release repository][mini-repo] · [Text generation guide][mini-api] · [OpenAI-compatible API][mini-chat] · [Tool-use guide][mini-tools]

### Capability milestones

| Area | Title | Detail | Kind |
| --- | --- | --- | --- |
| `efficiency` | Sparse context access | MiniMax Sparse Attention 2 and MFlashKV support moving runtime cache data to SSDs. | `new` |
| `multimodal` | Native video | The vision encoder processes image and video segments. | `new` |
| `reasoning` | Five effort levels | MiniMax reports rising scores and token usage across its effort settings on three test sets. | `new` |
| `agentic` | Desktop computer use | MiniMax evaluates a computer-use tool integration on the OSWorld V2.1 Full Set. | `new` |

`deltaFromPredecessor` is `[]`. M4 is the first MiniMax record in this set. [Technical report][mini-report]

### Safety

`framework` and `level` are Undisclosed. `findings` records that MiniMax reduced some cybersecurity capabilities in the public general-purpose release. MiniMax describes internal and third-party evaluations for the planned weight release. `limitations` records that generated artifacts can differ from the model's claims about them. The report also describes interaction overhead in real desktop tasks. [Release article][mini-launch] · [Technical report, section 7][mini-report]

### Benchmarks

MiniMax identifies the following as its own evaluations. Table 2 uses `max`, temperature 1.0, and top-p 0.95 by default. Figure 28 reports selected results at other effort levels. [Technical report, table 2, figure 28 and appendix B][mini-report]

| Benchmark | Value | Unit | Mode or effort and note |
| --- | ---: | --- | --- |
| Code++ | 50.3 | `%` | `max`, Claude Code. Mean pass rate on 50 internal tasks with eight runs per task. |
| ProgramBench | 40.0 | `score` | `max`, OpenCode 2.2.7. Internal evaluation. |
| OSWorld V2.1 | 80.0 | `%` | `max`, Full Set, Claude Code and MiniMax's computer-use tools. |
| OSWorld V2.1 | 78.4 | `%` | `xhigh`, effort comparison in figure 28. |
| Frontier Finance | 64.1 | `score` | `max`, internal evaluation with a LangChain version of Finance Agent v2. |

## Capability tracks

The preceding sections cite the evidence for these catalog values. Kimi's video support refers to its hosted API. MiniMax's video support refers to the native model architecture in the report. [Kimi API guide][kimi-api] · [MiniMax report, section 2.2][mini-report]

| Model | `reasoningEffortControl` | `nativeMultimodalVision` | `nativeAudioOrVideo` | `agenticComputerUse` | `autonomousCoding` | `longContext1M` | `structuredToolUse` | `openWeights` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| GLM-5.4 | supported | supported | supported | absent | supported | supported | supported | absent |
| Kimi K3.1 Pro | supported | supported | supported | supported | supported | supported | supported | supported |
| DeepSeek-V4-Pro-0813 | supported | absent | absent | absent | supported | supported | supported | supported |
| Qwen4-Max | supported | supported | supported | absent | supported | supported | supported | absent |
| MiniMax M4 | supported | supported | supported | supported | supported | supported | supported | absent |

[glm-launch]: https://z.ai/blog/glm-5.4
[glm-article]: https://z.ai/blog/assets/glm-5.4-BMkt6-kI.js
[glm-api]: https://docs.z.ai/guides/llm/glm-5.4
[glm-zcode]: https://zcode.z.ai/en/docs/qa
[glm-zcode-release]: https://zcode.z.ai/en/changelog
[glm-modelstudio]: https://docs.modelstudio.console.alibabacloud.com/en/model-studio/glm-5-4
[glm-win]: https://cdn.bigmodel.cn/markdown/feishu-77ddd119d9-1.jpg
[glm-prev]: https://huggingface.co/zai-org/GLM-5.3
[glm-base]: https://arxiv.org/pdf/2602.15763v1
[glm-aa]: https://artificialanalysis.ai/models/glm-5-4
[kimi-card]: https://huggingface.co/moonshotai/Kimi-K3.1-Pro
[kimi-launch]: https://www.kimi.com/en/blog/kimi-k3-1-pro
[kimi-index]: https://www.kimi.com/en/blog/
[kimi-history]: https://huggingface.co/api/models/moonshotai/Kimi-K3.1-Pro/commits/main
[kimi-initial]: https://huggingface.co/moonshotai/Kimi-K3.1-Pro/blob/6d0a0202956796543364d666ab19c6ad1a494ee1/README.md
[kimi-api]: https://platform.kimi.ai/docs/guide/kimi-k3-1-pro-quickstart
[kimi-license]: https://huggingface.co/moonshotai/Kimi-K3.1-Pro/blob/main/LICENSE
[kimi-prev]: https://huggingface.co/moonshotai/Kimi-K2.5
[kimi-aa]: https://artificialanalysis.ai/models/kimi-k3-1-pro
[ds-card]: https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813
[ds-launch]: https://api-docs.deepseek.com/news/news260813/
[ds-config]: https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813/blob/main/config.json
[ds-report]: https://arxiv.org/pdf/2606.19348
[ds-license]: https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813/blob/main/LICENSE
[ds-model-list]: https://api-docs.deepseek.com/api/list-models/
[ds-features]: https://api-docs.deepseek.com/quick_start/pricing/
[ds-thinking]: https://api-docs.deepseek.com/guides/thinking_mode/
[ds-chat]: https://api-docs.deepseek.com/api/create-chat-completion/
[ds-prev]: https://arxiv.org/pdf/2501.12948v1
[ds-aa]: https://artificialanalysis.ai/models/deepseek-v4-pro
[qwen-primary]: https://github.com/AlibabaCloud-Official/Qwen4/discussions/1
[qwen-launch]: https://qwen.ai/blog?id=qwen4-max
[qwen-press]: https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max?_p_lc=1
[qwen-api]: https://docs.bailian.console.aliyun.com/en/model-studio/qwen4-max
[qwen-cloud]: https://docs.qwencloud.com/developer-guides/getting-started/text-generation-models
[qwen-prev]: https://huggingface.co/Qwen/Qwen3-235B-A22B
[qwen-aa]: https://artificialanalysis.ai/models/qwen4-max
[mini-report]: https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M4/8ec83a291b93a335f62850d78fb46895af75c4b7/docs/MiniMax_M4_Technical_Report.pdf
[mini-history]: https://api.github.com/repos/MiniMax-AI/MiniMax-M4/commits?path=docs%2FMiniMax_M4_Technical_Report.pdf
[mini-repo]: https://github.com/MiniMax-AI/MiniMax-M4
[mini-launch]: https://www.minimax.io/blog/m4
[mini-cli]: https://github.com/MiniMax-AI/cli/pull/314
[mini-api]: https://platform.minimax.io/docs/guides/text-generation
[mini-chat]: https://platform.minimax.io/docs/api-reference/text-openai-api.md
[mini-tools]: https://platform.minimax.io/docs/guides/text-m3-function-call.md
[mini-aa]: https://artificialanalysis.ai/models/minimax-m4

## Verified models

| Model | Release date | Card date | Primary source | Final HEAD HTTP status | Content type |
| --- | --- | --- | --- | --- | --- |
| GLM-5.4 | 2026-11-23 | 2026-11-23 | [Z.ai launch article][glm-launch] | 200 | `text/html` |
| Kimi K3.1 Pro | 2026-10-24 | 2026-11-02 | [Moonshot model card][kimi-card] | 200 | `text/html; charset=utf-8` |
| DeepSeek-V4-Pro-0813 | 2026-08-13 | 2026-08-13 | [DeepSeek model card][ds-card] | 200 | `text/html; charset=utf-8` |
| Qwen4-Max | 2026-11-16 | 2026-11-16 | [Alibaba Cloud announcement][qwen-primary] | 200 | `text/html; charset=utf-8` |
| MiniMax M4 | 2026-12-03 | 2026-12-03 | [MiniMax technical report][mini-report] | 200 | `application/octet-stream` |
