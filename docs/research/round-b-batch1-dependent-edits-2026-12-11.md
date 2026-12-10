# Round B1 dependent catalog edits

Verified on 2026-12-11 UTC. Apply these replacements after adding the 15 proposed entries. The dates show the parent release followed by the existing entry’s release.

## GPT-6.1 Sol

Set `predecessorId` to `gpt-6-sol` (2026-09-22 → 2026-09-29). Replace `deltaFromPredecessor` with these lines.

- AutomationBench 1.0.6 improved by 4.8 percentage points at medium effort.
- At low effort, the factual-error rate fell from 11.4% to 7.7% in OpenAI’s difficult-conversation evaluation.
- Standard cached input fell from $0.20 to $0.10 per million tokens.

[GPT-6.1 Sol launch and matched-effort evaluations](https://openai.com/index/introducing-gpt-6-1-sol/) · [GPT-6.1 Sol system card addendum](https://deploymentsafety.openai.com/gpt-6-1-sol/gpt-6-1-sol.pdf) · [GPT-6 Sol API specifications](https://developers.openai.com/api/docs/models/gpt-6-sol) · [GPT-6.1 Sol API specifications](https://developers.openai.com/api/docs/models/gpt-6.1-sol)

## GPT-6 Astra

Set `predecessorId` to `gpt-5-6-sol` (2026-06-26 → 2026-09-03). Replace `deltaFromPredecessor` with these lines.

- The API context and maximum output stayed at 1,050,000 and 128,000 tokens.
- The API retained max effort and no longer offered the none setting.
- Terminal-Bench 4.0 rose from 37.3% to 57.9% in OpenAI’s launch comparison. The table compares each model’s reported run.

This link connects successive flagship releases in the catalog. The GPT-6 family launches separate Astra and Sol tiers.

[GPT-6 Astra launch and comparison](https://openai.com/index/gpt-6-astra/) · [GPT-6 Astra API specifications](https://developers.openai.com/api/docs/models/gpt-6-astra) · [GPT-5.6 Sol API specifications](https://developers.openai.com/api/docs/models/gpt-5.6-sol)

## Claude Sonnet 5.5

Set `predecessorId` to `claude-sonnet-5` (2026-06-30 → 2026-09-28). Replace `deltaFromPredecessor` with these lines.

- At max effort, SWE-bench Pro rose from 63.2% to 81.3%.
- At max effort without tools, Humanity’s Last Exam rose from 43.1% to 56.9%.
- At max effort, OSWorld 2.1 offline partial credit rose from 57.0% to 80.1%.

[Sonnet 5.5 system card, Table 8.1.A and section 8.13.3](https://assets.claude.com/870c8f525702625d2c62fc6dd04c857e3250bec1.pdf) · [Sonnet 5.5 launch](https://www.anthropic.com/claude-sonnet-5-5)

## Claude Sonnet 4.6

Set `predecessorId` to `claude-sonnet-4-5` (2025-09-29 → 2026-02-17). Replace `deltaFromPredecessor` with these lines.

- The standard Claude API context grew from 200,000 tokens to 1 million. Maximum output grew from 64,000 to 128,000 tokens.
- Sonnet 4.6 introduced adaptive thinking and named effort levels. Sonnet 4.5 used an optional manual thinking budget.
- Anthropic reports 79.6% on SWE-bench Verified at max effort, compared with Sonnet 4.5’s 77.2% with a 200,000-token thinking budget.
- Anthropic reports 72.5% on OSWorld-Verified at max effort, compared with its reported 61.4% for Sonnet 4.5.

[Sonnet 4.6 system card, Table 2.1.A](https://assets.claude.com/bbd8ef16d70b7a1665f14f306ee88b53f686aa75.pdf) · [Sonnet 4.6 launch](https://www.anthropic.com/news/claude-sonnet-4-6) · [Sonnet 4.6 API specifications](https://platform.claude.com/docs/en/models/sonnet-4-6/overview) · [Sonnet 4.5 launch and evaluation conditions](https://www.anthropic.com/news/claude-sonnet-4-5) · [Claude API model table](https://platform.claude.com/docs/en/about-claude/models/overview)

## Claude Fable 5.1

Set `predecessorId` to `claude-fable-5` (2026-06-09 → 2026-09-01). Replace `deltaFromPredecessor` with these lines.

- Terminal-Bench 4.0 rose from 42.0% to 55.8% in Anthropic’s Fable comparison with production safeguards.
- OSWorld 2.0 offline partial credit rose from 72.9% to 77.9% in Anthropic’s matched rerun on the August task set.
- Standard API input and output prices stayed at $10 and $50 per million tokens. Cache reads cost 75% less.

[Fable 5.1 launch comparison, evaluation notes, and pricing](https://www.anthropic.com/claude-fable-and-mythos-5-1) · [Fable 5.1 system card, Table 8.1.A and section 8.14.3](https://assets.claude.com/0339e6a7c5c7b87f5c07798616dc32c215d14235.pdf)

## Gemini 4 Argon

Set `predecessorId` to `gemini-3-1-pro` (2026-02-19 → 2026-09-30). Replace `deltaFromPredecessor` with these lines.

- Gemini 3.1 Pro documents separate input and output limits. Argon introduces a combined input-output budget and optional long decode.
- Google reports improvements on its multilingual and multimodal content safety evaluations and fewer unjustified refusals.

This link follows the higher-capability Gemini releases. Google identifies Gemini 3.7 Flash as the immediate base of the separate Gemini 3.8 Flash entry.

[Gemini 4 Argon Model Card](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-4-Argon-Model-Card.pdf) · [Argon direct comparison with Gemini 3.1 Pro](https://deepmind.google/models/model-cards/gemini-4-argon/) · [Gemini 4 Argon API specifications](https://ai.google.dev/gemini-api/docs/models/gemini-4-argon) · [Gemini 3.1 Pro Preview API specifications](https://ai.google.dev/gemini-api/docs/models/gemini-3.1-pro-preview) · [Gemini 4 Argon limited release](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/)

## Grok 4.7

Set `predecessorId` to `grok-4-6` (2026-08-12 → 2026-09-21). Replace `deltaFromPredecessor` with these lines.

- DeepSWE v1.1 rose from 65.2% to 71.0% at High effort with the same mini-SWE-agent harness.
- Grok 4.7 uses a larger base model and a longer reinforcement-learning run. The API context stayed at 500,000 tokens.
- The launch reports the same standard API prices of $2 input and $6 output per million tokens.

[Grok 4.7 Model Card, section 2.2](https://media.x.ai/v1/website/card4p7-3a96f40b.pdf) · [Grok 4.7 launch and price comparison](https://spacexsi.com/news/grok-4-7) · [Grok 4.6 API specifications](https://docs.grok.com/developers/models/grok-4.6)

## DeepSeek-V4-Pro-0813

Set `predecessorId` to `deepseek-v4-pro` (2026-04-24 → 2026-08-13). Replace `deltaFromPredecessor` with these lines.

- The 0813 general release superseded the preview and added the DSpark speculative decoding module to the preview structure.
- The thinking-mode effort scale adds Low below High and Max. The hosted model ID stayed the same.
- Terminal-Bench 2.1 rose from 72.1% to 87.9% in DeepSeek’s comparison. DeepSeek used its minimal harness at Max effort for 0813.

[DeepSeek-V4-Pro-0813 Model Card](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813) · [0813 comparison and settings](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813/raw/main/README.md) · [0813 release and API naming](https://api-docs.deepseek.com/news/news260813/) · [Preview reasoning modes](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro/raw/main/README.md)

## Qwen4-Max

Set `predecessorId` to `qwen3-8-2-4t-a95b` (2026-08-12 → 2026-11-16). Replace `deltaFromPredecessor` with these lines.

- Qwen4-Max adds native image and video to the text input of the Qwen3.8 downloadable checkpoint. The managed Qwen3.8-Max service already supported visual input.
- Qwen4-Max offers a one-million-token context by default. Qwen3.8 weights support 262,144 tokens natively and 1,010,000 with context extension.
- The Qwen3.8 flagship checkpoint has downloadable weights. Qwen4-Max is available through hosted services.

This is a flagship comparison. Qwen names the off-catalog Qwen3.8-Flash-Next as an architectural precursor and compares Qwen4-Max with the hosted Qwen3.8-Max in benchmarks.

[Qwen4-Max release and availability notice](https://github.com/AlibabaCloud-Official/Qwen4/discussions/1) · [Qwen4-Max Model Studio reference](https://www.alibabacloud.com/help/en/model-studio/qwen4-max) · [Qwen3.8 downloadable checkpoint scope and limits](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B/raw/main/README.md) · [Managed Qwen3.8-Max reference](https://www.qwencloud.com/models/qwen3.8-max) · [Qwen4 architecture lineage](https://github.com/QwenLM/Qwen4)

## Kimi K3.1 Pro

Set `predecessorId` to `kimi-k3` (2026-07-16 → 2026-10-24). Replace `deltaFromPredecessor` with these lines.

- Kimi K3.1 Pro uses Kimi K3 as its base and adds joint reinforcement learning across hundreds of domains.
- In the architecture diagram, gated sparse attention layers replace K3’s full-attention layers. The context stays at 1,048,576 tokens.
- Moonshot’s cards report 2.8 trillion total parameters and 104 billion active for both models.

[Kimi K3.1 Pro Model Card, model summary and architecture note](https://huggingface.co/moonshotai/Kimi-K3.1-Pro/raw/main/README.md) · [Kimi K3 Model Card, model summary](https://huggingface.co/moonshotai/Kimi-K3/raw/main/README.md)

## MiniMax M4

Set `predecessorId` to `minimax-m3` (2026-06-01 → 2026-12-03). Replace `deltaFromPredecessor` with these lines.

- Published total parameters rose from about 428 billion to 2.74 trillion. Active parameters rose from about 23 billion to 66 billion.
- Both models document one-million-token context and native image and video input.
- MiniMax’s API guide exposes five named M4 reasoning efforts. The M3 card documents enabled, adaptive, and disabled thinking modes.

M3.1 Flash is an intervening off-catalog release. This comparison connects M3 and M4 within the catalog.

[MiniMax M4 technical report](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M4/8ec83a291b93a335f62850d78fb46895af75c4b7/docs/MiniMax_M4_Technical_Report.pdf) · [MiniMax M4 release article](https://www.minimax.io/blog/m4) · [MiniMax M3 Model Card](https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/main/README.md) · [MiniMax API reasoning documentation](https://platform.minimax.io/docs/guides/text-generation) · [MiniMax M3.1 Flash release](https://www.minimax.io/blog/minimax-m31f)

## GLM-5.3

Set `predecessorId` to `glm-5-2` (2026-06-16 → 2026-08-14). Replace `deltaFromPredecessor` with these lines.

- GLM-5.3 uses the same base as GLM-5.2. Zhipu attributes the gains to post-training.
- DeepSWE v1.1 rose from 46.2% to 66.9% in Zhipu’s GLM-5.3 card. The card documents a six-hour mini-SWE-agent run for GLM-5.3.
- Terminal-Bench 3.0 rose from 4.6% to 28.3% in the card comparison. GLM-5.3 ran at max effort with Claude Code.

[GLM-5.3 Model Card and evaluation footnotes](https://huggingface.co/zai-org/GLM-5.3/raw/main/README.md) · [GLM-5.2 Model Card](https://huggingface.co/zai-org/GLM-5.2/raw/main/README.md)

