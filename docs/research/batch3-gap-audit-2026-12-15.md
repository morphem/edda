# Batch 3 gap audit: OpenAI, Google Gemini, Anthropic Claude (2026-12-15)

This audit lists models that have an official vendor card or announcement but are not in
`src/data/models.json`. The audit does not change data or code.

## Method

- Catalog state: 21 OpenAI, 13 Google, 21 Anthropic entries on 2026-12-15.
- OpenAI: the full slug list comes from `https://deploymentsafety.openai.com/sitemap.xml`.
  The hub home page shows only the 8 newest cards. Older cards come from `openai.com/index/` and `cdn.openai.com`.
- Google: the full list comes from `https://deepmind.google/models/model-cards/` (60 cards, 34 Gemini).
- Anthropic: the full list comes from `https://www.anthropic.com/system-cards` (23 cards) and
  `https://platform.claude.com/docs/en/about-claude/models/overview`.
- All dates come from the card page, the card PDF, or the vendor announcement. "Card date" means that
  the launch date is not separately confirmed. "Unconfirmed" means that no vendor source was found.
- Scope rule used below: text or multimodal LLMs are in scope. Image, video, and speech-to-text models
  are out of scope. Voice (realtime speech-to-speech) models are an owner decision.
- Priority: P1 = released in 2026. P2 = 2024–2025. P3 = before 2024.

## OpenAI

| Model | Release date | Card type | Primary URL | Distinct model or variant? | Recommendation |
|---|---|---|---|---|---|
| GPT-6.2 in ChatGPT ("GPT-6.2 (November 23)") | 2026-11-23 | System card | https://deploymentsafety.openai.com/gpt-6-2-chatgpt | Chat-tab version of GPT-6.2 for Plus and Pro. No API ID found. | ADD (P1, variant). The card states High in AI Self-Improvement. No other OpenAI card in the catalog states this. Owner may prefer a lifecycle note on `gpt-6-2-sol`. |
| GPT-6 Cyber | 2026-11-05 | System card | https://deploymentsafety.openai.com/gpt-6-cyber/gpt-6-cyber.pdf | Cyber post-trained variant of GPT-6 Astra. Access only through Daybreak Red. | ADD (P1). Own card and own evaluations (ExploitGym, SEC-Bench Pro). Mark as restricted access. |
| GPT-Rosalind-6 | 2026-10-30 | System card addendum | https://deploymentsafety.openai.com/gpt-rosalind-6/gpt-rosalind-6.pdf | Card says it "uses the same weights as GPT-6 Astra". | SKIP. Same weights. Add a note to `gpt-6-astra`. |
| GPT-6 Luna, October 29 update | 2026-10-29 | Addendum | https://deploymentsafety.openai.com/gpt-6-luna-october-28-2026-addendum | Snapshot of GPT-6 Luna. | SKIP. Already the `gpt-6-luna` primary source. |
| GPT-Live-1.1, GPT-Live-1.1 Quip, GPT-Live-1.1 API | 2026-10-15 | System card | https://deploymentsafety.openai.com/gpt-live-1-1/gpt-live-1-1.pdf | Distinct full-duplex voice models. Successors of GPT-Live-1 and GPT-Live-1 mini. | ADD only if the owner puts voice models in scope (P1, low). |
| GPT-6 Sol and GPT-6 Luna, October 2026 update | 2026-10-07 (card date) | System card update | https://deploymentsafety.openai.com/gpt-6-october/gpt-6-october.pdf | ChatGPT snapshots of GPT-6 Sol and Luna. | SKIP. Lifecycle note on `gpt-6-sol` and `gpt-6-luna`. |
| GPT-5.6 August update | 2026-08-06 | System card update | https://deploymentsafety.openai.com/gpt-5-6-august-update/gpt-5-6-august-update.pdf | August snapshots of GPT-5.6 Sol and Luna. | SKIP. Lifecycle note. |
| GPT-Live-1, GPT-Live-1 mini | 2026-07-08 | System card | https://deploymentsafety.openai.com/gpt-live/gpt-live.pdf | Distinct voice models. | ADD only with GPT-Live-1.1 (voice scope decision). |
| **GPT-5.6 Terra** | 2026-06-26 (limited preview card); general availability 2026-07-09 | Shared GPT-5.6 system card | https://deploymentsafety.openai.com/gpt-5-6/gpt-5-6.pdf | Distinct middle tier. API ID `gpt-5.6-terra`. 1,050,000 context, 128K output, cutoff 2026-02-16 (https://developers.openai.com/api/docs/models/gpt-5.6-terra). | ADD (P1, top). Gives `gpt-6-1-terra` a predecessor. Today that field is `null`. |
| GPT-5.6 Cyber | Unconfirmed | API model page only | https://developers.openai.com/api/docs/models/gpt-5.6-cyber | Variant built on GPT-5.6 Sol. | SKIP. No own card found. |
| GPT-Rosalind-5.5 | 2026-06-03 | System card | https://deploymentsafety.openai.com/gpt-rosalind-5-5/gpt-rosalind-5-5.pdf | "Incrementally trained from GPT-5.5". Research preview, trusted access only. | SKIP (domain variant). Optional later. |
| **GPT-5.5 Instant** | 2026-05-05 (card date) | System card | https://deploymentsafety.openai.com/gpt-5-5-instant/gpt-5-5-instant.pdf | Distinct Instant model, `gpt-5.5-instant`. First Instant model treated as High in Cyber and Bio. | ADD (P1). |
| **GPT-5.4 mini** | 2026-03-17 | Appendix in GPT-5.4 Thinking system card | https://deploymentsafety.openai.com/gpt-5-4-thinking/appendix-gpt-5.4-mini | Distinct small model. Launch: https://openai.com/index/introducing-gpt-5-4-mini-and-nano/ | ADD (P1). |
| GPT-5.4 nano | 2026-03-17 | Announcement only | https://openai.com/index/introducing-gpt-5-4-mini-and-nano/ | Distinct API-only model. The mini appendix does not cover nano. | ADD (P1, low). Use announcement card type, as for `gpt-4-1`. |
| **GPT-5.3 Instant** | 2026-03-02 (card date) | System card | https://deploymentsafety.openai.com/gpt-5-3-instant/gpt-5-3-instant.pdf | Distinct Instant model. Baseline for GPT-5.5 Instant. | ADD (P1). |
| **GPT-5.3-Codex** | 2026-02-05 | System card | https://deploymentsafety.openai.com/gpt-5-3-codex/gpt-5-3-codex.pdf | Distinct agentic coding model. "First launch we are treating as High capability in the Cybersecurity domain". | ADD (P1). |
| GPT-5.2-Codex | 2025-12-18 | Addendum to GPT-5.2 card | https://cdn.openai.com/pdf/ac7c37ae-7f4c-4442-b741-2eabdeaf77e0/oai_5_2_Codex.pdf | Coding-optimized version of GPT-5.2. | ADD (P2). |
| GPT-5.1-Codex-Max | 2025-11-18 | System card | https://cdn.openai.com/pdf/2a7d98b1-57e5-4147-8d0e-683894d782ae/5p1_codex_max_card_03.pdf | Distinct. First model trained for compaction across context windows. | ADD (P2). |
| GPT-5-Codex-Mini | 2025-11-07 | Release note only | https://help.openai.com/en/articles/9624314-model-release-notes | Small Codex variant. | SKIP. No card. |
| GPT-5 sensitive conversations | 2025-10-27 | Addendum | https://deploymentsafety.openai.com/gpt-5-sensitive-conversations | Snapshot update of GPT-5. | SKIP. Lifecycle note on `gpt-5`. |
| GPT-5-Codex | 2025-09-15 | Addendum to GPT-5 card | https://cdn.openai.com/pdf/97cc5669-7a25-4e63-b15f-5fd5bdc4d149/gpt-5-codex-system-card.pdf | Coding variant of GPT-5. | ADD (P2). |
| gpt-oss-20b | 2025-08-05 | Shared model card with gpt-oss-120b | https://cdn.openai.com/pdf/419b6906-9da6-406c-a19d-1bb078ac7637/oai_gpt-oss_model_card.pdf | Distinct open weights (3.6B active parameters per token). | ADD (P2). |
| ChatGPT agent | 2025-07-17 | System card | https://deploymentsafety.openai.com/chatgpt-agent | Product and agent system, not a model release. | SKIP. |
| OpenAI o3-pro | 2025-06-10 | Release note only | https://help.openai.com/en/articles/9624314-model-release-notes | Higher-compute mode of o3. | SKIP. |
| codex-1 (Codex addendum) | 2025-05-16 | Addendum to o3 and o4-mini card | https://openai.com/index/o3-o4-mini-codex-system-card-addendum/ | Version of o3 for Codex. | SKIP (low value). |
| Deep research | 2025-02-25 | System card | https://cdn.openai.com/deep-research-system-card.pdf | Agent built on o3. | SKIP. |
| **OpenAI o3-mini** | 2025-01-31 | System card | https://cdn.openai.com/o3-mini-system-card-feb10.pdf | Distinct reasoning model. | ADD (P2). |
| OpenAI o1-mini | 2024-09-12 | Shared o1 (preview) system card | https://cdn.openai.com/o1-preview-system-card-20240917.pdf | Distinct small reasoning model. | ADD (P2). |
| OpenAI o1-preview | 2024-09-12 | Same card | https://cdn.openai.com/o1-preview-system-card-20240917.pdf | Early version of o1. | SKIP. Lifecycle note on `openai-o1`. |
| **GPT-4o mini** | 2024-07-18 | Announcement only | https://openai.com/index/gpt-4o-mini-advancing-cost-efficient-intelligence/ | Distinct small model. | ADD (P2, announcement card). |
| GPT-4V(ision) | 2023-09-25 | System card | https://cdn.openai.com/papers/GPTV_System_Card.pdf | Vision mode of GPT-4. | SKIP. Cite on a GPT-4 entry. |
| GPT-4 | 2023-03-14 | System card (with technical report) | https://cdn.openai.com/papers/gpt-4-system-card.pdf | Distinct historical anchor. | ADD (P3). Becomes predecessor of `gpt-4o`. |

## Google (Gemini only)

Gemma, Veo, Imagen, Lyria, Genie, and Robotics cards are out of scope for this audit.

| Model | Release date | Card type | Primary URL | Distinct model or variant? | Recommendation |
|---|---|---|---|---|---|
| Gemini Transcribe 1 and Transcribe Live 1 | 2026-12-10 | Model card | https://deepmind.google/models/model-cards/gemini-transcribe-1/ | Speech-to-text models adapted from Gemini 3 Pro. | SKIP (speech-to-text). |
| Nano Banana 3 | 2026-12-08 | Model card | https://deepmind.google/models/model-cards/nano-banana-3/ | Image model. | SKIP (image). |
| Gemini 4 Audio (Live, Live Translate) | 2026-12-02 | Model card | https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-4-Audio-Model-Card.pdf | Voice models. "Primarily based on Gemini 3 Pro, with extended capabilities from Gemini 4 Hydrogen". | ADD only if voice models are in scope (P1, low). |
| Gemini Omni 1.2 Flash | 2026-11-05 | Model card | https://deepmind.google/models/model-cards/gemini-omni-1-2-flash/ | Video generation and editing. | SKIP (video). |
| Nano Banana 2.1 | 2026-10-06 | Model card | https://deepmind.google/models/model-cards/nano-banana-2-1/ | Image model. | SKIP (image). |
| Gemini 3.8 Audio (Live, Flash TTS, Flash-Lite TTS) | 2026-09-24 | Model card | https://deepmind.google/models/model-cards/gemini-3-8-audio/ | Voice and TTS. This is the only "3.8 Flash-Lite" model found. | SKIP. No text Gemini 3.8 Flash-Lite exists. |
| Gemini Omni Flash | 2026-08-27 | Model card | https://deepmind.google/models/model-cards/gemini-omni-flash/ | Video generation. | SKIP (video). |
| Gemini 3.5 Audio / Gemini 3.5 Transcribe | 2026-08-26 (card date) | Model card | https://deepmind.google/models/model-cards/gemini-3-5-audio/ | Speech models. | SKIP. |
| **Gemini 3.7 Flash** | 2026-08-13 | Model card | https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-7-Flash-Model-Card.pdf | Distinct. "Based on Gemini 3.6 Flash". API ID `gemini-3.7-flash`. Launch: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-3-7-flash/ | ADD (P1, top). Direct base of the catalog's 3.8 Flash. |
| **Gemini 3.6 Flash** | 2026-07-21 | Model card | https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-6-Flash-Model-Card.pdf | Distinct. "Based on Gemini 3.5 Flash". Launch: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-6-flash-3-5-flash-lite-3-5-flash-cyber/ | ADD (P1, top). |
| **Gemini 3.5 Flash-Lite** | 2026-07-21 | Model card | https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-5-Flash-Lite-Model-Card.pdf | Distinct. "Based on Gemini 3.1 Flash-Lite". | ADD (P1). |
| Gemini 3.5 Flash Cyber | 2026-07-21 | Announcement only, no card | Same launch post as 3.6 Flash | Fine-tune of 3.5 Flash. Governments and trusted partners only. | SKIP. |
| Gemini 3.1 Flash-Lite Image | 2026-06-30 | Model card | https://deepmind.google/models/model-cards/gemini-3-1-flash-lite-image/ | Image model. | SKIP (image). |
| Gemini 3.1 Flash Audio (Flash Live, TTS) | 2026-04-15 | Model card | https://deepmind.google/models/model-cards/gemini-3-1-flash-audio/ | Voice and TTS. | SKIP (voice decision). |
| **Gemini 3.1 Flash-Lite** | 2026-03-03 (preview); stable 2026-05-07 | Model card | https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-1-Flash-Lite-Model-Card.pdf | Distinct. "Based on Gemini 3 Pro". Launch: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-flash-lite/ | ADD (P1). Root of the 3.x Flash-Lite chain. |
| Gemini 3.1 Flash Image | 2026-02-26 | Model card | https://deepmind.google/models/model-cards/gemini-3-1-flash-image/ | Image model. | SKIP (image). |
| Gemini 3.1 Deep Think | Unconfirmed | No source found | — | — | SKIP. No vendor source found. |
| Gemini 3 Deep Think | 2025-12-04 (app launch post) | Announcement only | https://blog.google/products/gemini/gemini-3-deep-think/ | Inference mode of Gemini 3 Pro. The 3 Pro card covers Deep Think safety tests. | SKIP. Note on `gemini-3-pro`. |
| Gemini 3 Pro Image | 2025-11-20 | Model card | https://deepmind.google/models/model-cards/gemini-3-pro-image/ | Image model. | SKIP (image). |
| Gemini 2.5 Computer Use | 2025-10-07 | Model card | https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-5-Computer-Use-Model-Card.pdf | Specialized. "Based on the Gemini 2.5 Pro (06-2025) model". | SKIP (low). |
| Gemini 2.5 Flash-Lite | 2025-09-26 (card date); launch date unconfirmed | Model card | https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-5-Flash-Lite-Model-Card.pdf | Distinct. | ADD (P2). Confirm the stable launch date first. |
| Gemini 2.5 Deep Think | 2025-08-01 | Model card | https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-5-Deep-Think-Model-Card.pdf | Deep Think variant of 2.5 Pro with its own card. | ADD (P2). |
| Gemini 2.0 Flash-Lite | 2025-04-10 (card date); launch date unconfirmed | Model card | https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-0-Flash-Lite-Model-Card.pdf | Distinct. | ADD (P2). Confirm the launch date first. |
| Gemini 1.5 Flash | 2024-05-14 | Shared Gemini 1.5 report with model card | https://storage.googleapis.com/deepmind-media/gemini/gemini_v1_5_report.pdf | Distinct. Launch: https://blog.google/technology/developers/gemini-gemma-developer-updates-may-2024/ | ADD (P2). |
| Gemini 1.0 (Ultra, Pro, Nano) | 2023-12-06 | Technical report with model card (page 71) | https://storage.googleapis.com/deepmind-media/gemini/gemini_1_report.pdf | Distinct historical anchor. | ADD (P3). Becomes predecessor of `gemini-1-5-pro`. |

## Anthropic

| Model | Release date | Card type | Primary URL | Distinct model or variant? | Recommendation |
|---|---|---|---|---|---|
| Claude Mythos 5.2 | 2026-11 (card month) | Shared card with Fable 5.2 | https://www.anthropic.com/claude-fable-5-2-mythos-5-2-system-card | Limited-access deployment. The catalog already records that Fable 5 and Mythos 5 "use the same underlying model". | SKIP. Keep it as a note on `claude-fable-5-2`. Confirm that 5.2 also shares one model. |
| Claude Mythos 5.1 | 2026-09 (card month) | Shared card with Fable 5.1 | https://www.anthropic.com/claude-fable-5-1-mythos-5-1-system-card | Same pattern. | SKIP (note on `claude-fable-5-1`). |
| Claude Mythos 5 | 2026-06 (card month) | Shared card with Fable 5 | https://anthropic.com/claude-fable-5-mythos-5-system-card | Same underlying model as Fable 5. | SKIP (already noted). |
| **Claude Mythos Preview** | 2026-04-07 | System card | https://assets.claude.com/7624816413e9b4d2e3ba620c5a5e091b98b190a5.pdf | Distinct model. Not generally available. Used in a defensive cybersecurity program with partners. | ADD (P1). The catalog already compares other models with it. |
| Claude 3.5 Haiku | 2024-10-22 (announcement) | Shared addendum with upgraded 3.5 Sonnet | https://assets.claude.com/c7822cdc35ad788ec87e14b3a9d45010f1f86c38.pdf | Distinct small model. Launch: https://www.anthropic.com/news/3-5-models-and-computer-use | ADD (P2). Predecessor of `claude-haiku-4-5`. |
| Claude 3.5 Sonnet (June 2024) | 2024-06-21 (page date) | Model card addendum | https://assets.claude.com/fed9cc193a14b84131812372d8d5857f8f304c52.pdf | Distinct first snapshot. Launch: https://www.anthropic.com/news/claude-3-5-sonnet | ADD (P2). Predecessor of `claude-3-5-sonnet` (October 2024). |
| Claude 3 Haiku | 2024-03-13 (availability post) | Shared Claude 3 model card | https://assets.claude.com/c6a80a657af445f40e31afac050f3bf76d3b1404.pdf | Distinct. Post: https://www.anthropic.com/news/claude-3-haiku | ADD (P2). Root of the Haiku chain. |
| Claude 3 Sonnet | 2024-03-04 | Shared Claude 3 model card | https://assets.claude.com/c6a80a657af445f40e31afac050f3bf76d3b1404.pdf | Distinct. Launch: https://www.anthropic.com/news/claude-3-family | ADD (P2, low). Root of the Sonnet chain. |
| Claude 2 | 2023-07-11 | Model card | https://assets.claude.com/bd2a28d2535bfb0494cc8e2a3bf135d2e7523226.pdf | Distinct historical anchor. Launch: https://www.anthropic.com/news/claude-2 | ADD (P3). |

There are no Haiku gaps from 2025 or 2026. The only Haiku cards are Haiku 4.5 and Haiku 5.5, and both are in the catalog.
There are no Sonnet or Opus gaps from 2026. The models overview lists no other current or legacy model.

## Recommended Batch 3

Order: newest and most significant first.

1. **Gemini 3.7 Flash** (2026-08-13): the 3.8 Flash card says it is based on 3.7 Flash.
2. **Gemini 3.6 Flash** (2026-07-21): completes the Flash chain 3.5 → 3.6 → 3.7 → 3.8.
3. **GPT-5.6 Terra** (2026-06-26 / 2026-07-09): fixes the `null` predecessor of `gpt-6-1-terra`.
4. **GPT-6 Cyber** (2026-11-05): own card, restricted access.
5. **Claude Mythos Preview** (2026-04-07): own card. The catalog already uses it as a comparison point.
6. **GPT-5.5 Instant** (2026-05-05) and 7. **GPT-5.3 Instant** (2026-03-02): start an Instant chain.
8. **GPT-5.4 mini** (2026-03-17): appendix in the 5.4 Thinking card.
9. **GPT-5.3-Codex** (2026-02-05): first OpenAI launch treated as High in Cybersecurity.
10. **Gemini 3.5 Flash-Lite** (2026-07-21) and 11. **Gemini 3.1 Flash-Lite** (2026-03-03): start the Flash-Lite chain.
12. **OpenAI o3-mini** (2025-01-31).
13. **GPT-5.1-Codex-Max** (2025-11-18), then GPT-5.2-Codex and GPT-5-Codex as one Codex chain.
14. **Claude 3.5 Haiku** (2024-10-22): gives `claude-haiku-4-5` a predecessor.
15. **gpt-oss-20b** (2025-08-05) and **GPT-4o mini** (2024-07-18).

Owner decisions before Batch 3:

- Voice models (GPT-Live-1 and 1.1, Gemini 4 Audio): add as a new class, or keep out of scope.
- GPT-6.2 in ChatGPT: own variant entry, or a lifecycle note on `gpt-6-2-sol`.

## Traps

- **Broken Gemini Flash lineage.** `gemini-3-8-flash.predecessorId` is `gemini-3-5-flash`. The 3.8 Flash card
  says "based on Gemini 3.7 Flash". Change the link after you add 3.6 and 3.7.
- **Shared cards.** One document covers several models in these cases. Use one archive entry and section-level
  citations:
  - GPT-5.6 card: Sol, Terra, and Luna.
  - gpt-oss card: 120b and 20b.
  - o1 preview card: o1-preview and o1-mini.
  - Claude 3 card: Opus, Sonnet, and Haiku.
  - Claude 3.5 addendum: Haiku 3.5 and the upgraded Sonnet 3.5.
  - Fable and Mythos 5.x cards: one card for each pair.
  - GPT-5.4 Thinking card: includes the GPT-5.4 mini appendix.
- **Two GPT-5.6 cards.** The Preview card is dated 2026-06-26, with limited partner access. The full card is dated
  2026-07-09, at general availability. The catalog uses 2026-06-26 for Sol and Luna. Use the same date for Terra.
- **Snapshot cards are not new models.** These cards update existing models:
  - GPT-5.6 August update: Sol and Luna.
  - GPT-6 October update: Sol and Luna.
  - GPT-6 Luna, October 29 addendum.
  - GPT-5 sensitive conversations.
  Record them as lifecycle events, not as entries.
- **Same weights.** GPT-Rosalind-6 uses the GPT-6 Astra weights. GPT-6 Cyber is a separate post-training of Astra.
- **Benchmark versions.** Google quotes 3.6 Flash at 49% on "DeepSWE" in July and on "DeepSWE v1.1" in August.
  Record the version from each source. Do not compare DeepSWE v1.0 with v1.1. Do not compare Terminal-Bench
  2.0, 2.1, and 4.0 rows.
- **Naming.** The ChatGPT release notes give the heading "GPT-5-Codex-Max" but the body says "GPT-5.1-Codex-Max".
  The card name is GPT-5.1-Codex-Max. The GPT-5.5 Instant card says that "there is not a model named
  GPT-5.4 Instant". Anthropic's index uses "Claude Sonnet 3.5" for Claude 3.5 Sonnet.
- **Release notes vs card dates.** The ChatGPT release notes show 2026-05-28 for GPT-5.5 Instant, but that entry
  is a style update. The card date is 2026-05-05. GPT-5.3 Instant has card date 2026-03-02 and a release-note
  entry on 2026-03-03.
- **Changed Claude 4 PDF.** `anthropic.com/system-cards` now links
  `assets.claude.com/07b2a3f9902ee19fe39a36ca638e5ae987bc64dd.pdf` for Claude Sonnet 4 and Opus 4. The catalog cites
  `6d8a8055…`. Both files return 200 but have different bytes (4,967,773 vs 4,976,826). Check the archive hash.
- **Retirement.** The 2026-11-23 release note retires GPT-5.6 Sol and Terra in ChatGPT. GPT-5.6 Luna stays
  available. Sol stays available after 2026-12-23 through Daybreak Blue.
