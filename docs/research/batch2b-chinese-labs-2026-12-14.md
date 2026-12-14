# Edda Batch 2b — Chinese model cards

Verification date **2026-12-14**. The JSON contains five ModelCard entries and four updates to existing lineage edges. All five cards use the catalog's Legacy status for historical releases. The research uses the vendor files supplied in `src/` under the batch directory. The HTTP log covers each cited address, with the final response after redirects.

The release date follows the public launch. The card date follows the public launch card or contemporaneous card history. Repository creation timestamps can precede public release. Vendor scores belong to the named checkpoint and evaluation mode. The report uses `Undisclosed` for fields without checkpoint-specific figures.

## Qwen3.5-397B-A17B

- **Launch and scope.** The Qwen repository states, “2026-02-16: We release Qwen3.5. The first release includes a 397B-A17B MoE model.” The card covers the downloadable checkpoint. Qwen3.5-Plus is the corresponding managed product with additional features. [Qwen release history](https://github.com/QwenLM/Qwen3.8), [model card](https://huggingface.co/Qwen/Qwen3.5-397B-A17B)
- **Architecture and input.** The card states, “Number of Parameters: 397B in total and 17B activated” and “Number of Activated Experts: 10 Routed + 1 Shared”. The 60-layer language configuration specifies 512 routed experts and 10 selections per token. The serving examples document image and video input, a thinking switch, and tool-call parsers. The license heading is “Apache License” and “Version 2.0, January 2004”. [model card text, Model Overview and Quickstart](https://huggingface.co/Qwen/Qwen3.5-397B-A17B/raw/main/README.md), [configuration](https://huggingface.co/Qwen/Qwen3.5-397B-A17B/raw/main/config.json), [checkpoint license](https://huggingface.co/Qwen/Qwen3.5-397B-A17B/raw/main/LICENSE)
- **Context and output.** The card states, “Context Length: 262,144 natively and extensible up to 1,010,000 tokens.” The card documents YaRN, cautions about short-text performance, and gives output recommendations of 32,768 and 81,920 tokens. QwenCloud lists “Maximum Output” as “65536” and “Maximum Chain-of-Thought” as “81920” for the exact model ID. The checkpoint's hard output limit is Undisclosed. [model card text, Processing Long Texts and Best Practices](https://huggingface.co/Qwen/Qwen3.5-397B-A17B/raw/main/README.md), [QwenCloud context limits](https://docs.qwencloud.com/models/qwen3-5-397b-a17b.md)
- **Training and safety.** The card describes “Early fusion training on multimodal tokens” and “asynchronous RL frameworks”. The public checkpoint card omits a total training token count, training cost, knowledge cutoff, and formal safety assessment. [model card text, Qwen3.5 Highlights](https://huggingface.co/Qwen/Qwen3.5-397B-A17B/raw/main/README.md)
- **Availability.** The dated Model Studio notice is titled “【大模型服务平台百炼】部分Qwen3.5系列旧版本模型下线通知”. It shows “2026-10-19 17:41:49”. The international retirement table names “qwen3.5-397b-a17b” with “January 19, 2027 10:00 (UTC+8) (subject to the actual change time)”. The detailed QwenCloud notice gives “November 18, 2026 (End of Marketing - EOM)” and “January 19, 2027 (Official Decommissioning)”. It lists `qwen3.8-flash` as the replacement. These dates cover hosted service. [dated Model Studio notice](https://www.aliyun.com/notice/118728), [Model Studio lifecycle table](https://www.alibabacloud.com/help/en/model-studio/model-depreciation), [QwenCloud detailed retirement notice](https://docs.qwencloud.com/changelog/model-deprecations/qwen3.5-legacy-models.md)

| Model card row | Qwen3.5-397B-A17B value | Evaluation details |
| --- | ---: | --- |
| GPQA | 88.4 | Checkpoint column. Reasoning settings are Undisclosed. |
| AIME26 | 91.3 | Checkpoint column. Reasoning settings are Undisclosed. |
| SWE-bench Verified | 76.4 | Coding Agent section. Harness and reasoning effort are Undisclosed for this row. |
| BrowseComp | 69.0/78.6 | Context folding and discard-all context management, respectively. |

The BrowseComp footnote states, “BrowseComp: we tested two strategies, simple context-folding achieved a score of 69.0, while using the same discard-all strategy as DeepSeek-V3.2 and Kimi K2.5 achieved 78.6.” [model card text, Benchmark Results](https://huggingface.co/Qwen/Qwen3.5-397B-A17B/raw/main/README.md)

## Kimi K2 Thinking

- **Launch and scope.** The vendor launch announcement displays “2025年11月06日”. The English launch article states, “It is also accessible through the Kimi K2 Thinking API.” The release card separately lists the downloadable checkpoint. [dated Moonshot API announcement](https://platform.kimi.com/blog/posts/k2-think), [Moonshot launch article](https://www.kimi.com/en/blog/kimi-k2-thinking), [model card](https://huggingface.co/moonshotai/Kimi-K2-Thinking)
- **Architecture and limits.** The Model Summary table lists “Total Parameters” as “1T”, “Activated Parameters” as “32B”, and “Context Length” as “256K”. The configuration specifies `"max_position_embeddings": 262144`. The table lists 61 layers, 384 experts, eight selected experts, and one shared expert. The hard checkpoint output limit and knowledge cutoff are Undisclosed. [model card text, Model Summary](https://huggingface.co/moonshotai/Kimi-K2-Thinking/raw/main/README.md), [configuration](https://huggingface.co/moonshotai/Kimi-K2-Thinking/raw/main/config.json)
- **Reasoning and training.** Moonshot describes “interleave chain-of-thought reasoning with function calls” and “Quantization-Aware Training (QAT) during the post-training phase”. The model card reports 200 to 300 consecutive tool invocations. Its Heavy Mode uses eight parallel attempts and a final synthesis. Moonshot warns that the launch chat experience on kimi.com limits tool use. The vendor does not publish a checkpoint-specific training token count, cost, or safety tier in these sources. [model card text, Key Features, Footnotes, and Native INT4 Quantization](https://huggingface.co/moonshotai/Kimi-K2-Thinking/raw/main/README.md)
- **License.** The heading is “Modified MIT License”. The vendor adds a display condition for relevant services above “100 million monthly active users” or “20 million US dollars” in monthly revenue. [checkpoint license](https://huggingface.co/moonshotai/Kimi-K2-Thinking/raw/main/LICENSE)
- **API shutdown.** The May snapshot says, “series models will be officially discontinued on **May 25, 2026**”. Its affected model table lists `kimi-k2-thinking`. The September snapshot says, “The `kimi-k2` series models were officially discontinued on **May 25, 2026** and are no longer maintained or supported.” It names Kimi K3 for migration. The current changelog records the retirement in May, and the current model list marks the API identifier “Deprecated”. The two snapshots preserve Moonshot's own text. [May 5 snapshot of Moonshot's model list](https://web.archive.org/web/20260505102058id_/https://platform.kimi.ai/docs/models.md), [September 23 snapshot of Moonshot's model list](https://web.archive.org/web/20260923034613id_/https://platform.kimi.ai/docs/models.md), [Kimi API changelog](https://platform.kimi.ai/docs/platform-changelog.md), [Kimi API model list](https://platform.kimi.ai/docs/models.md)

| Model card row | K2 Thinking value | Evaluation details |
| --- | ---: | --- |
| HLE (Text-only) | 23.9 | Source setting “no tools”. 96K thinking budget. |
| HLE (Text-only) | 44.9 | Source setting “w/ tools”. 120 steps, 48K reasoning tokens per step. |
| AIME25 | 94.5 | Source setting “no tools”. 96K thinking budget, mean of 32 runs. |
| BrowseComp | 60.2 | Source setting “w/ tools”. Up to 300 steps, 24K reasoning tokens per step. |
| SWE-bench Verified | 71.3 | Source setting “w/ tools”. Moonshot's SWE-agent-based harness, mean of five runs. |

Moonshot uses INT4 precision for these scores. The general evaluation settings are temperature 1.0 and 256K context. [model card text, Evaluation Results and Footnotes](https://huggingface.co/moonshotai/Kimi-K2-Thinking/raw/main/README.md)

## GLM-4.6

- **Launch.** The release notes label the entry “2025-09-30” and “GLM-4.6”. The checkpoint card declares `license: mit`. [Z.ai release notes](https://docs.z.ai/release-notes/new-released.md), [model card](https://huggingface.co/zai-org/GLM-4.6), [model card text](https://huggingface.co/zai-org/GLM-4.6/raw/main/README.md)
- **Scope and limits.** The model card states, “The context window has been expanded from 128K to 200K tokens”. The configuration specifies `"max_position_embeddings": 202752`, 92 layers, 160 routed experts, eight expert selections, and one shared expert. The API guide lists “Maximum Output Tokens” as “128K” and both modalities as “Text”. The hard checkpoint output limit is Undisclosed. [configuration](https://huggingface.co/zai-org/GLM-4.6/raw/main/config.json), [Z.ai hosted model guide](https://docs.z.ai/guides/llm/glm-4.6.md)
- **Parameters.** The vendor checkpoint repository's Safetensors metadata reports `safetensors.total = 356785898816`. The card labels this figure as the published checkpoint count. The vendor launch card does not provide an active count. GLM-4.5's vendor-reported counts use a different reporting basis. [checkpoint metadata](https://huggingface.co/api/models/zai-org/GLM-4.6), [model card text](https://huggingface.co/zai-org/GLM-4.6/raw/main/README.md), [GLM-4.5 model card](https://huggingface.co/zai-org/GLM-4.5/raw/main/README.md)
- **Reasoning and training.** The API reference lists `enabled` and `disabled` as thinking settings for the supported model series. The tool guide states, “GLM-4.6 continues generating responses based on the tool execution results”. Z.ai's GLM-4 family summary covers “multilingual text, synthetic reasoning data, and long-context, conversational and task-oriented data.” Its family-wide collection date does not identify a GLM-4.6 cutoff. Checkpoint-specific training totals, cost, and safety findings are Undisclosed. [Z.ai chat completion API](https://docs.z.ai/api-reference/llm/chat-completion.md), [Z.ai reasoning guide](https://raw.githubusercontent.com/zai-org/GLM-4.5/main/resources/glm_4.6_tir_guide.md), [GLM-4 training content summary, section 1.3](https://cdn.bigmodel.cn/static/platform/files/docs/GLM-4%20family%20Training%20Data%20Summary.pdf)
- **Availability.** The official hosted guide was available on the verification date. A dated retirement for the exact text model is Undisclosed in the reviewed vendor material. The GLM-4.6V vision model has a separate identifier. [Z.ai hosted model guide](https://docs.z.ai/guides/llm/glm-4.6.md)

The official chart labels the test condition “Evaluation results under 128K context length”. The graph prints numeric scores without a unit. The table retains its labels and values. The GLM-4.5 and GLM-4.6 figures used in the SWE-bench delta come from the same chart. [Z.ai benchmark chart](https://cdn.bigmodel.cn/markdown/1759214269399glm-4.6-1.png?attname=glm-4.6-1.png)

| Chart label | GLM-4.6 score | Evaluation details |
| --- | ---: | --- |
| AIME 25 | 93.9 | Main bar. The chart separately reports 98.6 “w/ Tools”. |
| LiveCodeBench v6 | 82.8 | Main bar. The chart separately reports 84.5 “w/ Tools”. |
| HLE | 30.4 | “w/ Tools”. The chart does not identify the test subset. |
| SWE-bench Verified | 68.0 | The same chart shows 64.2 for GLM-4.5. |
| BrowseComp | 45.1 | The chart does not specify the reasoning effort. |

## MiniMax M2

- **Launch and scope.** MiniMax dates its announcement “2025.10.27”. The release notes list “Oct. 27, 2025” and “MiniMax-M2 Released. An Efficient Model for the Agentic Era.” The card describes the released model as a text generation checkpoint. [MiniMax announcement](https://www.minimax.io/news/minimax-m2), [MiniMax release notes](https://platform.minimax.io/docs/release-notes/models.md), [model card](https://huggingface.co/MiniMaxAI/MiniMax-M2)
- **Architecture and thinking.** The model card states “230 billion total parameters with 10 billion active parameters” and “MiniMax-M2 is an interleaved thinking model.” The configuration specifies 62 layers, 256 experts, eight selections per token, and `"max_position_embeddings": 196608`. The hard output limit, knowledge cutoff, checkpoint-specific training details, and safety assessment are Undisclosed in these sources. [model card text, Highlights and Inference Parameters](https://huggingface.co/MiniMaxAI/MiniMax-M2/raw/main/README.md), [configuration](https://huggingface.co/MiniMaxAI/MiniMax-M2/raw/main/config.json)
- **License.** The repository license starts “MIT License”. It adds a display condition above “100 million monthly active users” or “30 million US dollars” in annual recurring revenue. The catalog uses Modified MIT. [MiniMax M2 license](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M2/main/LICENSE)
- **Availability.** The vendor API list reads `| MiniMax-M2 | LLM | Retired |`. The list gives no effective day for this row. It gives dated events for M2.5 and M2.7 in a separate notice. The M2 entry therefore records the retirement here, at the available precision. [MiniMax API model list](https://platform.minimax.io/docs/faq/models.md)

| Model card row | MiniMax-M2 value | Evaluation details |
| --- | ---: | --- |
| SWE-bench Verified | 69.4 | R2E-Gym on OpenHands, 128K context, up to 100 steps, no test-time scaling. |
| Terminal-Bench | 46.3 | Claude Code with the official benchmark repository at `94bf692`, mean of eight runs. |
| BrowseComp | 44 | WebExplorer-based agent, with adjusted tool descriptions. |
| HLE (w/ tools) | 31.8 | Text-only subset with search and Python. |

The scores come from the card's Coding & Agentic Benchmarks table. [model card text, Coding & Agentic Benchmarks](https://huggingface.co/MiniMaxAI/MiniMax-M2/raw/main/README.md)

## MiniMax M2.5

- **Launch and scope.** The announcement displays “2026.2.12”. The initial release-day card states, “Today we're introducing our latest model, MiniMax-M2.5.” The card history lists the February 12 documentation update. The model license separately gives “MiniMax-M2.5 Version Release Date: 2026-02-13”. [MiniMax announcement](https://www.minimax.io/news/minimax-m25), [release-day card snapshot](https://huggingface.co/MiniMaxAI/MiniMax-M2.5/raw/6ff285653e093c76a26a2254fd7c3533c15143cb/README.md), [checkpoint history](https://huggingface.co/api/models/MiniMaxAI/MiniMax-M2.5/commits/main), [checkpoint license](https://huggingface.co/MiniMaxAI/MiniMax-M2.5/raw/main/LICENSE-MODEL)
- **Architecture and limits.** The configuration lists `"MiniMaxM2ForCausalLM"`, 62 layers, 256 experts, eight selections, and `"max_position_embeddings": 196608`. The Safetensors metadata reports `safetensors.total = 228689764864`. The official release material gives no active parameter count for M2.5. QwenCloud lists “Context Window” as “204800” and “Max Output Length” as “32768” for its service. The checkpoint's hard output limit and knowledge cutoff are Undisclosed. [model card](https://huggingface.co/MiniMaxAI/MiniMax-M2.5), [configuration](https://huggingface.co/MiniMaxAI/MiniMax-M2.5/raw/main/config.json), [checkpoint metadata](https://huggingface.co/api/models/MiniMaxAI/MiniMax-M2.5), [QwenCloud model guide](https://docs.qwencloud.com/models/minimax-m2-5.md)
- **Training and reasoning.** MiniMax reports “more than 200,000 real-world environments” for coding training. It describes Forge, process rewards, and task-completion-time feedback. In its official repository, a contributor states, “Currently, turning off thinking is not supported.” The total checkpoint training token count and cost are Undisclosed. [model card text, Coding and RL Scaling](https://huggingface.co/MiniMaxAI/MiniMax-M2.5/raw/main/README.md), [MiniMax repository response](https://github.com/MiniMax-AI/MiniMax-M2/issues/68)
- **License and safety.** The file distributed with the weights is headed “MINIMAX MODEL LICENSE” and contains a “Prohibited Uses Policy”. The catalog uses the license file for its label. The README's Modified MIT metadata still points to a different license path. A checkpoint-specific safety tier is Undisclosed. [model license](https://huggingface.co/MiniMaxAI/MiniMax-M2.5/raw/main/LICENSE-MODEL), [model card text](https://huggingface.co/MiniMaxAI/MiniMax-M2.5/raw/main/README.md)
- **MiniMax API availability.** The notice gives “October 19, 2026” for loss of new-user access and “November 18, 2026” for retirement. Its plan section states “automatically be routed to **M3.1 Flash**”. The November shutdown applies to existing pay-as-you-go users. M Plan and Token Plan requests use the same identifier for the replacement from October 19. [MiniMax retirement notice](https://platform.minimax.io/docs/faq/models.md)
- **QwenCloud availability.** The notice records “December 30, 2026 (End of Marketing - EOM)” and “March 1, 2027 (Official decommissioning)”. The model row pairs `MiniMax-M2.5` with `kimi-k3.1-pro`. This schedule applies to all QwenCloud regions. [QwenCloud retirement notice](https://docs.qwencloud.com/changelog/model-deprecations/2345.md)

| Model card row or text | MiniMax-M2.5 value | Evaluation details |
| --- | ---: | --- |
| SWE-Bench Verified | 80.2% | Claude Code with an overridden default prompt, mean of four runs. |
| SWE-Bench Verified | 79.7 | Droid, default prompt. |
| SWE-Bench Verified | 76.1 | OpenCode, default prompt. |
| Multi-SWE-Bench | 51.3% | Claude Code with an overridden default prompt, mean of four runs. |
| BrowseComp | 76.3% | WebExplorer-based agent. The report discards history above 30% context use. |

The release states “80.2% in SWE-Bench Verified”, “51.3% in Multi-SWE-Bench”, and “76.3% in BrowseComp”. The card lists the additional harness results and evaluation methods. The SWE-bench Verified harness changed from M2 to M2.5, so the lineage delta uses training scope, configuration, and licensing. [MiniMax announcement](https://www.minimax.io/news/minimax-m25), [model card text, Coding and Evaluation methods](https://huggingface.co/MiniMaxAI/MiniMax-M2.5/raw/main/README.md), [M2 Coding & Agentic Benchmarks](https://huggingface.co/MiniMaxAI/MiniMax-M2/raw/main/README.md)

## Evidence for lineage edits

- **Qwen3.8-2.4T-A95B.** The successor card states, “Number of Parameters: 2.4T in total and 95B activated”. It documents 262,144 native tokens, 1,010,000 extended tokens, three effort levels, and the custom Max license. Its hosted Max service lists vision separately. The Qwen3 predecessor card states, “Number of Parameters: 235B in total and 22B activated” and gives 32,768 native tokens and 131,072 with YaRN. [Qwen3.8 checkpoint card](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B/raw/main/README.md), [Qwen3.5 checkpoint card](https://huggingface.co/Qwen/Qwen3.5-397B-A17B/raw/main/README.md), [Qwen3 checkpoint card](https://huggingface.co/Qwen/Qwen3-235B-A22B/raw/main/README.md)
- **Kimi K2.5.** The successor card gives “instant and thinking modes” and describes a “self-directed, coordinated swarm-like execution scheme”. It documents native visual input and the same 256K context class. The technical description identifies Kimi K2 Base as the backbone. The Edda edge records release succession within the family. [Kimi K2.5 checkpoint card](https://huggingface.co/moonshotai/Kimi-K2.5/raw/main/README.md), [Kimi K2 Thinking checkpoint card](https://huggingface.co/moonshotai/Kimi-K2-Thinking/raw/main/README.md)
- **GLM-5.** The card reports “744B parameters (40B active)” and “DeepSeek Sparse Attention (DSA)”. Its configuration lists 202,752 context positions. The technical report gives the 200K training stage and describes asynchronous reinforcement learning. Its cited 355B/32B comparison applies to GLM-4.5. [GLM-5 checkpoint card](https://huggingface.co/zai-org/GLM-5/raw/main/README.md), [GLM-5 configuration](https://huggingface.co/zai-org/GLM-5/raw/main/config.json), [GLM-5 technical report](https://arxiv.org/html/2602.15763v1), [GLM-4.6 configuration](https://huggingface.co/zai-org/GLM-4.6/raw/main/config.json)
- **MiniMax M3.** The successor card states, “MiniMax-M3 is a native multimodal model with 1M context.” It describes MiniMax Sparse Attention and lists enabled, adaptive, and disabled thinking. Its license starts “MINIMAX COMMUNITY LICENSE”. The requested Edda edge connects M2.5 to M3. The MiniMax release history also lists intermediate M2-series models. [MiniMax M3 checkpoint card](https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/main/README.md), [MiniMax M3 license](https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/main/LICENSE), [MiniMax M2.5 configuration](https://huggingface.co/MiniMaxAI/MiniMax-M2.5/raw/main/config.json), [MiniMax M2.5 license](https://huggingface.co/MiniMaxAI/MiniMax-M2.5/raw/main/LICENSE-MODEL), [MiniMax release timeline](https://platform.minimax.io/docs/release-notes/models.md)

## HTTP 200 log

Each row records an HTTPS GET. The timestamp is in UTC. The final URL matched the requested URL for every row.

| Check time (UTC) | HTTP status | Redirects | Requested URL |
| --- | ---: | ---: | --- |
| 2026-12-14T00:25:00Z | 200 | 0 | <https://arxiv.org/html/2602.15763v1> |
| 2026-12-14T00:25:01Z | 200 | 0 | <https://cdn.bigmodel.cn/markdown/1759214269399glm-4.6-1.png?attname=glm-4.6-1.png> |
| 2026-12-14T00:25:01Z | 200 | 0 | <https://cdn.bigmodel.cn/static/platform/files/docs/GLM-4%20family%20Training%20Data%20Summary.pdf> |
| 2026-12-14T00:25:00Z | 200 | 0 | <https://docs.qwencloud.com/changelog/model-deprecations/2345.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://docs.qwencloud.com/changelog/model-deprecations/qwen3.5-legacy-models.md> |
| 2026-12-14T00:25:00Z | 200 | 0 | <https://docs.qwencloud.com/models/minimax-m2-5.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://docs.qwencloud.com/models/qwen3-5-397b-a17b.md> |
| 2026-12-14T00:25:38Z | 200 | 0 | <https://docs.z.ai/api-reference/llm/chat-completion.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://docs.z.ai/guides/llm/glm-4.6.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://docs.z.ai/release-notes/new-released.md> |
| 2026-12-14T00:25:00Z | 200 | 0 | <https://github.com/MiniMax-AI/MiniMax-M2/issues/68> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://github.com/QwenLM/Qwen3.8> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/api/models/MiniMaxAI/MiniMax-M2.5> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/api/models/MiniMaxAI/MiniMax-M2.5/commits/main> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/api/models/zai-org/GLM-4.6> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/MiniMaxAI/MiniMax-M2> |
| 2026-12-14T00:25:00Z | 200 | 0 | <https://huggingface.co/MiniMaxAI/MiniMax-M2.5> |
| 2026-12-14T00:25:00Z | 200 | 0 | <https://huggingface.co/MiniMaxAI/MiniMax-M2.5/raw/6ff285653e093c76a26a2254fd7c3533c15143cb/README.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/MiniMaxAI/MiniMax-M2.5/raw/main/config.json> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/MiniMaxAI/MiniMax-M2.5/raw/main/LICENSE-MODEL> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/MiniMaxAI/MiniMax-M2.5/raw/main/README.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/MiniMaxAI/MiniMax-M2/raw/main/config.json> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/MiniMaxAI/MiniMax-M2/raw/main/README.md> |
| 2026-12-14T00:25:00Z | 200 | 0 | <https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/main/LICENSE> |
| 2026-12-14T00:25:00Z | 200 | 0 | <https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/main/README.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/moonshotai/Kimi-K2-Thinking> |
| 2026-12-14T00:24:58Z | 200 | 0 | <https://huggingface.co/moonshotai/Kimi-K2-Thinking/raw/main/config.json> |
| 2026-12-14T00:24:58Z | 200 | 0 | <https://huggingface.co/moonshotai/Kimi-K2-Thinking/raw/main/LICENSE> |
| 2026-12-14T00:24:58Z | 200 | 0 | <https://huggingface.co/moonshotai/Kimi-K2-Thinking/raw/main/README.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/moonshotai/Kimi-K2.5/raw/main/README.md> |
| 2026-12-14T00:24:58Z | 200 | 0 | <https://huggingface.co/Qwen/Qwen3-235B-A22B/raw/main/README.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/Qwen/Qwen3.5-397B-A17B> |
| 2026-12-14T00:24:58Z | 200 | 0 | <https://huggingface.co/Qwen/Qwen3.5-397B-A17B/raw/main/config.json> |
| 2026-12-14T00:24:58Z | 200 | 0 | <https://huggingface.co/Qwen/Qwen3.5-397B-A17B/raw/main/LICENSE> |
| 2026-12-14T00:24:58Z | 200 | 0 | <https://huggingface.co/Qwen/Qwen3.5-397B-A17B/raw/main/README.md> |
| 2026-12-14T00:24:58Z | 200 | 0 | <https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B/raw/main/README.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/zai-org/GLM-4.5/raw/main/README.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/zai-org/GLM-4.6> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/zai-org/GLM-4.6/raw/main/config.json> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/zai-org/GLM-4.6/raw/main/README.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/zai-org/GLM-5/raw/main/config.json> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://huggingface.co/zai-org/GLM-5/raw/main/README.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://platform.kimi.ai/docs/models.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://platform.kimi.ai/docs/platform-changelog.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://platform.kimi.com/blog/posts/k2-think> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://platform.minimax.io/docs/faq/models.md> |
| 2026-12-14T00:25:00Z | 200 | 0 | <https://platform.minimax.io/docs/release-notes/models.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M2/main/LICENSE> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://raw.githubusercontent.com/zai-org/GLM-4.5/main/resources/glm_4.6_tir_guide.md> |
| 2026-12-14T00:25:03Z | 200 | 0 | <https://web.archive.org/web/20260505102058id_/https://platform.kimi.ai/docs/models.md> |
| 2026-12-14T00:25:03Z | 200 | 0 | <https://web.archive.org/web/20260923034613id_/https://platform.kimi.ai/docs/models.md> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://www.alibabacloud.com/help/en/model-studio/model-depreciation> |
| 2026-12-14T00:24:58Z | 200 | 0 | <https://www.aliyun.com/notice/118728> |
| 2026-12-14T00:24:59Z | 200 | 0 | <https://www.kimi.com/en/blog/kimi-k2-thinking> |
| 2026-12-14T00:25:02Z | 200 | 0 | <https://www.minimax.io/news/minimax-m2> |
| 2026-12-14T00:25:04Z | 200 | 0 | <https://www.minimax.io/news/minimax-m25> |
