# Batch 4 gap audit: DeepSeek, Qwen, Meta, xAI, Zhipu, Moonshot, MiniMax (2026-12-16)

This audit lists models that have an official vendor card, technical report, vendor Hugging Face card, or launch
announcement with model-level specifications, but are not in `src/data/models.json`. The audit does not change data or code.

## Method

- Catalog state on 2026-12-16: 9 DeepSeek, 5 Qwen, 6 Meta (3 Llama, 3 Muse), 6 xAI, 5 Zhipu, 4 Moonshot, 4 MiniMax.
- Hugging Face org listings, sorted by `createdAt` (newest first): `deepseek-ai`, `Qwen` (471 repositories, full list),
  `meta-llama`, `facebook`, `zai-org` (`THUDM` now returns 0), `moonshotai`, `MiniMaxAI`, `xai-org`.
- Vendor indexes:
  - DeepSeek: the news sidebar on `https://api-docs.deepseek.com/news/news261214/`.
  - Qwen: `QwenLM/Qwen3.8` and `QwenLM/Qwen4` README news sections, `qwenlm.github.io/blog/index.xml` (to 2025-09),
    Qwen Cloud model pages, and dated snapshot IDs on Alibaba Cloud Model Studio pages (`help.aliyun.com/en/model-studio/`).
  - Meta: the `research.meta.ai` blog index.
  - xAI: `docs.grok.com/docs/models` and `docs.grok.com/developers/release-notes`.
  - Zhipu: the language models on `docs.z.ai/guides/overview/pricing`.
  - Moonshot: `kimi.com/en/help/kimi-code/models`.
  - MiniMax: the `MiniMaxAI` org and the `MiniMax-AI` GitHub org.
- Base inventory: `round-b-candidates-2026-12-10.md`. This audit re-checks it and adds releases from 2026-12-10 to 2026-12-16.
  None of the seven vendors released a new in-scope model after 2026-12-10, except `DeepSeek-V4.1-Flash-1214`, which is in the catalog.
- All primary URLs in the tables returned HTTP 200 on 2026-12-16.
- Date labels: "news" = vendor news page. "repo" = Hugging Face repository creation date (it can be before the release).
  "snapshot" = date in a dated vendor API model ID. "Unconfirmed" = no vendor source gives the day.
- Out of scope: embedding, reranker, TTS, ASR, image, video, OCR, safety classifiers, quantized re-uploads, and decision models.
- Priority: P1 = 2026. P2 = 2024–2025. P3 = older anchors (also Llama 3, Qwen2/2.5, GLM-4 from 2024, as the brief requests).

## DeepSeek

| Model | Release date | Card type | Primary URL | Distinct model or variant? | Recommendation |
|---|---|---|---|---|---|
| **DeepSeek-V4.1-Flash** | 2026-09-10 (news) | HF card + technical report | https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash (report: `.../resolve/main/DeepSeek_V41_Tech_Report.pdf`) | Distinct. "Trained from scratch", 552B backbone, new CED architecture, 45T tokens. | ADD (P1, top). Direct base of `deepseek-v4-1-flash-1017`. |
| DeepSeek-V4-Flash-Vision-Exp | 2026-08-21 (news) | HF card | https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-Vision-Exp | Experimental vision variant of V4-Flash-0731. | SKIP. Note on the V4-Flash entry. |
| **DeepSeek-V4-Flash-0731** | 2026-07-31 (repo; no news page) | HF card | https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731 | "Official release of DeepSeek-V4-Flash, superseding the preview". | ADD (P1). Or record it as a lifecycle event on V4-Flash (owner decision). |
| DeepSeek-V4-Pro-DSpark, V4-Flash-DSpark | 2026-06-27 (repo) | HF card | https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-DSpark | Speculative-decoding builds. | SKIP (format variants). |
| **DeepSeek-V4-Flash** (preview) | 2026-04-24 (news, shared with V4-Pro) | HF card | https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash | Distinct smaller V4 tier. | ADD (P1). Root of the Flash chain. |
| DeepSeek-V3.2-Speciale | 2025-12-01 (news) | HF card | https://huggingface.co/deepseek-ai/DeepSeek-V3.2-Speciale | High-compute reasoning variant of V3.2 with its own card. | ADD (P2, low). |
| DeepSeek-V3.2-Exp | 2025-09-29 (news) | HF card | https://huggingface.co/deepseek-ai/DeepSeek-V3.2-Exp | Distinct. First DeepSeek Sparse Attention model. | ADD (P2). |
| DeepSeek-V3.1-Terminus | 2025-09-22 (news) | HF card | https://huggingface.co/deepseek-ai/DeepSeek-V3.1-Terminus | Update of V3.1. | SKIP. Lifecycle note on `deepseek-v3-1`. |
| DeepSeek-V3-0324 | 2025-03-25 (news) | HF card | https://huggingface.co/deepseek-ai/DeepSeek-V3-0324 | Snapshot of V3. | SKIP. Lifecycle note on `deepseek-v3`. |
| DeepSeek-R1-Zero, R1 distills (Qwen/Llama 1.5B–70B), R1-0528-Qwen3-8B | 2025-01-20, 2025-05-29 | HF cards | https://huggingface.co/deepseek-ai/DeepSeek-R1-Zero | Research model and distilled variants. | SKIP. Note on `deepseek-r1`. |
| DeepSeek-R1-Lite (preview) | 2024-11-20 (news) | News only | https://api-docs.deepseek.com/news/news1120 | Chat-only preview. No weights, no card. | SKIP. |
| **DeepSeek-V2.5** (and V2.5-1210) | 2024-09-05 (news); 1210 on 2024-12-10 | HF card | https://huggingface.co/deepseek-ai/DeepSeek-V2.5 | Distinct merge of V2-Chat and Coder-V2. | ADD (P2). One entry; 1210 as lifecycle event. Gives `deepseek-v3` a predecessor. |
| DeepSeek-Coder-V2 | 2024-06-14 (repo) | HF card + arXiv 2406.11931 | https://huggingface.co/deepseek-ai/DeepSeek-Coder-V2-Instruct | Distinct coding model. | ADD (P2, low). |
| DeepSeek-V2 | 2024-05 (repo 2024-04-22; launch day unconfirmed) | Technical report | https://arxiv.org/abs/2405.04434 | Distinct MoE anchor (MLA introduced). | ADD (P3). |

## Qwen (Alibaba)

| Model | Release date | Card type | Primary URL | Distinct model or variant? | Recommendation |
|---|---|---|---|---|---|
| Qwen3.8-Max | 2026-09-02 (snapshot `qwen3.8-max-2026-09-02`) | Qwen Cloud model page | https://www.qwencloud.com/models/qwen3.8-max | Hosted "2.4-trillion-parameter MoE flagship". Same model as cataloged `qwen3-8-2-4t-a95b`. | SKIP. Add as secondary source and API ID. |
| **Qwen3.8-Flash-Next** | 2026-08-26 (`QwenLM/Qwen4` news) | HF card | https://huggingface.co/Qwen/Qwen3.8-Flash-Next | Distinct. "Early preview of the architecture used in Qwen4". 125B total, 6B active. | ADD (P1, top). Baseline in the Qwen4-35B-A3B chart. |
| Qwen3.8-27B | 2026-08-14 (`QwenLM/Qwen3.8` news) | HF card | https://huggingface.co/Qwen/Qwen3.8-27B | Dense variant of Qwen3.8. | SKIP (variant). |
| Qwen3.7-Flash | 2026-07-15 (snapshot) | Model Studio page | https://help.aliyun.com/en/model-studio/qwen3-7-flash | Small API tier. | SKIP (low value). |
| Qwen3.7-Plus | 2026-05-26 (snapshot) | Model Studio page | https://help.aliyun.com/en/model-studio/qwen3-7-plus | Multimodal mid tier of Qwen3.7. API only. | ADD (P1, low), or note on Qwen3.7-Max. |
| **Qwen3.7-Max** | 2026-05-20 (snapshot; first snapshot `2026-05-17` is a preview) | Model Studio page + vendor launch "Qwen3.7: The Agent Frontier" | https://help.aliyun.com/en/model-studio/qwen3-7-max | Distinct closed flagship. Text only at launch; the `2026-06-08` snapshot adds vision. | ADD (P1, top). The Qwen3.8-2.4T card compares against it. The qwen.ai blog loads by script only. Confirm the blog date before you set `releaseDate`. |
| **Qwen3.6-35B-A3B** | 2026-04-16 (`QwenLM/Qwen3.8` news) | HF card | https://huggingface.co/Qwen/Qwen3.6-35B-A3B | Distinct open Qwen3.6 MoE. 3.6-27B is its dense sibling. | ADD (P1). Same size line as `qwen4-35b-a3b`. |
| Qwen3.6-Plus | 2026-04-02 (snapshot) | Qwen Cloud page | https://www.qwencloud.com/models/qwen3.6-plus | Closed Qwen3.6 flagship. No open weights. | ADD (P1, low). Announcement-card precedent. |
| Qwen3.5-122B-A10B, 27B, 35B-A3B, 0.8B–9B; Qwen3.5-Plus, Qwen3.5-Flash | 2026-02-24 to 2026-03-02 | HF cards, API pages | https://huggingface.co/Qwen/Qwen3.5-122B-A10B | Size variants of Qwen3.5. Qwen3.5-Plus is the hosted 397B. | SKIP (variants). Qwen3.5-Plus retires 2027-01-19 (lifecycle note). |
| Qwen3-Coder-Next | 2026-01-30 (repo) | HF card | https://huggingface.co/Qwen/Qwen3-Coder-Next | Distinct coding model. | ADD (P1, low). |
| Qwen3-Max | 2025-09 (day unconfirmed) | Vendor launch evaluation | https://www.alibabacloud.com/blog/602539 | Distinct closed trillion-scale flagship. | ADD (P2). Find the qwen.ai post date first. The linked page is a dated roundup (2025-09-16). |
| Qwen3-Next-80B-A3B | 2025-09-11 (`QwenLM/Qwen3.8` news) | HF card | https://huggingface.co/Qwen/Qwen3-Next-80B-A3B-Instruct | Distinct hybrid-attention architecture. Base of the Qwen3.5 design. | ADD (P2). |
| Qwen3-Omni-30B-A3B | 2025-09 (repo 2025-09-15) | HF card | https://huggingface.co/Qwen/Qwen3-Omni-30B-A3B-Instruct | Speech-in, speech-out omni model. | SKIP unless the owner accepts conversational voice models (owner decision). |
| **Qwen3-Coder-480B-A35B** | 2025-07-22 (blog) | HF card + blog | https://huggingface.co/Qwen/Qwen3-Coder-480B-A35B-Instruct | Distinct coding flagship. 30B-A3B is its small variant. | ADD (P2). |
| Qwen3-235B-A22B-Instruct-2507 / Thinking-2507 | 2025-07-21 / 2025-07-25 (repo) | HF cards | https://huggingface.co/Qwen/Qwen3-235B-A22B-Instruct-2507 | Split update of cataloged Qwen3-235B-A22B. | SKIP. Lifecycle note on `qwen3-235b-a22b`. |
| Qwen3-32B, 30B-A3B, 14B and smaller | 2025-04-29 | Shared Qwen3 report | https://arxiv.org/pdf/2505.09388v1 | Variants of Qwen3. | SKIP. |
| **QwQ-32B** | 2025-03-06 (blog) | HF card + blog | https://huggingface.co/Qwen/QwQ-32B | Distinct first Qwen open reasoning model. | ADD (P2). |
| **Qwen2.5-Max** | 2025-01-28 (blog) | Vendor launch evaluation | https://qwenlm.github.io/blog/qwen2.5-max/ | Distinct closed MoE flagship. | ADD (P2). Predecessor candidate for `qwen3-235b-a22b`. |
| QwQ-32B-Preview, QVQ-72B-Preview, Qwen2.5-VL, Qwen2.5-Omni, Qwen2.5-1M | 2024-11 to 2025-03 | HF cards | https://huggingface.co/Qwen/QwQ-32B-Preview | Previews and modality variants. | SKIP. |
| Qwen2.5-Coder-32B | 2024-11-12 (blog) | HF card | https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct | Distinct coding model. | SKIP (low). Optional later. |
| Qwen2.5-72B-Instruct | 2024-09-19 (blog) | Technical report | https://arxiv.org/abs/2412.15115 | Distinct anchor. | ADD (P3). |
| Qwen2-72B-Instruct | 2024-06-07 (blog) | Technical report | https://arxiv.org/abs/2407.10671 | Distinct anchor. | ADD (P3, low). |

## Meta (Muse and Llama)

| Model | Release date | Card type | Primary URL | Distinct model or variant? | Recommendation |
|---|---|---|---|---|---|
| **Muse Ember (1.0)** | 2026-11-09 (blog) | Evaluation report PDF | https://research.meta.ai/static/muse-ember-evaluation-report | Distinct. The Ember 1.1 post names "Muse Ember 1.0" as its baseline. | ADD (P1, top). Gives `muse-ember-1-1` a predecessor. |
| Muse Wonder Full | 2026-10-12 | Shared Muse Wonder card | https://research.meta.ai/static/muse-wonder-model-card | Higher-compute configuration of Muse Wonder. | SKIP. Note on `muse-wonder`. |
| **Muse Spark 1.3** | 2026-09-02 (blog) | Evaluation report PDF | https://research.meta.ai/static/muse-spark-1-3-evaluation-report | Distinct. The Muse Wonder post compares against it. | ADD (P1, top). Predecessor of `muse-wonder`. |
| **Muse Glimmer 30B** | 2026-08-10 (blog) | Technical report + methodology PDF | https://ai.meta.com/research/publications/muse-glimmer-30b-an-on-device-agentic-model/ | Distinct open on-device agentic model (HF `meta-models/Muse-Glimmer-30B-assistant`). | ADD (P1). |
| Muse Spark 1.2 | 2026-08-05 (blog "Introducing Muse Code and Muse Spark 1.2") | Methodology PDF | https://research.meta.ai/static/muse-spark-1-2-methodology | Point release. | ADD (P1, low). Round B used 2026-08-20, which is the multimodal methodology post. Use 2026-08-05. |
| Muse Spark 1.1 | 2026-07-09 (blog) | Evaluation report PDF | https://research.meta.ai/static/muse-spark-1-1-evaluation-report | Point release. API launch in the Meta Model API. | ADD (P1, low). Include the 2026-08-14 third-party misconfiguration post as a safety caveat. |
| **Muse Spark** | 2026-04-08 (blog) | Safety and preparedness report | https://ai.meta.com/static-resource/muse-spark-safety-and-preparedness-report/ | Distinct. First Muse model. | ADD (P1, top). Root of the Muse chain. |
| Unnamed "specialized versions" for Muse and Meta AI | 2026-11-06 | Blog only | https://research.meta.ai/blog/specialized-models-for-muse-and-metaai | No model names, no card. | SKIP. |
| MobileLLM-R2-2.5B, MobileMoE | 2026-06 to 2026-11 (repo) | HF cards (`facebook`) | https://huggingface.co/facebook/MobileLLM-R2-2.5B | Research small models. | SKIP. |
| Llama 4 Behemoth | Not released | — | — | Teacher model, no checkpoint or card. | SKIP. |
| **Llama 3.3 70B Instruct** | 2024-12-06 | Web model card | https://github.com/meta-llama/llama-models/blob/main/models/llama3_3/MODEL_CARD.md | Distinct last Llama 3.x text model. | ADD (P2). |
| Llama 3.2 (1B, 3B, 11B Vision, 90B Vision) | 2024-09-25 | Shared web model card | https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/MODEL_CARD.md | First Llama vision models, plus edge sizes. | ADD (P2, low): one entry, 90B Vision Instruct. Others as variants. |
| Llama 3.1 8B, 70B | 2024-07-23 | Shared web model card | https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/MODEL_CARD.md | Size variants of 3.1. | SKIP. |
| **Meta Llama 3 70B Instruct** | 2024-04-18 | Web model card | https://github.com/meta-llama/llama-models/blob/main/models/llama3/MODEL_CARD.md | Distinct anchor. | ADD (P3). Gives `llama-3-1-405b-instruct` a predecessor. |
| **Llama 2 70B Chat** | 2023-07-18 | Web model card + paper | https://github.com/meta-llama/llama-models/blob/main/models/llama2/MODEL_CARD.md (paper https://arxiv.org/abs/2307.09288) | Distinct anchor. | ADD (P3). |
| Llama Guard 2/3/4, Prompt Guard | 2024–2025 | Web model cards | — | Safety classifiers. | SKIP (out of scope). |

## xAI (Grok)

| Model | Release date | Card type | Primary URL | Distinct model or variant? | Recommendation |
|---|---|---|---|---|---|
| Grok 4.7 Fast | 2026-09 (release notes, month only) | None found | https://docs.grok.com/developers/release-notes | Only in Grok Build. | SKIP. Note on `grok-4-7`. |
| Grok Build 0.1 | 2026-05 (early access); end of life 2026-11 | API release note | https://docs.grok.com/developers/release-notes | Coding model, retired. No card. | SKIP. |
| Grok 4.3 | 2026-05 (day unconfirmed) | API model page only | https://docs.grok.com/developers/models/grok-4.3-latest | Distinct. 1M context. The Grok 4.5 card uses it as a comparison baseline. | ADD (P1, low) as announcement-card, only if a launch date is confirmed. Otherwise SKIP. |
| **Grok 4.20** | 2026-03-10 (release); card dated 2026-04-07 | Model card PDF | https://data.x.ai/2026-04-07-grok-4-20-model-card.pdf | Distinct. API IDs `grok-4.20-0309-reasoning`, `-non-reasoning`, `grok-4.20-multi-agent-0309`. | ADD (P1, top). Fills the gap between Grok 4.1 and 4.5. |
| Grok 4.1 Fast | 2025-11-19 | Launch evaluation | https://spacexsi.com/news/grok-4-1-fast | Distinct fast tier. | ADD (P2, low). |
| **Grok 4 Fast** | 2025-09-19 | Model card PDF | https://data.x.ai/2025-09-19-grok-4-fast-model-card.pdf | Distinct cost-efficient reasoning model. | ADD (P2). |
| **Grok Code Fast 1** | 2025-08-28 (card file dated 2025-08-26) | Model card PDF | https://data.x.ai/2025-08-26-grok-code-fast-1-model-card.pdf | Distinct coding model. | ADD (P2). |
| Grok 4 Heavy | 2025-07-09 | Shared launch | https://spacexsi.com/news/grok-4 | Parallel test-time mode of Grok 4. | SKIP. Note on `grok-4`. |
| Grok 3 mini | 2025-02-19 | Shared launch | https://spacexsi.com/news/grok-3 | Small variant. | SKIP. |
| **Grok 2** | 2024-08-13 | Launch evaluation; open weights 2025-08 | https://spacexsi.com/news/grok-2 (weights: https://huggingface.co/xai-org/grok-2) | Distinct. | ADD (P2). Gives `grok-3` a predecessor. Grok 2 mini as variant. |
| Grok-1.5, Grok-1.5V | 2024-03-28, 2024-04-12 | Launch evaluation | https://spacexsi.com/news/grok-1.5 | Not released as weights or API. | SKIP (low). |
| **Grok-1** | 2024-03-17 (open weights) | Open-weight README with model details | https://github.com/xai-org/grok-1 | Distinct anchor (314B MoE). | ADD (P3). |
| Grok Voice Think Fast 1/2, Grok Voice 1.0–3.0 | 2026 | Launch evaluations | https://spacexsi.com/news/grok-voice-think-fast-2 | Voice models. | Owner decision (voice scope). |

## Zhipu (GLM / Z.ai)

| Model | Release date | Card type | Primary URL | Distinct model or variant? | Recommendation |
|---|---|---|---|---|---|
| GLM-5.3-Flash (and FlashX API) | 2026-08-26 (repo 2026-08-25) | HF card | https://huggingface.co/zai-org/GLM-5.3-Flash | Distinct small tier. | ADD (P1, low). |
| **GLM-5.1** | 2026-04-07 (repo 2026-04-03) | HF card + blog | https://huggingface.co/zai-org/GLM-5.1 (blog https://z.ai/blog/glm-5.1) | Distinct. The GLM-5.2 card compares against it. | ADD (P1, top). |
| GLM-4.7-Flash | 2026-01-19 | HF card | https://huggingface.co/zai-org/GLM-4.7-Flash | Small tier of GLM-4.7. | SKIP (variant). |
| **GLM-4.7** | 2025-12-22 | HF card + blog | https://huggingface.co/zai-org/GLM-4.7 (blog https://z.ai/blog/glm-4.7) | Distinct. Matched benchmark baseline in the GLM-5 report. | ADD (P2, top). |
| GLM-4.6V, GLM-4.5V, GLM-4.1V-Thinking | 2025-06 to 2025-12 | HF cards | https://huggingface.co/zai-org/GLM-4.6V | Vision-language variants. | SKIP (low). |
| GLM-4.5-Air | 2025-07-20 | Shared GLM-4.5 report | https://huggingface.co/zai-org/GLM-4.5-Air | Smaller variant of GLM-4.5. | SKIP. Note on `glm-4-5`. |
| GLM-4-32B-0414 and GLM-Z1-32B-0414 | 2025-04 (repo 2025-04-07) | HF cards | https://huggingface.co/zai-org/GLM-4-32B-0414 | Distinct open base and reasoning pair. | ADD (P2, low). One entry. Gives `glm-4-5` a predecessor. |
| GLM-4-9B / ChatGLM GLM-4 | 2024-06 (repo 2024-06-04) | Technical report | https://arxiv.org/abs/2406.12793 | Distinct anchor. | ADD (P3, low). |
| AutoGLM, CogAgent, GLM-Edge, LongWriter, CodeGeeX4, glm-4-voice | 2024–2025 | HF cards | — | Agents, research, or voice. | SKIP. |

## Moonshot (Kimi)

| Model | Release date | Card type | Primary URL | Distinct model or variant? | Recommendation |
|---|---|---|---|---|---|
| Kimi K2.8 Preview | 2026-09-11 (secondary sources; vendor page gives no date) | Kimi Code model page | https://www.kimi.com/en/help/kimi-code/models | Closed preview behind `kimi-for-coding`. No card. | SKIP. Revisit at stable release. |
| **Kimi K2.7 Code** | 2026-06-12 (repo 2026-06-11) | HF card | https://huggingface.co/moonshotai/Kimi-K2.7-Code | Distinct coding model. | ADD (P1). |
| **Kimi K2.6** | 2026-04-20 (repo 2026-04-14) | HF card | https://huggingface.co/moonshotai/Kimi-K2.6 | Distinct. Card compares against K2 Thinking. | ADD (P1, top). Fills K2.5 → K3. |
| Kimi-Linear-48B-A3B, Kimi-Dev-72B, Moonlight-16B, Kimi-VL | 2025 | HF cards | — | Research, coding-research, or vision models. | SKIP. |
| Kimi-K2-Instruct-0905 | 2025-09-05 | HF card | https://huggingface.co/moonshotai/Kimi-K2-Instruct-0905 | Update of K2. | SKIP. Lifecycle event on K2. |
| **Kimi K2** (Instruct) | 2025-07-11 | HF card + technical report | https://huggingface.co/moonshotai/Kimi-K2-Instruct (report https://arxiv.org/abs/2507.20534) | Distinct open 1T MoE. | ADD (P2, top). Gives `kimi-k2-thinking` a predecessor. |
| Kimi K1.5 | 2025-01-20 | Technical report | https://arxiv.org/abs/2501.12599 | Distinct closed reasoning model. | ADD (P2, low). |

## MiniMax

| Model | Release date | Card type | Primary URL | Distinct model or variant? | Recommendation |
|---|---|---|---|---|---|
| **MiniMax M3.1 Flash** | 2026-10-19 (repo 2026-10-17) | HF card | https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash | Distinct fast tier. M2.5 and M2.7 API traffic routes to it. | ADD (P1). |
| **MiniMax M2.7** | 2026-03-18 (repo 2026-04-09) | HF card | https://huggingface.co/MiniMaxAI/MiniMax-M2.7 | Distinct. | ADD (P1, top). Fills M2.5 → M3. |
| MiniMax M2-her | 2026-01-27 | Model evaluation | — | Role-play variant. | SKIP. |
| **MiniMax M2.1** | 2025-12-22 (repo 2025-12-20) | HF card | https://huggingface.co/MiniMaxAI/MiniMax-M2.1 | Distinct. | ADD (P2). Fills M2 → M2.5. |
| **MiniMax M1** (40K and 80K) | 2025-06-16 | Technical report + HF card | https://arxiv.org/abs/2506.13585 | Distinct open reasoning model. 40K/80K are thinking-budget variants. | ADD (P2). Gives `minimax-m2` a predecessor. |
| MiniMax-Text-01 | 2025-01 (repo 2025-01-12; day unconfirmed) | Technical report + HF card | https://arxiv.org/abs/2501.08313 | Distinct base of M1 (lightning attention). | ADD (P2, low). |
| SynLogic, VTP, H3, Music, Speech | 2025–2026 | HF cards | — | Data, vision, video, audio models. | SKIP. |

## Recommended Batch 4

Order: lineage repair first, then newest and most significant.

1. **DeepSeek-V4.1-Flash** (2026-09-10). New from-scratch model. Its own -1017 update points to the wrong parent today.
2. **Qwen3.7-Max** (2026-05-20). Missing Qwen generation. The Qwen3.8 card compares against it.
3. **Qwen3.8-Flash-Next** (2026-08-26). Qwen4 architecture preview and Qwen4-35B-A3B chart baseline.
4. **Muse Spark** (2026-04-08), **Muse Spark 1.3** (2026-09-02), **Muse Ember 1.0** (2026-11-09). These give all three Muse entries a parent.
5. **Grok 4.20** (2026-03-10, card 2026-04-07). Only carded xAI release missing between 4.1 and 4.5.
6. **GLM-5.1** (2026-04-07) and **GLM-4.7** (2025-12-22). Fill both gaps in the GLM chain.
7. **Kimi K2.6** (2026-04-20) and **Kimi K2.7 Code** (2026-06-12). Fill K2.5 → K3.
8. **MiniMax M2.7** (2026-03-18) and **MiniMax M3.1 Flash** (2026-10-19).
9. **DeepSeek-V4-Flash** (2026-04-24) and **V4-Flash-0731** (2026-07-31). Root of the Flash chain.
10. **Qwen3.6-35B-A3B** (2026-04-16) and **Muse Glimmer 30B** (2026-08-10).
11. **Kimi K2** (2025-07-11), **MiniMax M1** (2025-06-16), **MiniMax M2.1** (2025-12-22). Roots for null predecessors.
12. **Grok 4 Fast** (2025-09-19), **Grok Code Fast 1** (2025-08-28), **Grok 2** (2024-08-13).
13. **Qwen3-Coder-480B** (2025-07-22), **QwQ-32B** (2025-03-06), **Qwen2.5-Max** (2025-01-28), **Qwen3-Max** (2025-09).
14. **DeepSeek-V3.2-Exp** (2025-09-29), **DeepSeek-V2.5** (2024-09-05), **Llama 3.3 70B** (2024-12-06).
15. P3 anchors: Llama 3 70B, Llama 2 70B, Grok-1, DeepSeek-V2, Qwen2.5-72B, Qwen2-72B, GLM-4-9B.
16. Low: Muse Spark 1.1/1.2, Qwen3.7-Plus, Qwen3.6-Plus, Qwen3-Coder-Next, Qwen3-Next-80B, GLM-5.3-Flash,
    GLM-4-32B-0414, Grok 4.1 Fast, Grok 4.3, Kimi K1.5, MiniMax-Text-01, DeepSeek-V3.2-Speciale, DeepSeek-Coder-V2, Llama 3.2.

ADD counts: DeepSeek 8, Qwen 13, Meta 10, xAI 6 (+1 conditional: Grok 4.3), Zhipu 5, Moonshot 4, MiniMax 5. Total 51 (+1).

Owner decisions before Batch 4:

- **Muse Spark Open parent.** Earlier log: "derives from Muse Spark (August 2026)", which is Spark 1.2. The launch post says only
  "the open-weight version of Muse Spark". Choose `muse-spark-1-2`, `muse-spark-1-3`, or keep `null`.
- **Qwen4-35B-A3B parent.** Option A: Qwen3.8-Flash-Next (vendor chart baseline, same architecture line). Option B: Qwen3.6-35B-A3B
  (same size line). Today it is `qwen3-235b-a22b`, which skips three generations.
- **API-only tiers without a card** (Qwen3.6-Plus, Qwen3.7-Plus, Grok 4.3): add as announcement-card, or skip.
- **Snapshot entries** (DeepSeek-V4-Flash-0731, V3-0324, V3.1-Terminus, Qwen3-2507, Kimi K2-0905): own entry or lifecycle event.
- **Voice scope** (Grok Voice, Qwen3-Omni, glm-4-voice): same open decision as Batch 3.

## Lineage problems in the current catalog

| Entry | Current `predecessorId` | Problem | Fix |
|---|---|---|---|
| `deepseek-v4-1-flash-1017` | `deepseek-v4-pro-0813` | Card: "a minor update to DeepSeek-V4.1-Flash". Pro is a different tier. | `deepseek-v4-1-flash` |
| `qwen4-35b-a3b` | `qwen3-235b-a22b` | Skips Qwen3.5, 3.6, 3.8. Its chart baseline is Qwen3.8-Flash-Next. | Owner decision (see above) |
| `qwen3-8-2-4t-a95b` | `qwen3-5-397b-a17b` | Card compares Qwen3.7-Max. Card text names Qwen3.6. | `qwen3-7-max` |
| `qwen3-5-397b-a17b` | `qwen3-235b-a22b` | Qwen3-Max (2025-09) is the closed flagship in between. | Keep, or `qwen3-max` after it is added |
| `glm-5` | `glm-4-6` | GLM-4.7 (2025-12-22) is in between. It is the GLM-5 report baseline. | `glm-4-7` |
| `glm-5-2` | `glm-5` | GLM-5.1 (2026-04-07) is in between. The GLM-5.2 card names it. | `glm-5-1` |
| `kimi-k3` | `kimi-k2-5` | K2.6 and K2.7 Code are in between. | `kimi-k2-6` (K2.7 Code as a coding branch) |
| `minimax-m3` | `minimax-m2-5` | M2.7 (2026-03-18) is in between. | `minimax-m2-7` |
| `minimax-m2-5` | `minimax-m2` | M2.1 (2025-12-22) is in between. | `minimax-m2-1` |
| `grok-4-5` | `grok-4-1` | Grok 4.20 (card) and Grok 4.3 are in between. The 4.5 card compares against Grok 4.3. | `grok-4-20` (or `grok-4-3` if added) |
| `muse-ember-1-1` | `null` | The launch post names Muse Ember 1.0 as baseline. | `muse-ember` |
| `muse-wonder` | `null` | The launch post compares against Muse Spark 1.3. | `muse-spark-1-3` |
| `kimi-k2-thinking`, `minimax-m2`, `grok-3`, `glm-4-5`, `deepseek-v3`, `qwen3-235b-a22b`, `llama-3-1-405b-instruct` | `null` | Roots with a known parent. | `kimi-k2`, `minimax-m1`, `grok-2`, `glm-4-32b-0414`, `deepseek-v2-5`, `qwen2-5-max`, `llama-3-70b-instruct` |

Family IDs: `muse-wonder` and `muse-spark-open` use `meta-muse`, and `muse-ember-1-1` uses `muse-ember`. Decide whether Ember is
its own family before you add Muse Spark and Ember 1.0.

## Source changes

- `grok-3` `primaryUrl` `https://x.ai/news/grok-3` now redirects to `https://spacexsi.com/news/grok-3`. Update it to the final URL.
  All `x.ai/news/*` secondary URLs on `grok-3`, `grok-4`, `grok-4-1`, and `grok-4-7` also redirect to `spacexsi.com/news/*`.
- `llama-4-maverick` and `llama-4-scout` secondary URL `ai.meta.com/resources/models-and-libraries/llama-downloads/` now
  redirects (4 hops) to the `dev.meta.ai` home page. The cited content is gone. Replace or remove it.
- `muse-wonder` secondary URL `research.meta.ai/blog/introducing-muse-wonder` redirects to `research.meta.ai/blog/muse-wonder`.
- `minimax-m4` secondary URL `platform.minimax.io/docs/guides/text-m3-function-call.md` redirects to the general
  `text-generation.md#tool-calling` page. Check that the cited text is still there.
- `docs.x.ai` redirects (301) to `docs.grok.com`. Use `docs.grok.com` for new xAI API citations.
- `THUDM` on Hugging Face returns no models. Use `zai-org` only.
- qwen.ai blog posts load by script only. Use the `QwenLM` GitHub news, Model Studio snapshot IDs, or Hugging Face cards
  for dates. The Alibaba Cloud Community copies (for example 603154, dated 2026-05-21) are reposts, not the first publication.
- DeepSeek-V4-Flash-0731 has no DeepSeek news page. Only the repository date (2026-07-31) is available.

## Benchmark-version traps

- **Versioned agent benchmarks.** The DeepSeek V4.x cards report Terminal-Bench 2.1, 3.0, and 4.0 and DeepSWE v1.1 side by side.
  Keep the version in each metric name. Do not merge them with older Terminal-Bench 2.0 scores in the catalog.
  The catalog already has inconsistent names: 5 unversioned `Terminal-Bench`, plus `Terminal Bench 2.1`, `Terminal-bench`,
  and `Terminal-bench 2.0`. Normalize these before Batch 4 adds more Terminal-Bench rows.
- **Effort and harness.** V4-Flash-0731 code-agent scores use the DeepSeek Harness minimal mode at `max` effort. Qwen charts often
  do not disclose effort. Record "Effort Undisclosed".
- **Third-party indexes in vendor posts.** Muse Ember 1.1 plots Artificial Analysis Intelligence Index v5.0.2. This is not a
  vendor benchmark score and not a Kvasir score. Do not store it as a vendor-reported benchmark.
- **Shared cards and configurations.** The Muse Wonder chart uses Muse Wonder Full. Grok 4.20 has reasoning, non-reasoning, and
  multi-agent IDs. MiniMax M1 has 40K and 80K thinking budgets. Store each score with its configuration.
- **Snapshot changes modality.** `qwen3.7-max-2026-06-08` adds vision to a text-only launch model. Match scores to the snapshot.
- **Context tiers.** Kimi K3 is 1M tokens only on Pro and above; `k3-256k` is 262,144. Do not copy the Kimi Code plan limit as the model limit.
- **Date traps.** Grok 4.20 card date (2026-04-07) is not the release date (2026-03-10). Muse Spark 1.2 launched 2026-08-05,
  not 2026-08-20. Hugging Face repo dates can be before release (Kimi K3 repo 2026-06-13, release 2026-07-16) or after it (MiniMax M2.7).
- **Safety caveat.** Meta disclosed a third-party cybersecurity test misconfiguration on Muse Spark 1.1 (blog, 2026-08-14).
  Cite it in the Spark 1.1 safety notes.
