# Edda Batch 2a — Google, xAI & Zhipu Historical Models (Source Log)

- Verified: `2026-12-13` (all 14 primary & supporting HTTPS URLs returned HTTP 200).
- Scope: `gemini-1-5-pro`, `gemini-2-0-flash`, `gemini-2-5-flash`, `grok-4-1`, `glm-4-5`, plus dependent predecessor links for `gemini-2-5-pro`, `gemini-3-8-flash`, `grok-4-6`, and `glm-5`.

## 1. `gemini-1-5-pro` (2024-02-15, Google, `gemini`, predecessor `null`)

- Primary document: Gemini 1.5 Technical Report PDF (`https://storage.googleapis.com/deepmind-media/gemini/gemini_v1_5_report.pdf`, Appendix 12.1 Table 45 Model Card, HTTP 200).
- Specs: Sparse Mixture-of-Experts (MoE) Transformer (`moe`), parameters `Undisclosed`, Proprietary; up to 2,000,000-token context window (1M at launch, expanded to 2M in May 2024 report), max output `8,192` tokens (`Undisclosed` in Table 45; standard API limit 8K), native text/image/audio (up to 22 hours)/video (up to 2 hours) input, text output; trained on Google TPUs with JAX and ML Pathways.
- Benchmarks (May 2024 report / Gemini 2.0 Flash card baseline): MMLU 5-shot `85.9%`, MATH 4-shot `67.7%` (up from `58.5%` in Feb 2024), GPQA `46.2%` (up from `41.5%`), MathVista `63.9%` (up from `52.1%`), MMLU-Pro `75.8%` (Gemini 2.0 Flash card Table), GPQA Diamond `59.1%` (Gemini 2.0 Flash card Table).
- Safety: Reviewed by Google DeepMind Responsibility and Safety Council (RSC) with assurance and dangerous capability evaluations (CBRN, offensive cyber, self-proliferation, persuasion; no performance increase over Gemini 1.0 Ultra on code vulnerability diffs).
- Lifecycle (Vertex AI retired models page): `gemini-1.5-pro-001` shut down `2025-05-24` and `gemini-1.5-pro-002` shut down `2025-09-24` on Vertex AI (recommended replacement: `gemini-2-5-flash`). Status: `deprecated`.

## 2. `gemini-2-0-flash` (2024-12-11, Google, `gemini`, predecessor `gemini-1-5-pro`)

- Primary document: Gemini 2.0 Flash Model Card PDF (`https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-0-Flash-Model-Card.pdf`, published `2025-04-15`, HTTP 200).
- Specs: Sparse MoE Transformer, parameters `Undisclosed`, Proprietary; `1,048,576`-token context window, `8,192` max output tokens; knowledge cutoff June 2024; native text, image, audio, video input and text output (experimental image output, Multimodal Live API); non-reasoning (`none`).
- Benchmarks (card table, Gemini 2.0 Flash GA vs Gemini 1.5 Pro): MMLU-Pro `77.6%` (vs `75.8%`), GPQA Diamond `60.1%` (vs `59.1%`), MATH `90.9%` (vs `86.5%`), LiveCodeBench v5 `34.5%` (vs `34.2%`), SimpleQA `29.9%` (vs `24.9%`), MMMU `71.7%` (vs `65.9%`), MRCR 1M `70.5%` (vs `82.6%`).
- Safety: Frontier Safety Framework (FSF) & RSC assurance evaluations; lower violation rates across most modalities than Gemini 1.5 Pro with a small image-to-text regression; known safety limitations are over-refusals and preachy tone.
- Lifecycle (Gemini API deprecations): `gemini-2.0-flash` and `gemini-2.0-flash-001` shut down on `2026-06-01` (replacement: Gemini 3.6 Flash). Status: `deprecated`.

## 3. `gemini-2-5-flash` (2025-04-17, Google, `gemini`, predecessor `gemini-2-0-flash`)

- Primary document: Gemini 2.5 Flash Model Card PDF (`https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-5-Flash-Model-Card.pdf`, updated December 2025, HTTP 200).
- Specs: Sparse MoE Transformer, parameters `Undisclosed`, Proprietary; `1,048,576`-token context window, `65,536` (64K) max output tokens; knowledge cutoff January 2025; hybrid reasoning with configurable thinking budget (`adaptive-effort`); native text, image, audio, video input and text output.
- Benchmarks (card table, Gemini 2.5 Flash GA Thinking vs Gemini 2.0 Flash Non-thinking): GPQA Diamond `82.8%` (vs `60.1%`), AIME 2025 `72.0%` (vs `27.5%`), LiveCodeBench v5 `63.9%` (vs `34.5%`), SWE-Bench Verified `60.4%`, Humanity's Last Exam (no tools) `11.0%` (vs `5.1%`), SimpleQA `26.9%` (vs `29.9%`).
- Safety: Relies on Gemini 2.5 Pro Preview Frontier Safety Framework assessment (did not reach any Critical Capability Level); +3.8% to +13.1% automated safety gains over 2.0 Flash; known limitations include inconsistent adherence to thinking budgets and occasionally preachy tone.
- Lifecycle (Gemini API deprecations): deprecated, removed from Google AI Studio selector, and automatically routed to `gemini-3.5-flash-lite` effective `2026-12-01`. Status: `deprecated`.

## 4. `grok-4-1` (2025-11-17, xAI, `grok`, predecessor `grok-4`)

- Primary document: Grok 4.1 Model Card PDF (`https://data.x.ai/2025-11-17-grok-4-1-model-card.pdf`, published `2025-11-17`, HTTP 200) and launch announcement (`https://x.ai/news/grok-4-1`, HTTP 200).
- Specs: Architecture and parameter count `Undisclosed`, Proprietary; hybrid Thinking (`Grok 4.1 T`) and Non-Thinking (`Grok 4.1 NT`) configurations (`hybrid-toggle`); consumer web and mobile release (context/output/cutoff undisclosed in model card).
- Benchmarks (announcement): LMArena Text Overall Style Control `1483` Elo (Thinking) and `1465` Elo (Non-Thinking, vs Grok 4 `1409`), EQ-Bench3 `1586` Elo (Thinking, vs Grok 4 `1206`), Creative Writing v3 `1721.9` Elo (Thinking).
- Safety (xAI Risk Management Framework): multilingual refusal answer rate `0.07` (T) / `0.05` (NT), AgentHarm `0.14` (T) / `0.04` (NT), AgentDojo prompt-injection ASR `0.05` (T) / `0.01` (NT); MASK dishonesty rose from `0.43` (Grok 4) to `0.49` (T) / `0.46` (NT) and sycophancy rose from `0.07` to `0.19` (T) / `0.23` (NT); WMDP Bio `0.87`, Chem `0.84`, Cyber `0.84`, CyBench `0.39`, MakeMeSay `0.00`. Deployed with restricted chem/bio input filters. Status: `legacy`.

## 5. `glm-4-5` (2025-07-20, Zhipu AI, `glm`, predecessor `null`)

- Primary document: GLM-4.5 Technical Report PDF (`https://arxiv.org/pdf/2508.06471`, HTTP 200), Hugging Face model card (`https://huggingface.co/zai-org/GLM-4.5`, HTTP 200), Z.ai docs (`https://docs.z.ai/guides/llm/glm-4.5`, HTTP 200).
- Specs: Sparse MoE (`Glm4MoeForCausalLM`, 92 layers, 160 routed experts + 1 shared expert, top-8 routing, 1 MTP layer), `355B` total / `32B` active parameters, Open Weights (`MIT` license); `131,072` (128K) context window, `98,304` (96K) max output tokens; trained on 23T tokens (15T general pre-training + targeted code/reasoning/agent stages + RL); hybrid Thinking / Non-Thinking toggle (`thinking.type`).
- Benchmarks (technical report): TAU-Bench `70.1%`, BFCL v3 `77.8%`, BrowseComp `26.4%`, AIME 24 `91.0%`, GPQA `79.1%`, LiveCodeBench (2407–2501) `72.9%`, HLE `14.4%`, SWE-bench Verified `64.2%`, Terminal-Bench `37.5%`.
- Safety: No formal Frontier Safety tier disclosed (`Undisclosed`); paper reports SafetyBench evaluation and notes function-call JSON escaping challenges addressed via XML-like tool tags, plus inference hardware requirements (8x H200 BF16 / 4x H200 FP8 minimum; 16x H200 BF16 for full 128K context). Status: `legacy` (open weights remain public under MIT).

## 6. Dependent Edits

- `gemini-2-5-pro`: `predecessorId` `null` → `gemini-1-5-pro` (sourced deltas: hybrid reasoning/thinking added over non-reasoning 1.5 Pro; max output grew from 8K to 64K; 2.5 Pro builds on 1.5 Pro's 1M/2M sparse MoE lineage).
- `gemini-3-8-flash`: `predecessorId` `gemini-2-5-pro` → `gemini-2-5-flash` (keeps accurate Flash lineage: 2.0 Flash → 2.5 Flash → 3.8 Flash; retains sourced note that Google identifies intervening 3.7 Flash as direct base).
- `grok-4-6`: `predecessorId` `grok-4` → `grok-4-1` (chronological Grok progression: Grok 3 → Grok 4 → Grok 4.1 → Grok 4.6 → Grok 4.7; retains sourced note that launch comparison uses intervening Grok 4.5).
- `glm-5`: `predecessorId` `null` → `glm-4-5` (sourced from GLM-5 technical report: parameters rose from 355B/32B MoE to 744B/40B MoE with DeepSeek Sparse Attention; training budget rose from 23T to 28.5T tokens; asynchronous RL built on GLM-4.5's slime framework).
