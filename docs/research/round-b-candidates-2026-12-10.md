# Round B — off-catalog model cards and evaluation documents

Checked on 2026-12-10 UTC. **575 candidates** across ten labs after excluding the catalog snapshot and the six Round A proposals. **546** have a card, card section, or model-specific technical report. **29** have official model documentation or a launch evaluation.

The sweep covers named model families, distinct checkpoints or tiers described by the vendor, and separately documented specialist models. A row can cover base and instruction variants when their family card documents them together. Quantized formats, routine snapshots, and serving aliases of the same model share their model’s row. A separate tier appears when the vendor describes distinct behavior or separately evaluates it. Product deployment cards without a new model are tracked in the research log.

**Date basis.** Release is the first documented availability, including previews. Card is the published or updated date on the card index. Announcement is the date of the model announcement. Documented availability is a proven availability month where the exact launch day is unresolved. Repository is the vendor’s public repository creation date. A repository date can precede release. A month without a day is the precision supported by the checked evidence.

**Priority.** High marks frontier models, broadly used variants, or important lineage steps. Low marks narrower releases or variants with less catalog value. The shortlist balances the ten labs and major lineage gaps.

## Top 15

| Rank | Lab | Model | Date | Date basis | Primary HTTPS document |
|---:|---|---|---|---|---|
| 1 | OpenAI | GPT-6 Sol | 2026-09-22 | release | [Card](https://deploymentsafety.openai.com/gpt-6-astra/gpt-6-astra.pdf) |
| 2 | OpenAI | GPT-5.6 Sol | 2026-06-26 | release | [Card](https://deploymentsafety.openai.com/gpt-5-6-preview) |
| 3 | Anthropic | Claude Sonnet 5 | 2026-06-30 | release | [Card](https://anthropic.com/claude-sonnet-5-system-card) |
| 4 | Anthropic | Claude Fable 5 | 2026-06-09 | release | [Card](https://anthropic.com/claude-fable-5-mythos-5-system-card) |
| 5 | Anthropic | Claude Sonnet 4.5 | 2025-09-29 | release | [Card](https://assets.claude.com/963373e433e489a87a10c823c52a0a013e9172dd.pdf) |
| 6 | Google | Gemini 3.1 Pro | 2026-02-19 | release | [Card](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-1-Pro-Model-Card.pdf) |
| 7 | Google | Gemini 3 Pro | 2025-11-18 | release | [Card](https://deepmind.google/models/model-cards/gemini-3-pro/) |
| 8 | Meta | Muse Wonder | 2026-10-12 | release | [Card](https://research.meta.ai/static/muse-wonder-model-card) |
| 9 | xAI | Grok 4.6 | 2026-08-12 | release | [Card](https://media.x.ai/v1/website/card-4p6-4cd2dc57.pdf) |
| 10 | DeepSeek | DeepSeek-V4-Pro | 2026-04-24 | release | [Card](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro) |
| 11 | DeepSeek | DeepSeek-V3.2 | 2025-12-01 | release | [Card](https://huggingface.co/deepseek-ai/DeepSeek-V3.2) |
| 12 | Qwen | Qwen3.8-2.4T-A95B | 2026-08-08 | repository | [Card](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B) |
| 13 | Moonshot | Kimi K3 | 2026-07-16 | release | [Card](https://huggingface.co/moonshotai/Kimi-K3) |
| 14 | MiniMax | MiniMax M3 | 2026-06-01 | release | [Card](https://huggingface.co/MiniMaxAI/MiniMax-M3) |
| 15 | Zhipu | GLM-5.2 | 2026-06-16 | release | [Card](https://huggingface.co/zai-org/GLM-5.2) |

## Candidate table

| Lab | Model | Date (UTC) | Date basis | Primary HTTPS document | Card type | Priority |
|---|---|---|---|---|---|---|
| OpenAI | GPT-6.1 Terra | 2026-10-26 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-6-1-terra) | System card addendum | High |
| OpenAI | GPT-6 Sol | 2026-09-22 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-6-astra/gpt-6-astra.pdf) | System card Appendix A, October 7 addendum | High |
| OpenAI | GPT-5.6 Sol | 2026-06-26 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5-6-preview) | Preview system card, July 9 general card | High |
| OpenAI | GPT-5.6 Terra | 2026-06-26 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5-6-preview) | Preview system card, July 9 general card | High |
| OpenAI | GPT-5.5 Instant | 2026-05-05 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5-5-instant) | System card | High |
| OpenAI | GPT-5.5 Pro | 2026-04-23 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5-5) | Shared system card | High |
| OpenAI | ChatGPT Images 2.0 | 2026-04-21 | release | [Card or evaluation](https://deploymentsafety.openai.com/chatgpt-images-2-0) | System card | High |
| OpenAI | GPT-5.4 mini | 2026-03-17 | release | [Card or evaluation](https://openai.com/index/introducing-gpt-5-4-mini-and-nano/) | Shared launch evaluation and safeguards | High |
| OpenAI | GPT-5.4 nano | 2026-03-17 | release | [Card or evaluation](https://openai.com/index/introducing-gpt-5-4-mini-and-nano/) | Shared launch evaluation and safeguards | High |
| OpenAI | GPT-5.4 Thinking | 2026-03-05 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5-4-thinking) | System card | High |
| OpenAI | GPT-5.4 Pro | 2026-03-05 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5-4-thinking) | Shared system card | High |
| OpenAI | GPT-5.3 Instant | 2026-02-26 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5-3-instant) | System card | High |
| OpenAI | GPT-5.3-Codex | 2026-02-05 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5-3-codex) | System card | High |
| OpenAI | GPT-5.2-Codex | 2025-12-18 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5-2-codex) | System card | High |
| OpenAI | GPT-5.2 Thinking | 2025-12-11 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5-2) | Shared system card addendum | High |
| OpenAI | GPT-5.2 Instant | 2025-12-11 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5-2) | Shared system card addendum | High |
| OpenAI | GPT-5.2 Pro | 2025-12-11 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5-2) | Shared system card addendum | High |
| OpenAI | GPT-5.1-Codex-Max | 2025-11-18 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5-1-codex-max) | System card | High |
| OpenAI | GPT-5.1 Thinking | 2025-11-12 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5-1) | Shared system card addendum | High |
| OpenAI | GPT-5.1 Instant | 2025-11-12 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5-1) | Shared system card addendum | High |
| OpenAI | Sora 2 | 2025-09-30 | release | [Card or evaluation](https://deploymentsafety.openai.com/sora-2) | System card | High |
| OpenAI | GPT-5-Codex | 2025-09-15 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5-codex) | System card | High |
| OpenAI | GPT-5 mini | 2025-08-07 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5) | Shared system card | High |
| OpenAI | GPT-5 nano | 2025-08-07 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5) | Shared system card | High |
| OpenAI | GPT-5 Pro | 2025-08-07 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5) | System card section | High |
| OpenAI | GPT-5 Instant | 2025-08-07 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5) | Shared card, GPT-5-main checkpoint | High |
| OpenAI | gpt-oss-20b | 2025-08-05 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-oss) | Shared model card | High |
| OpenAI | ChatGPT Agent model | 2025-07-17 | release | [Card or evaluation](https://deploymentsafety.openai.com/chatgpt-agent) | System card | High |
| OpenAI | OpenAI o3-pro | 2025-06-10 | release | [Card or evaluation](https://cdn.openai.com/pdf/2221c875-02dc-4789-800b-e7758f3722c1/o3-and-o4-mini-system-card.pdf) | Same underlying model, shared system card PDF | High |
| OpenAI | OpenAI o4-mini | 2025-04-16 | release | [Card or evaluation](https://cdn.openai.com/pdf/2221c875-02dc-4789-800b-e7758f3722c1/o3-and-o4-mini-system-card.pdf) | Shared system card PDF | High |
| OpenAI | GPT-4.1 | 2025-04-14 | release | [Card or evaluation](https://openai.com/index/gpt-4-1/) | Shared launch evaluation and safety disclosure | High |
| OpenAI | GPT-4.1 mini | 2025-04-14 | release | [Card or evaluation](https://openai.com/index/gpt-4-1/) | Shared launch evaluation and safety disclosure | High |
| OpenAI | GPT-4.1 nano | 2025-04-14 | release | [Card or evaluation](https://openai.com/index/gpt-4-1/) | Shared launch evaluation and safety disclosure | High |
| OpenAI | GPT-4o Native Image Generation | 2025-03-25 | release | [Card or evaluation](https://deploymentsafety.openai.com/4o-native-image-generation) | System card | High |
| OpenAI | GPT-4.5 | 2025-02-27 | release | [Card or evaluation](https://openai.com/index/gpt-4-5-system-card/) | System card | High |
| OpenAI | o3-deep-research | 2025-02-02 | release | [Card or evaluation](https://deploymentsafety.openai.com/deep-research) | System card | High |
| OpenAI | OpenAI o3-mini | 2025-01-31 | release | [Card or evaluation](https://cdn.openai.com/o3-mini-system-card-feb10.pdf) | System card PDF | High |
| OpenAI | Sora | 2024-12-09 | release | [Card or evaluation](https://openai.com/index/sora-system-card/) | System card | High |
| OpenAI | OpenAI o1 | 2024-12-05 | release | [Card or evaluation](https://cdn.openai.com/o1-system-card-20241205.pdf) | System card PDF | High |
| OpenAI | OpenAI o1-preview | 2024-09-12 | release | [Card or evaluation](https://cdn.openai.com/o1-system-card.pdf) | Shared system card PDF | High |
| OpenAI | OpenAI o1-mini | 2024-09-12 | release | [Card or evaluation](https://cdn.openai.com/o1-system-card.pdf) | Shared system card PDF | High |
| OpenAI | GPT-4o mini | 2024-07-18 | release | [Card or evaluation](https://openai.com/index/gpt-4o-mini-advancing-cost-efficient-intelligence/) | Launch evaluation and safety disclosure | High |
| OpenAI | OpenAI CSAM Image Classifier | 2026-11-16 | card | [Card or evaluation](https://deploymentsafety.openai.com/csam-image-classifier) | Model card | Low |
| OpenAI | GPT-6 Cyber | 2026-11-05 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-6-cyber) | System card, restricted distribution | Low |
| OpenAI | ChatGPT Images 2.6 | 2026-11-04 | release | [Card or evaluation](https://deploymentsafety.openai.com/chatgpt-images-2-6) | System card | Low |
| OpenAI | GPT-Rosalind-6 | 2026-10-30 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-rosalind-6) | System card addendum, restricted distribution | Low |
| OpenAI | GPT-Live 1.1 | 2026-10-15 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-live-1-1) | System card | Low |
| OpenAI | ChatGPT Images 2.5 | 2026-09-08 | release | [Card or evaluation](https://deploymentsafety.openai.com/chatgpt-images-2-5) | System card | Low |
| OpenAI | GPT-Live | 2026-07-08 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-live) | System card | Low |
| OpenAI | GPT-Rosalind-5.5 | 2026-06-03 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-rosalind-5-5) | System card, restricted distribution | Low |
| OpenAI | gpt-oss-safeguard-120b | 2025-10-29 | release | [Card or evaluation](https://openai.com/index/introducing-gpt-oss-safeguard/) | Model card release | Low |
| OpenAI | gpt-oss-safeguard-20b | 2025-10-29 | release | [Card or evaluation](https://openai.com/index/introducing-gpt-oss-safeguard/) | Model card release | Low |
| OpenAI | GPT-5 Instant Mini | 2025-08-07 | release | [Card or evaluation](https://deploymentsafety.openai.com/gpt-5) | Shared card, GPT-5-main-mini checkpoint | Low |
| OpenAI | computer-use-preview | 2025-01-23 | release | [Card or evaluation](https://openai.com/index/operator-system-card/) | Operator system card and model evaluation | Low |
| OpenAI | OpenAI o1 pro mode | 2024-12-05 | release | [Card or evaluation](https://cdn.openai.com/o1-system-card-20241205.pdf) | System card section | Low |
| OpenAI | GPT-4o Realtime Preview | 2024-10-01 | release | [Card or evaluation](https://openai.com/index/introducing-the-realtime-api/) | Launch evaluation and safety disclosure | Low |
| Anthropic | Claude Sonnet 5 | 2026-06-30 | release | [Card or evaluation](https://anthropic.com/claude-sonnet-5-system-card) | System card PDF | High |
| Anthropic | Claude Fable 5 | 2026-06-09 | release | [Card or evaluation](https://anthropic.com/claude-fable-5-mythos-5-system-card) | Shared system card PDF | High |
| Anthropic | Claude Opus 4.8 | 2026-05-28 | release | [Card or evaluation](https://anthropic.com/claude-opus-4-8-system-card) | System card PDF | High |
| Anthropic | Claude Opus 4.7 | 2026-04-16 | release | [Card or evaluation](https://anthropic.com/claude-opus-4-7-system-card) | System card PDF | High |
| Anthropic | Claude Opus 4.5 | 2025-11-24 | release | [Card or evaluation](https://assets.claude.com/bf10f64990cfda0ba858290be7b8cc6317685f47.pdf) | System card PDF | High |
| Anthropic | Claude Sonnet 4.5 | 2025-09-29 | release | [Card or evaluation](https://assets.claude.com/963373e433e489a87a10c823c52a0a013e9172dd.pdf) | System card PDF | High |
| Anthropic | Claude Opus 4.1 | 2025-08-05 | release | [Card or evaluation](https://assets.claude.com/9fa30625273bafdf5af82c93719d7ca606485a16.pdf) | System card addendum PDF | High |
| Anthropic | Claude Sonnet 4 | 2025-05-22 | release | [Card or evaluation](https://assets.claude.com/07b2a3f9902ee19fe39a36ca638e5ae987bc64dd.pdf) | Shared system card PDF | High |
| Anthropic | Claude Haiku 3.5 | 2024-11-04 | release | [Card or evaluation](https://assets.claude.com/c7822cdc35ad788ec87e14b3a9d45010f1f86c38.pdf) | Model card addendum PDF | High |
| Anthropic | Claude Sonnet 3.5 (October) | 2024-10-22 | release | [Card or evaluation](https://assets.claude.com/c7822cdc35ad788ec87e14b3a9d45010f1f86c38.pdf) | Model card addendum PDF | High |
| Anthropic | Claude Sonnet 3.5 (June) | 2024-06-21 | release | [Card or evaluation](https://assets.claude.com/fed9cc193a14b84131812372d8d5857f8f304c52.pdf) | Model card addendum PDF | High |
| Anthropic | Claude 3 Haiku | 2024-03-13 | release | [Card or evaluation](https://assets.claude.com/c6a80a657af445f40e31afac050f3bf76d3b1404.pdf) | Shared model card PDF | High |
| Anthropic | Claude 3 Opus | 2024-03-04 | release | [Card or evaluation](https://assets.claude.com/c6a80a657af445f40e31afac050f3bf76d3b1404.pdf) | Shared model card PDF | High |
| Anthropic | Claude 3 Sonnet | 2024-03-04 | release | [Card or evaluation](https://assets.claude.com/c6a80a657af445f40e31afac050f3bf76d3b1404.pdf) | Shared model card PDF | High |
| Anthropic | Claude Mythos 5.2 | 2026-11-09 | release | [Card or evaluation](https://www.anthropic.com/claude-fable-5-2-mythos-5-2-system-card) | Shared system card PDF, restricted configuration | Low |
| Anthropic | Claude Mythos 5.1 | 2026-09-01 | release | [Card or evaluation](https://www.anthropic.com/claude-fable-5-1-mythos-5-1-system-card) | Shared system card PDF, restricted configuration | Low |
| Anthropic | Claude Mythos 5 | 2026-06-09 | release | [Card or evaluation](https://anthropic.com/claude-fable-5-mythos-5-system-card) | Shared system card PDF, restricted configuration | Low |
| Anthropic | Claude Mythos Preview | 2026-04-07 | release | [Card or evaluation](https://www.anthropic.com/claude-mythos-preview-system-card) | System card PDF, restricted configuration | Low |
| Google | Nano Banana 3 | 2026-12-08 | release | [Card or evaluation](https://deepmind.google/models/model-cards/nano-banana-3/) | Web model card | High |
| Google | Gemini 4 Live | 2026-12-02 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-4-audio/) | Shared web model card | High |
| Google | Gemini 3.7 Flash | 2026-08-13 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-7-flash/) | Web model card | High |
| Google | Gemini 3.6 Flash | 2026-07-21 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-6-flash/) | Web model card | High |
| Google | Gemini 3.5 Flash-Lite | 2026-07-21 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-5-flash-lite/) | Web model card | High |
| Google | Gemini 3.5 Flash | 2026-05-19 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-5-flash/) | Web model card | High |
| Google | Gemma 4 | 2026-04-02 | release | [Card or evaluation](https://ai.google.dev/gemma/docs/core/model_card_4?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content) | Web family model card | High |
| Google | Gemini 3.1 Flash-Lite | 2026-03-03 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-1-flash-lite/) | Web model card | High |
| Google | Gemini 3.1 Flash Image (Nano Banana 2) | 2026-02-26 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-1-flash-image/) | Web model card | High |
| Google | Gemini 3.1 Pro | 2026-02-19 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-1-Pro-Model-Card.pdf) | Model card PDF | High |
| Google | Gemini 3.1 Deep Think | 2026-02-12 | release | [Card or evaluation](https://deepmind.google/models/gemini/deep-think/) | Official model evaluation page | High |
| Google | Gemini 3 Flash | 2025-12-17 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-flash/) | Model card PDF | High |
| Google | Gemini 3 Deep Think | 2025-12-04 | release | [Card or evaluation](https://blog.google/products-and-platforms/products/gemini/gemini-3-deep-think/) | Dedicated launch evaluation and safety disclosure | High |
| Google | Gemini 3 Pro Image (Nano Banana Pro) | 2025-11-20 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-pro-image/) | Model card PDF | High |
| Google | Gemini 3 Pro | 2025-11-18 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-pro/) | Model card PDF | High |
| Google | Gemini 2.5 Flash Image (Nano Banana) | 2025-08-26 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-5-Flash-Model-Card.pdf) | Shared model card PDF | High |
| Google | Gemini 2.5 Deep Think | 2025-08-01 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-5-Deep-Think-Model-Card.pdf) | Model card PDF | High |
| Google | Gemini 2.5 Flash-Lite | 2025-06-17 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-5-Flash-Lite-Model-Card.pdf) | Model card PDF | High |
| Google | Veo 3 | 2025-05-20 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/Model-Cards/Veo-3-Model-Card.pdf) | Model card PDF | High |
| Google | Imagen 4 | 2025-05-20 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/Model-Cards/Imagen-4-Model-Card.pdf) | Model card PDF | High |
| Google | Gemma 3n | 2025-05-20 | release | [Card or evaluation](https://ai.google.dev/gemma/docs/gemma-3n/model_card) | Web family model card | High |
| Google | Gemini 2.5 Flash | 2025-04-17 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-5-Flash-Model-Card.pdf) | Shared model card PDF | High |
| Google | Gemma 3 | 2025-03-12 | release | [Card or evaluation](https://ai.google.dev/gemma/docs/core/model_card_3) | Web family model card | High |
| Google | Gemini 2.0 Flash-Lite | 2025-02-05 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-0-Flash-Lite-Model-Card.pdf) | Model card PDF | High |
| Google | Gemini 2.0 Flash | 2024-12-11 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-0-Flash-Model-Card.pdf) | Model card PDF | High |
| Google | Gemma 2 | 2024-06-27 | release | [Card or evaluation](https://ai.google.dev/gemma/docs/model_card_2) | Web family model card | High |
| Google | Gemini 1.5 Flash | 2024-05-14 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/gemini/gemini_v1_5_report.pdf#page=105) | Technical report model card appendix | High |
| Google | Gemma | 2024-02-21 | release | [Card or evaluation](https://ai.google.dev/gemma/docs/model_card) | Web family model card | High |
| Google | Gemini 1.5 Pro | 2024-02-15 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/gemini/gemini_v1_5_report.pdf#page=105) | Technical report model card appendix | High |
| Google | Gemini 1.0 Ultra | 2024-02-08 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/gemini/gemini_1_report.pdf#page=71) | Technical report model card appendix | High |
| Google | Gemini Transcribe 1 | 2026-12-10 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-transcribe-1/) | Shared web model card | Low |
| Google | Gemini Transcribe Live 1 | 2026-12-10 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-transcribe-1/) | Shared web model card | Low |
| Google | Gemini 4 Live Translate | 2026-12-02 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-4-audio/) | Shared web model card | Low |
| Google | Genie 4 | 2026-11-18 | card | [Card or evaluation](https://deepmind.google/models/model-cards/genie-4/) | Web model card | Low |
| Google | Gemini Omni 1.2 Flash | 2026-11-05 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-omni-1-2-flash/) | Web model card | Low |
| Google | Nano Banana 2.1 | 2026-10-06 | release | [Card or evaluation](https://deepmind.google/models/model-cards/nano-banana-2-1/) | Web model card | Low |
| Google | EmbeddingGemma 2 | 2026-10-06 | card | [Card or evaluation](https://ai.google.dev/gemma/docs/embeddinggemma/model_card_2?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content) | Web model card | Low |
| Google | Gemini 3.8 Live | 2026-09-24 | card | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-8-audio/) | Shared web model card | Low |
| Google | Gemini 3.8 Live Extended Thinking | 2026-09-24 | card | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-8-audio/) | Shared web model card | Low |
| Google | Gemini 3.8 Flash TTS | 2026-09-24 | card | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-8-audio/) | Shared web model card | Low |
| Google | Gemini 3.8 Flash-Lite TTS | 2026-09-24 | card | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-8-audio/) | Shared web model card | Low |
| Google | Gemini Omni Flash | 2026-08-27 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-omni-flash/) | Web model card | Low |
| Google | Gemini 3.5 Live Translate | 2026-08-26 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-5-audio/) | Shared web model card | Low |
| Google | Gemini 3.5 Transcribe | 2026-08-26 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-5-audio/) | Shared web model card | Low |
| Google | Gemini 3.5 Transcribe Live | 2026-08-26 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-5-audio/) | Shared web model card | Low |
| Google | Gemini Robotics-ER 2 | 2026-07-30 | card | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-robotics-er-2/) | Web model card | Low |
| Google | Gemini Robotics On-Device 2 | 2026-07-30 | card | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-robotics-on-device-2/) | Web model card | Low |
| Google | Lyria 3.5 | 2026-07-29 | card | [Card or evaluation](https://deepmind.google/models/model-cards/lyria-3-5/) | Web model card | Low |
| Google | Gemini 3.1 Flash-Lite Image | 2026-06-30 | release | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-1-flash-lite-image/) | Web model card | Low |
| Google | DiffusionGemma | 2026-06-10 | release | [Card or evaluation](https://ai.google.dev/gemma/docs/diffusiongemma/model_card?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content) | Web model card | Low |
| Google | Gemini Robotics-ER 1.6 | 2026-04-20 | card | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-robotics-er-1-6/) | Web model card | Low |
| Google | Gemini 3.1 Flash Live | 2026-04-15 | card | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-1-flash-audio/) | Shared web model card | Low |
| Google | Gemini 3.1 Flash TTS | 2026-04-15 | card | [Card or evaluation](https://deepmind.google/models/model-cards/gemini-3-1-flash-audio/) | Shared web model card | Low |
| Google | Veo 3.1 Lite | 2026-04-08 | release | [Card or evaluation](https://deepmind.google/models/model-cards/veo-3-1-lite/) | Web model card | Low |
| Google | Lyria 3 | 2026-02-18 | release | [Card or evaluation](https://deepmind.google/models/model-cards/lyria-3/) | Web model card | Low |
| Google | FunctionGemma | 2025-12-18 | release | [Card or evaluation](https://ai.google.dev/gemma/docs/functiongemma/model_card) | Web model card | Low |
| Google | Gemini 2.5 Computer Use | 2025-10-07 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-5-Computer-Use-Model-Card.pdf) | Model card PDF | Low |
| Google | Gemini Robotics 1.5 | 2025-09-25 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/gemini-robotics/Gemini-Robotics-1-5-Tech-Report.pdf#page=30) | Technical report model card appendix | Low |
| Google | Gemini Robotics-ER 1.5 | 2025-09-25 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/gemini-robotics/Gemini-Robotics-1-5-Tech-Report.pdf#page=30) | Technical report model card appendix | Low |
| Google | EmbeddingGemma | 2025-09-04 | release | [Card or evaluation](https://ai.google.dev/gemma/docs/embeddinggemma/model_card) | Web model card | Low |
| Google | Gemini Robotics On-Device | 2025-06-24 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-Robotics-On-Device-Model-Card.pdf) | Model card PDF | Low |
| Google | ShieldGemma 2 | 2025-03-12 | release | [Card or evaluation](https://ai.google.dev/gemma/docs/shieldgemma/model_card_2) | Web model card | Low |
| Google | PaliGemma 2 | 2024-12-05 | release | [Card or evaluation](https://ai.google.dev/gemma/docs/paligemma/model-card-2) | Web family model card | Low |
| Google | Gemini 1.5 Flash-8B | 2024-08-27 | release | [Card or evaluation](https://storage.googleapis.com/deepmind-media/gemini/gemini_v1_5_report.pdf#page=105) | Technical report section 8 and model card appendix | Low |
| Google | ShieldGemma | 2024-07-31 | release | [Card or evaluation](https://ai.google.dev/gemma/docs/shieldgemma/model_card) | Web family model card | Low |
| Google | PaliGemma | 2024-05-14 | release | [Card or evaluation](https://ai.google.dev/gemma/docs/paligemma/model-card) | Web family model card | Low |
| Google | CodeGemma | 2024-04-09 | release | [Card or evaluation](https://ai.google.dev/gemma/docs/codegemma/model_card) | Web family model card | Low |
| Google | RecurrentGemma | 2024-04-09 | release | [Card or evaluation](https://ai.google.dev/gemma/docs/recurrentgemma/model_card) | Web family model card | Low |
| Meta | Muse Ember 1.0 | 2026-11-09 | release | [Card or evaluation](https://research.meta.ai/static/muse-ember-evaluation-report) | Evaluation report PDF, announcement-card precedent | High |
| Meta | Muse Wonder | 2026-10-12 | release | [Card or evaluation](https://research.meta.ai/static/muse-wonder-model-card) | Model card PDF | High |
| Meta | Muse Wonder Full | 2026-10-12 | release | [Card or evaluation](https://research.meta.ai/static/muse-wonder-model-card) | Shared model card PDF, Full configuration | High |
| Meta | Muse Spark 1.3 | 2026-09-02 | release | [Card or evaluation](https://research.meta.ai/static/muse-spark-1-3-evaluation-report) | Evaluation report PDF | High |
| Meta | Muse Spark 1.2 | 2026-08-20 | release | [Card or evaluation](https://research.meta.ai/static/muse-spark-1-2-multimodal-evaluation-methodology) | Multimodal evaluation methodology PDF | High |
| Meta | Muse Glimmer 30B | 2026-08-10 | release | [Card or evaluation](https://ai.meta.com/research/publications/muse-glimmer-30b-an-on-device-agentic-model/) | Technical report | High |
| Meta | Muse Spark 1.1 | 2026-07-09 | release | [Card or evaluation](https://research.meta.ai/static/muse-spark-1-1-evaluation-report) | Evaluation report PDF | High |
| Meta | Muse Spark | 2026-04-08 | release | [Card or evaluation](https://ai.meta.com/static-resource/muse-spark-safety-and-preparedness-report/) | Safety and preparedness report | High |
| Meta | Llama 3.3 70B Instruct | 2024-12-06 | release | [Card or evaluation](https://github.com/meta-llama/llama-models/blob/main/models/llama3_3/MODEL_CARD.md) | Web model card | High |
| Meta | Llama 3.2 1B Base and Instruct | 2024-09-25 | release | [Card or evaluation](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/MODEL_CARD.md) | Shared web model card | High |
| Meta | Llama 3.2 3B Base and Instruct | 2024-09-25 | release | [Card or evaluation](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/MODEL_CARD.md) | Shared web model card | High |
| Meta | Llama 3.2 11B Vision Base and Instruct | 2024-09-25 | release | [Card or evaluation](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/MODEL_CARD.md) | Shared web model card | High |
| Meta | Llama 3.2 90B Vision Base and Instruct | 2024-09-25 | release | [Card or evaluation](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/MODEL_CARD.md) | Shared web model card | High |
| Meta | Llama 3.1 8B Base and Instruct | 2024-07-23 | release | [Card or evaluation](https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/MODEL_CARD.md) | Shared web model card | High |
| Meta | Llama 3.1 70B Base and Instruct | 2024-07-23 | release | [Card or evaluation](https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/MODEL_CARD.md) | Shared web model card | High |
| Meta | Llama 3 8B Base and Instruct | 2024-04-18 | release | [Card or evaluation](https://github.com/meta-llama/llama-models/blob/main/models/llama3/MODEL_CARD.md) | Shared web model card | High |
| Meta | Llama 3 70B Base and Instruct | 2024-04-18 | release | [Card or evaluation](https://github.com/meta-llama/llama-models/blob/main/models/llama3/MODEL_CARD.md) | Shared web model card | High |
| Meta | Muse-Glimmer-30B-assistant | 2026-08-09 | repository | [Card or evaluation](https://huggingface.co/meta-models/Muse-Glimmer-30B-assistant) | Vendor repository model card | Low |
| Meta | Llama Guard 4 12B | 2025-04-29 | card | [Card or evaluation](https://github.com/meta-llama/PurpleLlama/blob/main/Llama-Guard4/12B/MODEL_CARD.md) | Web model card | Low |
| Meta | Llama 4 Scout Base | 2025-04-05 | release | [Card or evaluation](https://github.com/meta-llama/llama-models/blob/main/models/llama4/MODEL_CARD.md) | Shared web model card | Low |
| Meta | Llama 4 Maverick Base | 2025-04-05 | release | [Card or evaluation](https://github.com/meta-llama/llama-models/blob/main/models/llama4/MODEL_CARD.md) | Shared web model card | Low |
| Meta | Llama Prompt Guard 2 86M | 2025-04 | card | [Card or evaluation](https://github.com/meta-llama/PurpleLlama/blob/main/Llama-Prompt-Guard-2/86M/MODEL_CARD.md) | Web model card | Low |
| Meta | Llama Prompt Guard 2 22M | 2025-04 | card | [Card or evaluation](https://github.com/meta-llama/PurpleLlama/blob/main/Llama-Prompt-Guard-2/22M/MODEL_CARD.md) | Web model card | Low |
| Meta | Llama Guard 3 1B | 2024-09-25 | release | [Card or evaluation](https://github.com/meta-llama/PurpleLlama/blob/main/Llama-Guard3/1B/MODEL_CARD.md) | Web model card | Low |
| Meta | Llama Guard 3 11B Vision | 2024-09-25 | release | [Card or evaluation](https://github.com/meta-llama/PurpleLlama/blob/main/Llama-Guard3/11B-vision/MODEL_CARD.md) | Web model card | Low |
| Meta | Llama 3.1 405B Base | 2024-07-23 | release | [Card or evaluation](https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/MODEL_CARD.md) | Shared web model card | Low |
| Meta | Llama Guard 3 8B | 2024-07-23 | release | [Card or evaluation](https://github.com/meta-llama/PurpleLlama/blob/main/Llama-Guard3/8B/MODEL_CARD.md) | Web model card | Low |
| Meta | Llama Guard 2 8B | 2024-04-18 | release | [Card or evaluation](https://github.com/meta-llama/PurpleLlama/blob/main/Llama-Guard2/MODEL_CARD.md) | Web model card | Low |
| xAI | Grok 4.6 | 2026-08-12 | release | [Card or evaluation](https://media.x.ai/v1/website/card-4p6-4cd2dc57.pdf) | Model card PDF | High |
| xAI | Grok 4.5 | 2026-07-16 | release | [Card or evaluation](https://media.x.ai/v1/website/4p5-5184fdf9.pdf) | Model card PDF | High |
| xAI | Grok Build 0.1 | 2026-05-19 | release | [Card or evaluation](https://docs.x.ai/developers/release-notes) | API release documentation | High |
| xAI | Grok 4.3 | 2026-05 | documented availability | [Card or evaluation](https://docs.grok.com/developers/models/grok-4.3-latest) | API model documentation | High |
| xAI | Grok 4.20 | 2026-03-10 | release | [Card or evaluation](https://data.x.ai/2026-04-07-grok-4-20-model-card.pdf) | System card PDF, published April 7 | High |
| xAI | Grok 4.1 Fast | 2025-11-19 | release | [Card or evaluation](https://spacexsi.com/news/grok-4-1-fast) | Dedicated launch evaluation and safeguards | High |
| xAI | Grok 4.1 | 2025-11-17 | release | [Card or evaluation](https://data.x.ai/2025-11-17-grok-4-1-model-card.pdf) | Model card PDF | High |
| xAI | Grok 4 Fast | 2025-09-19 | release | [Card or evaluation](https://data.x.ai/2025-09-19-grok-4-fast-model-card.pdf) | Model card PDF | High |
| xAI | Grok Code Fast 1 | 2025-08-28 | release | [Card or evaluation](https://data.x.ai/2025-08-26-grok-code-fast-1-model-card.pdf) | Model card PDF | High |
| xAI | Grok 4 Heavy | 2025-07-09 | release | [Card or evaluation](https://spacexsi.com/news/grok-4) | Shared launch evaluation | High |
| xAI | Grok 3 mini | 2025-02-19 | release | [Card or evaluation](https://spacexsi.com/news/grok-3) | Shared launch evaluation | High |
| xAI | Grok 2 | 2024-08-13 | release | [Card or evaluation](https://spacexsi.com/news/grok-2) | Shared launch evaluation | High |
| xAI | Grok-1 | 2024-03-17 | release | [Card or evaluation](https://github.com/xai-org/grok-1) | Open-weight release README with model details | High |
| xAI | Grok Voice Think Fast 2 | 2026-07-29 | release | [Card or evaluation](https://spacexsi.com/news/grok-voice-think-fast-2) | Dedicated launch evaluation | Low |
| xAI | Grok Voice Think Fast 1 | 2026-04-23 | release | [Card or evaluation](https://spacexsi.com/news/grok-voice-think-fast-1) | Dedicated launch evaluation | Low |
| xAI | Grok 2 mini | 2024-08-13 | release | [Card or evaluation](https://spacexsi.com/news/grok-2) | Shared launch evaluation | Low |
| xAI | Grok-1.5V | 2024-04-12 | announcement | [Card or evaluation](https://spacexsi.com/news/grok-1.5v) | Multimodal launch evaluation | Low |
| xAI | Grok-1.5 | 2024-03-28 | announcement | [Card or evaluation](https://spacexsi.com/news/grok-1.5) | Launch evaluation | Low |
| DeepSeek | DeepSeek-V4.1-Flash | 2026-09-10 | release | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash) | Vendor repository model card | High |
| DeepSeek | DeepSeek-V4-Flash-0731 | 2026-07-31 | release | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731) | Vendor repository model card | High |
| DeepSeek | DeepSeek-V4-Pro | 2026-04-24 | release | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro) | Vendor repository model card | High |
| DeepSeek | DeepSeek-V4-Flash | 2026-04-24 | release | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash) | Vendor repository model card | High |
| DeepSeek | DeepSeek-OCR-2 | 2026-01-27 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-OCR-2) | Vendor repository model card | High |
| DeepSeek | DeepSeek-V3.2 | 2025-12-01 | release | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V3.2) | Vendor repository model card | High |
| DeepSeek | DeepSeek-V3.2-Speciale | 2025-12-01 | release | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V3.2-Speciale) | Vendor repository model card | High |
| DeepSeek | DeepSeek-OCR | 2025-10-17 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-OCR) | Vendor repository model card | High |
| DeepSeek | DeepSeek-V3.2-Exp | 2025-09-29 | release | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V3.2-Exp) | Vendor repository model card | High |
| DeepSeek | DeepSeek-V3.1-Terminus | 2025-09-22 | release | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V3.1-Terminus) | Vendor repository model card | High |
| DeepSeek | DeepSeek-V3.1 | 2025-08-21 | release | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V3.1) | Vendor repository model card | High |
| DeepSeek | DeepSeek-R1-0528 | 2025-05-28 | release | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-R1-0528) | Vendor repository model card | High |
| DeepSeek | DeepSeek-V3-0324 | 2025-03-24 | release | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V3-0324) | Vendor repository model card | High |
| DeepSeek | DeepSeek-V2.5-1210 | 2024-12-10 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V2.5-1210) | Vendor repository model card | High |
| DeepSeek | DeepSeek-V2.5 | 2024-09-05 | release | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V2.5) | Vendor repository model card | High |
| DeepSeek | DeepSeek-Coder-V2-Instruct | 2024-06-14 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-Coder-V2-Instruct) | Vendor repository model card | High |
| DeepSeek | DeepSeek-V2-Chat | 2024-04-28 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V2-Chat) | Vendor repository model card | High |
| DeepSeek | DeepSeek-V2 | 2024-04-22 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V2) | Vendor repository model card | High |
| DeepSeek | DeepSeek-V4-Flash-Vision-Exp | 2026-08-21 | release | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-Vision-Exp) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-V4-Pro-DSpark | 2026-06-27 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-DSpark) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-V4-Flash-DSpark | 2026-06-27 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-DSpark) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-V4-Pro-Base | 2026-04-24 | release | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro) | Shared vendor repository model card | Low |
| DeepSeek | DeepSeek-V4-Flash-Base | 2026-04-24 | release | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash) | Shared vendor repository model card | Low |
| DeepSeek | DeepSeek-Math-V2 | 2025-11-27 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-Math-V2) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-V3.1-Base | 2025-08-19 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V3.1-Base) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-R1-0528-Qwen3-8B | 2025-05-29 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-R1-0528-Qwen3-8B) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-Prover-V2-7B | 2025-04-30 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-Prover-V2-7B) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-Prover-V2-671B | 2025-04-30 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-Prover-V2-671B) | Vendor repository model card | Low |
| DeepSeek | Janus-Pro-1B | 2025-01-26 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/Janus-Pro-1B) | Vendor repository model card | Low |
| DeepSeek | Janus-Pro-7B | 2025-01-26 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/Janus-Pro-7B) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-R1-Distill-Qwen-32B | 2025-01-20 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-32B) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-R1-Distill-Qwen-14B | 2025-01-20 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-14B) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-R1-Distill-Qwen-7B | 2025-01-20 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-7B) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-R1-Distill-Llama-70B | 2025-01-20 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Llama-70B) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-R1-Distill-Llama-8B | 2025-01-20 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Llama-8B) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-R1-Distill-Qwen-1.5B | 2025-01-20 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-R1-Zero | 2025-01-20 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-R1-Zero) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-V3-Base | 2024-12-25 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V3-Base) | Vendor repository model card | Low |
| DeepSeek | deepseek-vl2 | 2024-12-13 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/deepseek-vl2) | Vendor repository model card | Low |
| DeepSeek | deepseek-vl2-small | 2024-12-13 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/deepseek-vl2-small) | Vendor repository model card | Low |
| DeepSeek | deepseek-vl2-tiny | 2024-12-13 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/deepseek-vl2-tiny) | Vendor repository model card | Low |
| DeepSeek | JanusFlow-1.3B | 2024-11-12 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/JanusFlow-1.3B) | Vendor repository model card | Low |
| DeepSeek | Janus-1.3B | 2024-10-18 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/Janus-1.3B) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-Coder-V2-Instruct-0724 | 2024-09-05 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-Coder-V2-Instruct-0724) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-Prover-V1 | 2024-08-16 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-Prover-V1) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-Prover-V1.5-RL | 2024-08-15 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-Prover-V1.5-RL) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-Prover-V1.5-SFT | 2024-08-15 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-Prover-V1.5-SFT) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-Prover-V1.5-Base | 2024-08-15 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-Prover-V1.5-Base) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-V2-Chat-0628 | 2024-07-18 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V2-Chat-0628) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-Coder-V2-Lite-Instruct | 2024-06-14 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-Coder-V2-Lite-Instruct) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-Coder-V2-Lite-Base | 2024-06-14 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-Coder-V2-Lite-Base) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-Coder-V2-Base | 2024-06-14 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-Coder-V2-Base) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-V2-Lite-Chat | 2024-05-15 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V2-Lite-Chat) | Vendor repository model card | Low |
| DeepSeek | DeepSeek-V2-Lite | 2024-05-15 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/DeepSeek-V2-Lite) | Vendor repository model card | Low |
| DeepSeek | deepseek-vl-7b-base | 2024-03-07 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/deepseek-vl-7b-base) | Vendor repository model card | Low |
| DeepSeek | deepseek-vl-1.3b-base | 2024-03-07 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/deepseek-vl-1.3b-base) | Vendor repository model card | Low |
| DeepSeek | deepseek-vl-1.3b-chat | 2024-03-07 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/deepseek-vl-1.3b-chat) | Vendor repository model card | Low |
| DeepSeek | deepseek-vl-7b-chat | 2024-03-07 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/deepseek-vl-7b-chat) | Vendor repository model card | Low |
| DeepSeek | deepseek-math-7b-rl | 2024-02-05 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/deepseek-math-7b-rl) | Vendor repository model card | Low |
| DeepSeek | deepseek-math-7b-instruct | 2024-02-05 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/deepseek-math-7b-instruct) | Vendor repository model card | Low |
| DeepSeek | deepseek-math-7b-base | 2024-02-05 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/deepseek-math-7b-base) | Vendor repository model card | Low |
| DeepSeek | deepseek-coder-7b-instruct-v1.5 | 2024-01-25 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/deepseek-coder-7b-instruct-v1.5) | Vendor repository model card | Low |
| DeepSeek | deepseek-coder-7b-base-v1.5 | 2024-01-25 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/deepseek-coder-7b-base-v1.5) | Vendor repository model card | Low |
| DeepSeek | deepseek-moe-16b-chat | 2024-01-09 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/deepseek-moe-16b-chat) | Vendor repository model card | Low |
| DeepSeek | deepseek-moe-16b-base | 2024-01-08 | repository | [Card or evaluation](https://huggingface.co/deepseek-ai/deepseek-moe-16b-base) | Vendor repository model card | Low |
| Qwen | Qwen3.8-Flash-Next | 2026-08-24 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.8-Flash-Next) | Vendor repository model card | High |
| Qwen | Qwen3.8-2.4T-A95B | 2026-08-08 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B) | Vendor repository model card | High |
| Qwen | Qwen3.8-27B | 2026-08-05 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.8-27B) | Vendor repository model card | High |
| Qwen | Qwen3.8-Max | 2026-08 | release | [Card or evaluation](https://www.qwencloud.com/models/qwen3.8-max) | Web model overview and evaluations | High |
| Qwen | Qwen3.8-Flash | 2026-08 | release | [Card or evaluation](https://www.qwencloud.com/models/qwen3.8-flash) | Web model overview and evaluations | High |
| Qwen | Qwen3.6-27B | 2026-04-21 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.6-27B) | Vendor repository model card | High |
| Qwen | Qwen3.6-35B-A3B | 2026-04-15 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.6-35B-A3B) | Vendor repository model card | High |
| Qwen | Qwen3.6-Plus | 2026-04 | release | [Card or evaluation](https://www.qwencloud.com/models/qwen3.6-plus) | Web model overview and evaluations | High |
| Qwen | Qwen3.5-122B-A10B | 2026-02-24 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.5-122B-A10B) | Vendor repository model card | High |
| Qwen | Qwen3.5-27B | 2026-02-24 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.5-27B) | Vendor repository model card | High |
| Qwen | Qwen3.5-35B-A3B | 2026-02-24 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.5-35B-A3B) | Vendor repository model card | High |
| Qwen | Qwen3.5-397B-A17B | 2026-02-16 | release | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.5-397B-A17B) | Vendor repository model card | High |
| Qwen | Qwen3.5-Plus | 2026-02 | release | [Card or evaluation](https://www.qwencloud.com/models/qwen3.5-plus) | Web model overview and evaluations | High |
| Qwen | Qwen3-Coder-Next | 2026-01-30 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-Coder-Next) | Vendor repository model card | High |
| Qwen | Qwen3-ASR-1.7B | 2026-01-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-ASR-1.7B) | Vendor repository model card | High |
| Qwen | Qwen3-VL-235B-A22B-Thinking | 2025-09-22 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-VL-235B-A22B-Thinking) | Vendor repository model card | High |
| Qwen | Qwen3-VL-235B-A22B-Instruct | 2025-09-22 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-VL-235B-A22B-Instruct) | Vendor repository model card | High |
| Qwen | Qwen3-Omni-30B-A3B-Instruct | 2025-09-20 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-Omni-30B-A3B-Instruct) | Vendor repository model card | High |
| Qwen | Qwen3-Next-80B-A3B-Thinking | 2025-09-09 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-Next-80B-A3B-Thinking) | Vendor repository model card | High |
| Qwen | Qwen3-Next-80B-A3B-Instruct | 2025-09-09 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-Next-80B-A3B-Instruct) | Vendor repository model card | High |
| Qwen | Qwen3-Max | 2025-09 | release | [Card or evaluation](https://www.alibabacloud.com/blog/602539) | Dedicated model release evaluation | High |
| Qwen | Qwen-Image-Edit | 2025-08-17 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen-Image-Edit) | Vendor repository model card | High |
| Qwen | Qwen-Image | 2025-08-02 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen-Image) | Vendor repository model card | High |
| Qwen | Qwen3-235B-A22B-Thinking-2507 | 2025-07-25 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-235B-A22B-Thinking-2507) | Vendor repository model card | High |
| Qwen | Qwen3-Coder-480B-A35B-Instruct | 2025-07-22 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-Coder-480B-A35B-Instruct) | Vendor repository model card | High |
| Qwen | Qwen3-235B-A22B-Instruct-2507 | 2025-07-21 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-235B-A22B-Instruct-2507) | Vendor repository model card | High |
| Qwen | Qwen3-Embedding-8B | 2025-06-03 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-Embedding-8B) | Vendor repository model card | High |
| Qwen | Qwen3-32B | 2025-04-29 | release | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-32B) | Vendor repository model card | High |
| Qwen | Qwen3-30B-A3B | 2025-04-29 | release | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-30B-A3B) | Vendor repository model card | High |
| Qwen | Qwen3-14B | 2025-04-29 | release | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-14B) | Vendor repository model card | High |
| Qwen | Qwen3-8B | 2025-04-29 | release | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-8B) | Vendor repository model card | High |
| Qwen | Qwen2.5-Omni-7B | 2025-03-22 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Omni-7B) | Vendor repository model card | High |
| Qwen | QwQ-32B | 2025-03-06 | release | [Card or evaluation](https://huggingface.co/Qwen/QwQ-32B) | Vendor repository model card | High |
| Qwen | Qwen2.5-Max | 2025-01-29 | release | [Card or evaluation](https://qwenlm.github.io/blog/qwen2.5-max/) | Dedicated model release evaluation | High |
| Qwen | Qwen2.5-VL-72B-Instruct | 2025-01-27 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-VL-72B-Instruct) | Vendor repository model card | High |
| Qwen | QVQ-72B-Preview | 2024-12-24 | release | [Card or evaluation](https://huggingface.co/Qwen/QVQ-72B-Preview) | Vendor repository model card | High |
| Qwen | Qwen2.5-Coder-32B-Instruct | 2024-11-06 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct) | Vendor repository model card | High |
| Qwen | Qwen2.5-32B-Instruct | 2024-09-17 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-32B-Instruct) | Vendor repository model card | High |
| Qwen | Qwen2.5-72B-Instruct | 2024-09-16 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-72B-Instruct) | Vendor repository model card | High |
| Qwen | Qwen2.5-7B-Instruct | 2024-09-16 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-7B-Instruct) | Vendor repository model card | High |
| Qwen | Qwen2-72B-Instruct | 2024-05-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-72B-Instruct) | Vendor repository model card | High |
| Qwen | Qwen-Image-2.1-Turbo | 2026-10-09 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen-Image-2.1-Turbo) | Vendor repository model card | Low |
| Qwen | Qwen-Image-2.1-PE-I2I | 2026-09-20 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen-Image-2.1-PE-I2I) | Vendor repository model card | Low |
| Qwen | Qwen-Image-2.1-PE-T2I | 2026-09-20 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen-Image-2.1-PE-T2I) | Vendor repository model card | Low |
| Qwen | Qwen-Image-2.1 | 2026-09-14 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen-Image-2.1) | Vendor repository model card | Low |
| Qwen | Qwen-Drive-1.0-4B | 2026-08-27 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen-Drive-1.0-4B) | Vendor repository model card | Low |
| Qwen | Qwen-AgentWorld-35B-A3B | 2026-06-22 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen-AgentWorld-35B-A3B) | Vendor repository model card | Low |
| Qwen | Qwen3.5-0.8B-Base | 2026-02-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.5-0.8B-Base) | Vendor repository model card | Low |
| Qwen | Qwen3.5-2B-Base | 2026-02-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.5-2B-Base) | Vendor repository model card | Low |
| Qwen | Qwen3.5-0.8B | 2026-02-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.5-0.8B) | Vendor repository model card | Low |
| Qwen | Qwen3.5-2B | 2026-02-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.5-2B) | Vendor repository model card | Low |
| Qwen | Qwen3.5-4B | 2026-02-27 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.5-4B) | Vendor repository model card | Low |
| Qwen | Qwen3.5-4B-Base | 2026-02-27 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.5-4B-Base) | Vendor repository model card | Low |
| Qwen | Qwen3.5-9B | 2026-02-27 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.5-9B) | Vendor repository model card | Low |
| Qwen | Qwen3.5-9B-Base | 2026-02-26 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.5-9B-Base) | Vendor repository model card | Low |
| Qwen | Qwen3.5-35B-A3B-Base | 2026-02-24 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3.5-35B-A3B-Base) | Vendor repository model card | Low |
| Qwen | WebWorld-32B | 2026-02-13 | repository | [Card or evaluation](https://huggingface.co/Qwen/WebWorld-32B) | Vendor repository model card | Low |
| Qwen | WebWorld-14B | 2026-02-13 | repository | [Card or evaluation](https://huggingface.co/Qwen/WebWorld-14B) | Vendor repository model card | Low |
| Qwen | WebWorld-8B | 2026-02-13 | repository | [Card or evaluation](https://huggingface.co/Qwen/WebWorld-8B) | Vendor repository model card | Low |
| Qwen | Qwen3-Coder-Next-Base | 2026-02-01 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-Coder-Next-Base) | Vendor repository model card | Low |
| Qwen | Qwen3-ForcedAligner-0.6B | 2026-01-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-ForcedAligner-0.6B) | Vendor repository model card | Low |
| Qwen | Qwen3-ASR-0.6B | 2026-01-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-ASR-0.6B) | Vendor repository model card | Low |
| Qwen | Qwen3-TTS-12Hz-0.6B-Base | 2026-01-21 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-0.6B-Base) | Vendor repository model card | Low |
| Qwen | Qwen3-TTS-12Hz-0.6B-CustomVoice | 2026-01-21 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice) | Vendor repository model card | Low |
| Qwen | Qwen3-TTS-12Hz-1.7B-Base | 2026-01-21 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base) | Vendor repository model card | Low |
| Qwen | Qwen3-TTS-12Hz-1.7B-CustomVoice | 2026-01-21 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice) | Vendor repository model card | Low |
| Qwen | Qwen3-TTS-12Hz-1.7B-VoiceDesign | 2026-01-21 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign) | Vendor repository model card | Low |
| Qwen | Qwen3-VL-Reranker-8B | 2026-01-07 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-VL-Reranker-8B) | Vendor repository model card | Low |
| Qwen | Qwen3-VL-Reranker-2B | 2026-01-07 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-VL-Reranker-2B) | Vendor repository model card | Low |
| Qwen | Qwen3-VL-Embedding-2B | 2026-01-07 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-VL-Embedding-2B) | Vendor repository model card | Low |
| Qwen | Qwen3-VL-Embedding-8B | 2026-01-07 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-VL-Embedding-8B) | Vendor repository model card | Low |
| Qwen | Qwen-Image-2512 | 2025-12-30 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen-Image-2512) | Vendor repository model card | Low |
| Qwen | Qwen-Image-Layered | 2025-12-17 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen-Image-Layered) | Vendor repository model card | Low |
| Qwen | Qwen-Image-Edit-2511 | 2025-12-17 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen-Image-Edit-2511) | Vendor repository model card | Low |
| Qwen | Qwen3-VL-2B-Thinking | 2025-10-19 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-VL-2B-Thinking) | Vendor repository model card | Low |
| Qwen | Qwen3-VL-2B-Instruct | 2025-10-19 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-VL-2B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen3-VL-32B-Thinking | 2025-10-19 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-VL-32B-Thinking) | Vendor repository model card | Low |
| Qwen | Qwen3-VL-32B-Instruct | 2025-10-19 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-VL-32B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen3-VL-8B-Thinking | 2025-10-11 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-VL-8B-Thinking) | Vendor repository model card | Low |
| Qwen | Qwen3-VL-4B-Thinking | 2025-10-11 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-VL-4B-Thinking) | Vendor repository model card | Low |
| Qwen | Qwen3-VL-8B-Instruct | 2025-10-11 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen3-VL-4B-Instruct | 2025-10-11 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-VL-4B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen3-VL-30B-A3B-Thinking | 2025-09-30 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-VL-30B-A3B-Thinking) | Vendor repository model card | Low |
| Qwen | Qwen3-VL-30B-A3B-Instruct | 2025-09-30 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-VL-30B-A3B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen3-4B-SafeRL | 2025-09-30 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-4B-SafeRL) | Vendor repository model card | Low |
| Qwen | Qwen3Guard-Stream-8B | 2025-09-23 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3Guard-Stream-8B) | Vendor repository model card | Low |
| Qwen | Qwen3Guard-Stream-4B | 2025-09-23 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3Guard-Stream-4B) | Vendor repository model card | Low |
| Qwen | Qwen3Guard-Stream-0.6B | 2025-09-23 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3Guard-Stream-0.6B) | Vendor repository model card | Low |
| Qwen | Qwen3Guard-Gen-8B | 2025-09-23 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3Guard-Gen-8B) | Vendor repository model card | Low |
| Qwen | Qwen3Guard-Gen-4B | 2025-09-23 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3Guard-Gen-4B) | Vendor repository model card | Low |
| Qwen | Qwen3Guard-Gen-0.6B | 2025-09-23 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3Guard-Gen-0.6B) | Vendor repository model card | Low |
| Qwen | Qwen-Image-Edit-2509 | 2025-09-22 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen-Image-Edit-2509) | Vendor repository model card | Low |
| Qwen | Qwen3-Omni-30B-A3B-Thinking | 2025-09-15 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-Omni-30B-A3B-Thinking) | Vendor repository model card | Low |
| Qwen | Qwen3-Omni-30B-A3B-Captioner | 2025-09-15 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-Omni-30B-A3B-Captioner) | Vendor repository model card | Low |
| Qwen | Qwen3-4B-Thinking-2507 | 2025-08-05 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-4B-Thinking-2507) | Vendor repository model card | Low |
| Qwen | Qwen3-4B-Instruct-2507 | 2025-08-05 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-4B-Instruct-2507) | Vendor repository model card | Low |
| Qwen | Qwen3-Coder-30B-A3B-Instruct | 2025-07-31 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen3-30B-A3B-Thinking-2507 | 2025-07-29 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-30B-A3B-Thinking-2507) | Vendor repository model card | Low |
| Qwen | Qwen3-30B-A3B-Instruct-2507 | 2025-07-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-30B-A3B-Instruct-2507) | Vendor repository model card | Low |
| Qwen | Qwen3-Reranker-4B | 2025-06-03 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-Reranker-4B) | Vendor repository model card | Low |
| Qwen | Qwen3-Embedding-4B | 2025-06-03 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-Embedding-4B) | Vendor repository model card | Low |
| Qwen | Qwen3-Embedding-0.6B | 2025-06-03 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B) | Vendor repository model card | Low |
| Qwen | Qwen3-Reranker-0.6B | 2025-05-29 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-Reranker-0.6B) | Vendor repository model card | Low |
| Qwen | Qwen3-Reranker-8B | 2025-05-29 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-Reranker-8B) | Vendor repository model card | Low |
| Qwen | WorldPM-72B-RLHFLow | 2025-05-16 | repository | [Card or evaluation](https://huggingface.co/Qwen/WorldPM-72B-RLHFLow) | Vendor repository model card | Low |
| Qwen | WorldPM-72B-UltraFeedback | 2025-05-16 | repository | [Card or evaluation](https://huggingface.co/Qwen/WorldPM-72B-UltraFeedback) | Vendor repository model card | Low |
| Qwen | WorldPM-72B-HelpSteer2 | 2025-05-16 | repository | [Card or evaluation](https://huggingface.co/Qwen/WorldPM-72B-HelpSteer2) | Vendor repository model card | Low |
| Qwen | WorldPM-72B | 2025-05-16 | repository | [Card or evaluation](https://huggingface.co/Qwen/WorldPM-72B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Omni-3B | 2025-04-30 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Omni-3B) | Vendor repository model card | Low |
| Qwen | Qwen3-4B | 2025-04-29 | release | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-4B) | Vendor repository model card | Low |
| Qwen | Qwen3-0.6B-Base | 2025-04-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-0.6B-Base) | Vendor repository model card | Low |
| Qwen | Qwen3-14B-Base | 2025-04-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-14B-Base) | Vendor repository model card | Low |
| Qwen | Qwen3-1.7B-Base | 2025-04-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-1.7B-Base) | Vendor repository model card | Low |
| Qwen | Qwen3-4B-Base | 2025-04-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-4B-Base) | Vendor repository model card | Low |
| Qwen | Qwen3-8B-Base | 2025-04-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-8B-Base) | Vendor repository model card | Low |
| Qwen | Qwen3-30B-A3B-Base | 2025-04-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-30B-A3B-Base) | Vendor repository model card | Low |
| Qwen | Qwen3-1.7B | 2025-04-27 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-1.7B) | Vendor repository model card | Low |
| Qwen | Qwen3-0.6B | 2025-04-27 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen3-0.6B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-VL-32B-Instruct | 2025-03-21 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-VL-32B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2.5-VL-7B-Instruct | 2025-01-26 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-VL-7B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2.5-VL-3B-Instruct | 2025-01-26 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-VL-3B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2.5-7B-Instruct-1M | 2025-01-23 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-7B-Instruct-1M) | Vendor repository model card | Low |
| Qwen | Qwen2.5-14B-Instruct-1M | 2025-01-23 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-14B-Instruct-1M) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Math-PRM-7B | 2025-01-13 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Math-PRM-7B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Math-PRM-72B | 2025-01-13 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Math-PRM-72B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Math-7B-PRM800K | 2025-01-13 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Math-7B-PRM800K) | Vendor repository model card | Low |
| Qwen | Qwen2-VL-72B | 2024-12-04 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-VL-72B) | Vendor repository model card | Low |
| Qwen | QwQ-32B-Preview | 2024-11-27 | repository | [Card or evaluation](https://huggingface.co/Qwen/QwQ-32B-Preview) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Coder-32B | 2024-11-08 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Coder-32B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Coder-14B | 2024-11-08 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Coder-14B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Coder-3B | 2024-11-08 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Coder-3B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Coder-0.5B | 2024-11-08 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Coder-0.5B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Coder-14B-Instruct | 2024-11-06 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Coder-14B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Coder-3B-Instruct | 2024-11-06 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Coder-3B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Coder-0.5B-Instruct | 2024-11-06 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Coder-0.5B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Math-7B-Instruct | 2024-09-19 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Math-7B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Coder-1.5B-Instruct | 2024-09-18 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Coder-1.5B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Coder-1.5B | 2024-09-18 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Coder-1.5B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-1.5B-Instruct | 2024-09-17 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2.5-3B-Instruct | 2024-09-17 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-3B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Coder-7B-Instruct | 2024-09-17 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2-Math-RM-72B | 2024-09-17 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-Math-RM-72B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Math-RM-72B | 2024-09-17 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Math-RM-72B) | Vendor repository model card | Low |
| Qwen | Qwen2-VL-72B-Instruct | 2024-09-17 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-VL-72B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Math-72B-Instruct | 2024-09-16 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Math-72B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Math-72B | 2024-09-16 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Math-72B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Math-7B | 2024-09-16 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Math-7B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Math-1.5B-Instruct | 2024-09-16 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Math-1.5B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Math-1.5B | 2024-09-16 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Math-1.5B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-Coder-7B | 2024-09-16 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-Coder-7B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-14B-Instruct | 2024-09-16 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-14B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2.5-0.5B-Instruct | 2024-09-16 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2.5-72B | 2024-09-15 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-72B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-32B | 2024-09-15 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-32B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-14B | 2024-09-15 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-14B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-7B | 2024-09-15 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-7B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-3B | 2024-09-15 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-3B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-1.5B | 2024-09-15 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-1.5B) | Vendor repository model card | Low |
| Qwen | Qwen2.5-0.5B | 2024-09-15 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2.5-0.5B) | Vendor repository model card | Low |
| Qwen | Qwen2-VL-7B | 2024-09-05 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-VL-7B) | Vendor repository model card | Low |
| Qwen | Qwen2-VL-2B | 2024-09-05 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-VL-2B) | Vendor repository model card | Low |
| Qwen | Qwen2-VL-7B-Instruct | 2024-08-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-VL-7B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2-VL-2B-Instruct | 2024-08-28 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-VL-2B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2-Math-1.5B | 2024-08-08 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-Math-1.5B) | Vendor repository model card | Low |
| Qwen | Qwen2-Math-7B | 2024-08-08 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-Math-7B) | Vendor repository model card | Low |
| Qwen | Qwen2-Math-72B | 2024-08-08 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-Math-72B) | Vendor repository model card | Low |
| Qwen | Qwen2-Math-1.5B-Instruct | 2024-08-08 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-Math-1.5B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2-Math-7B-Instruct | 2024-08-08 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-Math-7B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2-Math-72B-Instruct | 2024-08-08 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-Math-72B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2-Audio-7B-Instruct | 2024-07-31 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-Audio-7B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2-Audio-7B | 2024-07-16 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-Audio-7B) | Vendor repository model card | Low |
| Qwen | Qwen2-7B | 2024-06-04 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-7B) | Vendor repository model card | Low |
| Qwen | Qwen2-7B-Instruct | 2024-06-04 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-7B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2-57B-A14B-Instruct | 2024-06-04 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-57B-A14B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2-1.5B-Instruct | 2024-06-03 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-1.5B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2-0.5B-Instruct | 2024-06-03 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-0.5B-Instruct) | Vendor repository model card | Low |
| Qwen | Qwen2-1.5B | 2024-05-31 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-1.5B) | Vendor repository model card | Low |
| Qwen | Qwen2-0.5B | 2024-05-31 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-0.5B) | Vendor repository model card | Low |
| Qwen | Qwen2-57B-A14B | 2024-05-22 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-57B-A14B) | Vendor repository model card | Low |
| Qwen | Qwen2-72B | 2024-05-22 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen2-72B) | Vendor repository model card | Low |
| Qwen | Qwen1.5-110B-Chat | 2024-04-25 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-110B-Chat) | Vendor repository model card | Low |
| Qwen | Qwen1.5-110B | 2024-04-25 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-110B) | Vendor repository model card | Low |
| Qwen | CodeQwen1.5-7B-Chat | 2024-04-15 | repository | [Card or evaluation](https://huggingface.co/Qwen/CodeQwen1.5-7B-Chat) | Vendor repository model card | Low |
| Qwen | CodeQwen1.5-7B | 2024-04-15 | repository | [Card or evaluation](https://huggingface.co/Qwen/CodeQwen1.5-7B) | Vendor repository model card | Low |
| Qwen | Qwen1.5-32B-Chat | 2024-04-03 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-32B-Chat) | Vendor repository model card | Low |
| Qwen | Qwen1.5-32B | 2024-04-01 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-32B) | Vendor repository model card | Low |
| Qwen | Qwen1.5-MoE-A2.7B-Chat | 2024-03-14 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-MoE-A2.7B-Chat) | Vendor repository model card | Low |
| Qwen | Qwen1.5-MoE-A2.7B | 2024-02-29 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-MoE-A2.7B) | Vendor repository model card | Low |
| Qwen | Qwen1.5-0.5B-Chat | 2024-01-31 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-0.5B-Chat) | Vendor repository model card | Low |
| Qwen | Qwen1.5-72B-Chat | 2024-01-30 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-72B-Chat) | Vendor repository model card | Low |
| Qwen | Qwen1.5-14B-Chat | 2024-01-30 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-14B-Chat) | Vendor repository model card | Low |
| Qwen | Qwen1.5-7B-Chat | 2024-01-30 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-7B-Chat) | Vendor repository model card | Low |
| Qwen | Qwen1.5-4B-Chat | 2024-01-30 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-4B-Chat) | Vendor repository model card | Low |
| Qwen | Qwen1.5-1.8B-Chat | 2024-01-30 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-1.8B-Chat) | Vendor repository model card | Low |
| Qwen | Qwen1.5-72B | 2024-01-23 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-72B) | Vendor repository model card | Low |
| Qwen | Qwen1.5-14B | 2024-01-22 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-14B) | Vendor repository model card | Low |
| Qwen | Qwen1.5-7B | 2024-01-22 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-7B) | Vendor repository model card | Low |
| Qwen | Qwen1.5-4B | 2024-01-22 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-4B) | Vendor repository model card | Low |
| Qwen | Qwen1.5-1.8B | 2024-01-22 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-1.8B) | Vendor repository model card | Low |
| Qwen | Qwen1.5-0.5B | 2024-01-22 | repository | [Card or evaluation](https://huggingface.co/Qwen/Qwen1.5-0.5B) | Vendor repository model card | Low |
| Moonshot | Kimi K2.8 Preview | 2026-09-11 | release | [Card or evaluation](https://www.kimi.com/en/help/kimi-code/models) | Web model specifications, full rollout | High |
| Moonshot | Kimi K3 | 2026-07-16 | release | [Card or evaluation](https://huggingface.co/moonshotai/Kimi-K3) | Vendor repository model card | High |
| Moonshot | Kimi K2.7 Code | 2026-06-12 | release | [Card or evaluation](https://huggingface.co/moonshotai/Kimi-K2.7-Code) | Vendor repository model card | High |
| Moonshot | Kimi K2.6 | 2026-04-20 | release | [Card or evaluation](https://huggingface.co/moonshotai/Kimi-K2.6) | Vendor repository model card | High |
| Moonshot | Kimi K2 Thinking | 2025-11-06 | release | [Card or evaluation](https://huggingface.co/moonshotai/Kimi-K2-Thinking) | Vendor repository model card | High |
| Moonshot | Kimi-K2-Instruct-0905 | 2025-09-05 | release | [Card or evaluation](https://huggingface.co/moonshotai/Kimi-K2-Instruct-0905) | Vendor repository model card | High |
| Moonshot | Kimi-K2-Instruct | 2025-07-11 | release | [Card or evaluation](https://huggingface.co/moonshotai/Kimi-K2-Instruct) | Vendor repository model card | High |
| Moonshot | Kimi K1.5 | 2025-01-20 | release | [Card or evaluation](https://arxiv.org/abs/2501.12599) | Technical report | High |
| Moonshot | Kimi-Linear-48B-A3B-Base | 2025-10-30 | repository | [Card or evaluation](https://huggingface.co/moonshotai/Kimi-Linear-48B-A3B-Base) | Vendor repository model card | Low |
| Moonshot | Kimi-Linear-48B-A3B-Instruct | 2025-10-30 | repository | [Card or evaluation](https://huggingface.co/moonshotai/Kimi-Linear-48B-A3B-Instruct) | Vendor repository model card | Low |
| Moonshot | Kimi-K2-Base | 2025-07-03 | repository | [Card or evaluation](https://huggingface.co/moonshotai/Kimi-K2-Base) | Vendor repository model card | Low |
| Moonshot | Kimi-VL-A3B-Thinking-2506 | 2025-06-21 | repository | [Card or evaluation](https://huggingface.co/moonshotai/Kimi-VL-A3B-Thinking-2506) | Vendor repository model card | Low |
| Moonshot | Kimi-Dev-72B | 2025-06-16 | repository | [Card or evaluation](https://huggingface.co/moonshotai/Kimi-Dev-72B) | Vendor repository model card | Low |
| Moonshot | Kimi-Audio-7B | 2025-04-25 | repository | [Card or evaluation](https://huggingface.co/moonshotai/Kimi-Audio-7B) | Vendor repository model card | Low |
| Moonshot | Kimi-Audio-7B-Instruct | 2025-04-25 | repository | [Card or evaluation](https://huggingface.co/moonshotai/Kimi-Audio-7B-Instruct) | Vendor repository model card | Low |
| Moonshot | MoonViT-SO-400M | 2025-04-10 | repository | [Card or evaluation](https://huggingface.co/moonshotai/MoonViT-SO-400M) | Vendor repository model card | Low |
| Moonshot | Kimi-VL-A3B-Thinking | 2025-04-09 | repository | [Card or evaluation](https://huggingface.co/moonshotai/Kimi-VL-A3B-Thinking) | Vendor repository model card | Low |
| Moonshot | Kimi-VL-A3B-Instruct | 2025-04-09 | repository | [Card or evaluation](https://huggingface.co/moonshotai/Kimi-VL-A3B-Instruct) | Vendor repository model card | Low |
| Moonshot | Moonlight-16B-A3B-Instruct | 2025-02-22 | repository | [Card or evaluation](https://huggingface.co/moonshotai/Moonlight-16B-A3B-Instruct) | Vendor repository model card | Low |
| Moonshot | Moonlight-16B-A3B | 2025-02-22 | repository | [Card or evaluation](https://huggingface.co/moonshotai/Moonlight-16B-A3B) | Vendor repository model card | Low |
| Zhipu | GLM-5.3-Flash | 2026-08-26 | release | [Card or evaluation](https://huggingface.co/zai-org/GLM-5.3-Flash) | Vendor repository model card | High |
| Zhipu | GLM-5.2 | 2026-06-16 | release | [Card or evaluation](https://huggingface.co/zai-org/GLM-5.2) | Vendor repository model card | High |
| Zhipu | GLM-5.1 | 2026-04-07 | release | [Card or evaluation](https://huggingface.co/zai-org/GLM-5.1) | Vendor repository model card | High |
| Zhipu | GLM-4.7-Flash | 2026-01-19 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-4.7-Flash) | Vendor repository model card | High |
| Zhipu | GLM-4.7 | 2025-12-22 | release | [Card or evaluation](https://huggingface.co/zai-org/GLM-4.7) | Vendor repository model card | High |
| Zhipu | GLM-4.6V | 2025-12-07 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-4.6V) | Vendor repository model card | High |
| Zhipu | GLM-4.6 | 2025-09-30 | release | [Card or evaluation](https://huggingface.co/zai-org/GLM-4.6) | Vendor repository model card | High |
| Zhipu | GLM-4.5V | 2025-08-10 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-4.5V) | Vendor repository model card | High |
| Zhipu | GLM-4.5-Air | 2025-07-20 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-4.5-Air) | Vendor repository model card | High |
| Zhipu | GLM-4.5 | 2025-07-20 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-4.5) | Vendor repository model card | High |
| Zhipu | GLM-5.3-Flash-BF16 | 2026-08-25 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-5.3-Flash-BF16) | Vendor repository model card | Low |
| Zhipu | GLM-5.3-BF16 | 2026-08-25 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-5.3-BF16) | Vendor repository model card | Low |
| Zhipu | SCAIL-2 | 2026-06-09 | repository | [Card or evaluation](https://huggingface.co/zai-org/SCAIL-2) | Vendor repository model card | Low |
| Zhipu | GLM-OCR | 2026-01-30 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-OCR) | Vendor repository model card | Low |
| Zhipu | GLM-Image | 2026-01-14 | release | [Card or evaluation](https://huggingface.co/zai-org/GLM-Image) | Vendor repository model card | Low |
| Zhipu | RealVideo | 2025-12-11 | repository | [Card or evaluation](https://huggingface.co/zai-org/RealVideo) | Vendor repository model card | Low |
| Zhipu | GLM-TTS | 2025-12-10 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-TTS) | Vendor repository model card | Low |
| Zhipu | GLM-ASR-Nano-2512 | 2025-12-09 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-ASR-Nano-2512) | Vendor repository model card | Low |
| Zhipu | AutoGLM-Phone-9B-Multilingual | 2025-12-09 | repository | [Card or evaluation](https://huggingface.co/zai-org/AutoGLM-Phone-9B-Multilingual) | Vendor repository model card | Low |
| Zhipu | SCAIL-Preview | 2025-12-08 | repository | [Card or evaluation](https://huggingface.co/zai-org/SCAIL-Preview) | Vendor repository model card | Low |
| Zhipu | AutoGLM-Phone-9B | 2025-12-08 | repository | [Card or evaluation](https://huggingface.co/zai-org/AutoGLM-Phone-9B) | Vendor repository model card | Low |
| Zhipu | GLM-4.6V-Flash | 2025-12-07 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-4.6V-Flash) | Vendor repository model card | Low |
| Zhipu | SSVAE | 2025-12-04 | repository | [Card or evaluation](https://huggingface.co/zai-org/SSVAE) | Vendor repository model card | Low |
| Zhipu | WebVIA-Agent | 2025-11-12 | repository | [Card or evaluation](https://huggingface.co/zai-org/WebVIA-Agent) | Vendor repository model card | Low |
| Zhipu | UI2Code_N | 2025-11-11 | repository | [Card or evaluation](https://huggingface.co/zai-org/UI2Code_N) | Vendor repository model card | Low |
| Zhipu | Kaleido-14B-S2V | 2025-10-27 | repository | [Card or evaluation](https://huggingface.co/zai-org/Kaleido-14B-S2V) | Vendor repository model card | Low |
| Zhipu | Glyph | 2025-10-25 | repository | [Card or evaluation](https://huggingface.co/zai-org/Glyph) | Vendor repository model card | Low |
| Zhipu | GLM-4.5-Base | 2025-07-20 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-4.5-Base) | Vendor repository model card | Low |
| Zhipu | GLM-4.5-Air-Base | 2025-07-20 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-4.5-Air-Base) | Vendor repository model card | Low |
| Zhipu | GLM-4.1V-9B-Thinking | 2025-06-28 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-4.1V-9B-Thinking) | Vendor repository model card | Low |
| Zhipu | GLM-4.1V-9B-Base | 2025-06-28 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-4.1V-9B-Base) | Vendor repository model card | Low |
| Zhipu | androidgen-llama-3-70b | 2025-05-28 | repository | [Card or evaluation](https://huggingface.co/zai-org/androidgen-llama-3-70b) | Vendor repository model card | Low |
| Zhipu | androidgen-glm-4-9b | 2025-05-28 | repository | [Card or evaluation](https://huggingface.co/zai-org/androidgen-glm-4-9b) | Vendor repository model card | Low |
| Zhipu | GLM-Z1-Rumination-32B-0414 | 2025-04-13 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-Z1-Rumination-32B-0414) | Vendor repository model card | Low |
| Zhipu | GLM-Z1-32B-0414 | 2025-04-08 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-Z1-32B-0414) | Vendor repository model card | Low |
| Zhipu | GLM-Z1-9B-0414 | 2025-04-08 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-Z1-9B-0414) | Vendor repository model card | Low |
| Zhipu | GLM-4-32B-Base-0414 | 2025-04-07 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-4-32B-Base-0414) | Vendor repository model card | Low |
| Zhipu | GLM-4-32B-0414 | 2025-04-07 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-4-32B-0414) | Vendor repository model card | Low |
| Zhipu | GLM-4-9B-0414 | 2025-04-07 | repository | [Card or evaluation](https://huggingface.co/zai-org/GLM-4-9B-0414) | Vendor repository model card | Low |
| Zhipu | SWE-Dev-9B | 2025-04-06 | repository | [Card or evaluation](https://huggingface.co/zai-org/SWE-Dev-9B) | Vendor repository model card | Low |
| Zhipu | SWE-Dev-32B | 2025-04-06 | repository | [Card or evaluation](https://huggingface.co/zai-org/SWE-Dev-32B) | Vendor repository model card | Low |
| Zhipu | SWE-Dev-7B | 2025-04-06 | repository | [Card or evaluation](https://huggingface.co/zai-org/SWE-Dev-7B) | Vendor repository model card | Low |
| Zhipu | CogView4-6B | 2025-03-03 | repository | [Card or evaluation](https://huggingface.co/zai-org/CogView4-6B) | Vendor repository model card | Low |
| Zhipu | VisionReward-Image-bf16 | 2025-01-20 | repository | [Card or evaluation](https://huggingface.co/zai-org/VisionReward-Image-bf16) | Vendor repository model card | Low |
| Zhipu | cogagent-9b-20241220 | 2024-12-20 | repository | [Card or evaluation](https://huggingface.co/zai-org/cogagent-9b-20241220) | Vendor repository model card | Low |
| Zhipu | VisionReward-Image | 2024-12-11 | repository | [Card or evaluation](https://huggingface.co/zai-org/VisionReward-Image) | Vendor repository model card | Low |
| Zhipu | VisionReward-Video | 2024-12-10 | repository | [Card or evaluation](https://huggingface.co/zai-org/VisionReward-Video) | Vendor repository model card | Low |
| Zhipu | glm-edge-v-5b | 2024-11-24 | repository | [Card or evaluation](https://huggingface.co/zai-org/glm-edge-v-5b) | Vendor repository model card | Low |
| Zhipu | glm-edge-v-2b | 2024-11-24 | repository | [Card or evaluation](https://huggingface.co/zai-org/glm-edge-v-2b) | Vendor repository model card | Low |
| Zhipu | glm-edge-4b-chat | 2024-11-20 | repository | [Card or evaluation](https://huggingface.co/zai-org/glm-edge-4b-chat) | Vendor repository model card | Low |
| Zhipu | glm-edge-1.5b-chat | 2024-11-20 | repository | [Card or evaluation](https://huggingface.co/zai-org/glm-edge-1.5b-chat) | Vendor repository model card | Low |
| Zhipu | CogVideoX1.5-5B-SAT | 2024-11-04 | repository | [Card or evaluation](https://huggingface.co/zai-org/CogVideoX1.5-5B-SAT) | Vendor repository model card | Low |
| Zhipu | CogVideoX1.5-5B-I2V | 2024-11-02 | repository | [Card or evaluation](https://huggingface.co/zai-org/CogVideoX1.5-5B-I2V) | Vendor repository model card | Low |
| Zhipu | CogVideoX1.5-5B | 2024-11-02 | repository | [Card or evaluation](https://huggingface.co/zai-org/CogVideoX1.5-5B) | Vendor repository model card | Low |
| Zhipu | LongReward-glm4-9b-DPO | 2024-10-28 | repository | [Card or evaluation](https://huggingface.co/zai-org/LongReward-glm4-9b-DPO) | Vendor repository model card | Low |
| Zhipu | glm-4-voice-9b | 2024-10-24 | repository | [Card or evaluation](https://huggingface.co/zai-org/glm-4-voice-9b) | Vendor repository model card | Low |
| Zhipu | LongReward-llama3.1-8b-DPO | 2024-10-22 | repository | [Card or evaluation](https://huggingface.co/zai-org/LongReward-llama3.1-8b-DPO) | Vendor repository model card | Low |
| Zhipu | CogView3-Plus-3B | 2024-10-04 | repository | [Card or evaluation](https://huggingface.co/zai-org/CogView3-Plus-3B) | Vendor repository model card | Low |
| Zhipu | cogvlm2-llama3-caption | 2024-09-18 | repository | [Card or evaluation](https://huggingface.co/zai-org/cogvlm2-llama3-caption) | Vendor repository model card | Low |
| Zhipu | CogVideoX-5b-I2V | 2024-09-16 | repository | [Card or evaluation](https://huggingface.co/zai-org/CogVideoX-5b-I2V) | Vendor repository model card | Low |
| Zhipu | LongCite-llama3.1-8b | 2024-09-02 | repository | [Card or evaluation](https://huggingface.co/zai-org/LongCite-llama3.1-8b) | Vendor repository model card | Low |
| Zhipu | LongCite-glm4-9b | 2024-09-02 | repository | [Card or evaluation](https://huggingface.co/zai-org/LongCite-glm4-9b) | Vendor repository model card | Low |
| Zhipu | CogVideoX-5b | 2024-08-17 | repository | [Card or evaluation](https://huggingface.co/zai-org/CogVideoX-5b) | Vendor repository model card | Low |
| Zhipu | LongWriter-glm4-9b | 2024-08-12 | repository | [Card or evaluation](https://huggingface.co/zai-org/LongWriter-glm4-9b) | Vendor repository model card | Low |
| Zhipu | LongWriter-llama3.1-8b | 2024-08-12 | repository | [Card or evaluation](https://huggingface.co/zai-org/LongWriter-llama3.1-8b) | Vendor repository model card | Low |
| Zhipu | CogVideoX-2b | 2024-08-05 | repository | [Card or evaluation](https://huggingface.co/zai-org/CogVideoX-2b) | Vendor repository model card | Low |
| Zhipu | apar-13b | 2024-07-22 | repository | [Card or evaluation](https://huggingface.co/zai-org/apar-13b) | Vendor repository model card | Low |
| Zhipu | apar-7b | 2024-07-22 | repository | [Card or evaluation](https://huggingface.co/zai-org/apar-7b) | Vendor repository model card | Low |
| Zhipu | codegeex4-all-9b | 2024-07-05 | repository | [Card or evaluation](https://huggingface.co/zai-org/codegeex4-all-9b) | Vendor repository model card | Low |
| Zhipu | cogvlm2-video-llama3-base | 2024-07-03 | repository | [Card or evaluation](https://huggingface.co/zai-org/cogvlm2-video-llama3-base) | Vendor repository model card | Low |
| Zhipu | cogvlm2-video-llama3-chat | 2024-07-03 | repository | [Card or evaluation](https://huggingface.co/zai-org/cogvlm2-video-llama3-chat) | Vendor repository model card | Low |
| Zhipu | MSAGPT | 2024-06-11 | repository | [Card or evaluation](https://huggingface.co/zai-org/MSAGPT) | Vendor repository model card | Low |
| Zhipu | glm-4-9b-chat-1m | 2024-06-04 | repository | [Card or evaluation](https://huggingface.co/zai-org/glm-4-9b-chat-1m) | Vendor repository model card | Low |
| Zhipu | glm-4-9b-chat | 2024-06-04 | repository | [Card or evaluation](https://huggingface.co/zai-org/glm-4-9b-chat) | Vendor repository model card | Low |
| Zhipu | glm-4-9b | 2024-06-04 | repository | [Card or evaluation](https://huggingface.co/zai-org/glm-4-9b) | Vendor repository model card | Low |
| Zhipu | glm-4v-9b | 2024-06-04 | repository | [Card or evaluation](https://huggingface.co/zai-org/glm-4v-9b) | Vendor repository model card | Low |
| Zhipu | cogvlm2-llama3-chinese-chat-19B | 2024-05-16 | repository | [Card or evaluation](https://huggingface.co/zai-org/cogvlm2-llama3-chinese-chat-19B) | Vendor repository model card | Low |
| Zhipu | cogvlm2-llama3-chat-19B | 2024-05-16 | repository | [Card or evaluation](https://huggingface.co/zai-org/cogvlm2-llama3-chat-19B) | Vendor repository model card | Low |
| Zhipu | chatglm3-6b-128k | 2024-01-30 | repository | [Card or evaluation](https://huggingface.co/zai-org/chatglm3-6b-128k) | Vendor repository model card | Low |
| Zhipu | LongAlign-13B-64k-base | 2024-01-29 | repository | [Card or evaluation](https://huggingface.co/zai-org/LongAlign-13B-64k-base) | Vendor repository model card | Low |
| Zhipu | LongAlign-7B-64k-base | 2024-01-29 | repository | [Card or evaluation](https://huggingface.co/zai-org/LongAlign-7B-64k-base) | Vendor repository model card | Low |
| Zhipu | LongAlign-6B-64k-base | 2024-01-29 | repository | [Card or evaluation](https://huggingface.co/zai-org/LongAlign-6B-64k-base) | Vendor repository model card | Low |
| Zhipu | LongAlign-13B-64k | 2024-01-29 | repository | [Card or evaluation](https://huggingface.co/zai-org/LongAlign-13B-64k) | Vendor repository model card | Low |
| Zhipu | LongAlign-6B-64k | 2024-01-29 | repository | [Card or evaluation](https://huggingface.co/zai-org/LongAlign-6B-64k) | Vendor repository model card | Low |
| Zhipu | LongAlign-7B-64k | 2024-01-29 | repository | [Card or evaluation](https://huggingface.co/zai-org/LongAlign-7B-64k) | Vendor repository model card | Low |
| MiniMax | MiniMax M3.1 Flash | 2026-10-19 | release | [Card or evaluation](https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash) | Vendor repository model card | High |
| MiniMax | MiniMax M3 | 2026-06-01 | release | [Card or evaluation](https://huggingface.co/MiniMaxAI/MiniMax-M3) | Vendor repository model card | High |
| MiniMax | MiniMax M2.7 | 2026-03-18 | release | [Card or evaluation](https://huggingface.co/MiniMaxAI/MiniMax-M2.7) | Vendor repository model card | High |
| MiniMax | MiniMax M2.5 | 2026-02-12 | release | [Card or evaluation](https://huggingface.co/MiniMaxAI/MiniMax-M2.5) | Vendor repository model card | High |
| MiniMax | MiniMax M2.1 | 2025-12-22 | release | [Card or evaluation](https://huggingface.co/MiniMaxAI/MiniMax-M2.1) | Vendor repository model card | High |
| MiniMax | MiniMax M2 | 2025-10-27 | release | [Card or evaluation](https://huggingface.co/MiniMaxAI/MiniMax-M2) | Vendor repository model card | High |
| MiniMax | MiniMax M1 (40K and 80K) | 2025-06-16 | release | [Card or evaluation](https://arxiv.org/abs/2506.13585) | Shared technical report | High |
| MiniMax | MiniMax-Text-01 | 2025-01-12 | repository | [Card or evaluation](https://huggingface.co/MiniMaxAI/MiniMax-Text-01) | Vendor repository model card | High |
| MiniMax | MiniMax-H3-Image | 2026-11-10 | release | [Card or evaluation](https://huggingface.co/MiniMaxAI/MiniMax-H3-Image) | Vendor repository model card | Low |
| MiniMax | MiniMax-H3-Image-PE | 2026-11-08 | repository | [Card or evaluation](https://huggingface.co/MiniMaxAI/MiniMax-H3-Image-PE) | Vendor repository model card | Low |
| MiniMax | MiniMax-Music3 | 2026-08-13 | release | [Card or evaluation](https://huggingface.co/MiniMaxAI/MiniMax-Music3) | Vendor repository model card | Low |
| MiniMax | MiniMax-H3 | 2026-07-31 | release | [Card or evaluation](https://huggingface.co/MiniMaxAI/MiniMax-H3) | Vendor repository model card | Low |
| MiniMax | MiniMax M2-her | 2026-01-27 | release | [Card or evaluation](https://www.minimax.io/blog/minimax-m2-her) | Dedicated model evaluation | Low |
| MiniMax | SynLogic-7B | 2025-06-03 | repository | [Card or evaluation](https://huggingface.co/MiniMaxAI/SynLogic-7B) | Vendor repository model card | Low |
| MiniMax | SynLogic-Mix-3-32B | 2025-05-30 | repository | [Card or evaluation](https://huggingface.co/MiniMaxAI/SynLogic-Mix-3-32B) | Vendor repository model card | Low |
| MiniMax | SynLogic-32B | 2025-05-30 | repository | [Card or evaluation](https://huggingface.co/MiniMaxAI/SynLogic-32B) | Vendor repository model card | Low |
| MiniMax | MiniMax-VL-01 | 2025-01-12 | repository | [Card or evaluation](https://huggingface.co/MiniMaxAI/MiniMax-VL-01) | Vendor repository model card | Low |

## Count by lab

| Lab | Candidates |
|---|---:|
| OpenAI | 56 |
| Anthropic | 18 |
| Google | 68 |
| Meta | 28 |
| xAI | 18 |
| DeepSeek | 65 |
| Qwen | 200 |
| Moonshot | 20 |
| Zhipu | 85 |
| MiniMax | 17 |

See [research-log.md](research-log.md) for GET status, content type, SHA-256, redirects, card omissions, and search coverage.
