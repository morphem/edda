# Batch 3 implementation (2026-12-15 to 2026-12-16)

Scope: [batch3-gap-audit-2026-12-15.md](batch3-gap-audit-2026-12-15.md). Release `v0.11.0`. All facts were read from the primary sources below on 2026-12-15 (`verifiedAt`). Secondary URLs (launch posts, API model pages, release notes, deprecation pages) are in each entry's `source.secondaryUrls`.

## Added models (36)

| ID | Release | Status | Predecessor | Primary source |
|---|---|---|---|---|
| `gpt-5-6-terra` | 2026-06-26 | legacy | `gpt-5-4-mini` | [GPT-5.6 System Card](https://deploymentsafety.openai.com/gpt-5-6/gpt-5-6.pdf) |
| `gpt-6-cyber` | 2026-11-05 | current | `gpt-6-astra` | [GPT-6 Cyber System Card](https://deploymentsafety.openai.com/gpt-6-cyber/gpt-6-cyber.pdf) |
| `gpt-5-3-instant` | 2026-03-03 | deprecated | `—` | [GPT-5.3 Instant System Card](https://deploymentsafety.openai.com/gpt-5-3-instant/gpt-5-3-instant.pdf) |
| `gpt-5-5-instant` | 2026-05-05 | legacy | `gpt-5-3-instant` | [GPT-5.5 Instant System Card](https://deploymentsafety.openai.com/gpt-5-5-instant/gpt-5-5-instant.pdf) |
| `gpt-4o-mini` | 2024-07-18 | deprecated | `—` | [GPT-4o mini announcement](https://openai.com/index/gpt-4o-mini-advancing-cost-efficient-intelligence/) |
| `gpt-5-4-mini` | 2026-03-17 | legacy | `gpt-4o-mini` | [GPT-5.4 Thinking System Card, Appendix: GPT-5.4 mini](https://deploymentsafety.openai.com/gpt-5-4-thinking/appendix-gpt-5.4-mini) |
| `gpt-5-4-nano` | 2026-03-17 | deprecated | `—` | [Introducing GPT-5.4 mini and nano](https://openai.com/index/introducing-gpt-5-4-mini-and-nano/) |
| `gpt-5-codex` | 2025-09-15 | legacy | `gpt-5` | [Addendum to GPT-5 system card: GPT-5-Codex](https://cdn.openai.com/pdf/97cc5669-7a25-4e63-b15f-5fd5bdc4d149/gpt-5-codex-system-card.pdf) |
| `gpt-5-1-codex-max` | 2025-11-19 | legacy | `gpt-5-codex` | [GPT-5.1-Codex-Max System Card](https://cdn.openai.com/pdf/2a7d98b1-57e5-4147-8d0e-683894d782ae/5p1_codex_max_card_03.pdf) |
| `gpt-5-2-codex` | 2025-12-18 | legacy | `gpt-5-1-codex-max` | [Addendum to GPT-5.2 System Card: GPT-5.2-Codex](https://cdn.openai.com/pdf/ac7c37ae-7f4c-4442-b741-2eabdeaf77e0/oai_5_2_Codex.pdf) |
| `gpt-5-3-codex` | 2026-02-05 | deprecated | `gpt-5-2-codex` | [GPT-5.3-Codex System Card](https://deploymentsafety.openai.com/gpt-5-3-codex/gpt-5-3-codex.pdf) |
| `openai-o1-mini` | 2024-09-12 | deprecated | `—` | [OpenAI o1 System Card (o1-preview and o1-mini)](https://cdn.openai.com/o1-preview-system-card-20240917.pdf) |
| `openai-o3-mini` | 2025-01-31 | deprecated | `openai-o1-mini` | [OpenAI o3-mini System Card](https://cdn.openai.com/o3-mini-system-card-feb10.pdf) |
| `gpt-oss-20b` | 2025-08-05 | current | `—` | [gpt-oss-120b & gpt-oss-20b Model Card](https://cdn.openai.com/pdf/419b6906-9da6-406c-a19d-1bb078ac7637/oai_gpt-oss_model_card.pdf) |
| `gpt-4` | 2023-03-14 | legacy | `—` | [GPT-4 System Card](https://cdn.openai.com/papers/gpt-4-system-card.pdf) |
| `gpt-live-1` | 2026-07-08 | deprecated | `—` | [GPT-Live System Card](https://deploymentsafety.openai.com/gpt-live/gpt-live.pdf) |
| `gpt-live-1-mini` | 2026-07-08 | legacy | `—` | [GPT-Live System Card](https://deploymentsafety.openai.com/gpt-live/gpt-live.pdf) |
| `gpt-live-1-1` | 2026-10-15 | current | `gpt-live-1` | [GPT-Live-1.1 System Card](https://deploymentsafety.openai.com/gpt-live-1-1/gpt-live-1-1.pdf) |
| `gemini-3-6-flash` | 2026-07-21 | current | `gemini-3-5-flash` | [Gemini 3.6 Flash Model Card](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-6-Flash-Model-Card.pdf) |
| `gemini-3-7-flash` | 2026-08-13 | deprecated | `gemini-3-6-flash` | [Gemini 3.7 Flash Model Card](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-7-Flash-Model-Card.pdf) |
| `gemini-1-5-flash` | 2024-05-14 | deprecated | `gemini-1-5-pro` | [Gemini 1.5 Technical Report & Model Card (PDF)](https://storage.googleapis.com/deepmind-media/gemini/gemini_v1_5_report.pdf) |
| `gemini-1-0-pro` | 2023-12-06 | deprecated | `—` | [Gemini: A Family of Highly Capable Multimodal Models (report with model card)](https://storage.googleapis.com/deepmind-media/gemini/gemini_1_report.pdf) |
| `gemini-2-0-flash-lite` | 2025-02-25 | deprecated | `gemini-1-5-flash` | [Gemini 2.0 Flash-Lite Model Card](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-0-Flash-Lite-Model-Card.pdf) |
| `gemini-2-5-flash-lite` | 2025-07-22 | legacy | `gemini-2-0-flash-lite` | [Gemini 2.5 Flash-Lite Model Card](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-5-Flash-Lite-Model-Card.pdf) |
| `gemini-3-1-flash-lite` | 2026-03-03 | legacy | `gemini-2-5-flash-lite` | [Gemini 3.1 Flash-Lite Model Card](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-1-Flash-Lite-Model-Card.pdf) |
| `gemini-3-5-flash-lite` | 2026-07-21 | current | `gemini-3-1-flash-lite` | [Gemini 3.5 Flash-Lite Model Card](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-5-Flash-Lite-Model-Card.pdf) |
| `gemini-2-5-deep-think` | 2025-08-01 | legacy | `gemini-2-5-pro` | [Gemini 2.5 Deep Think Model Card](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-5-Deep-Think-Model-Card.pdf) |
| `gemini-3-1-flash-live` | 2026-03-11 | legacy | `—` | [Gemini 3.1 Flash Audio (Flash Live, TTS) Model Card](https://deepmind.google/models/model-cards/gemini-3-1-flash-audio/) |
| `gemini-3-8-live` | 2026-09-15 | legacy | `gemini-3-1-flash-live` | [Gemini 3.8 Audio (Live, Live Extended Thinking, Flash TTS, Flash-Lite TTS) Model Card](https://deepmind.google/models/model-cards/gemini-3-8-audio/) |
| `gemini-4-live` | 2026-12-02 | current | `gemini-3-8-live` | [Gemini 4 Audio (Live, Live Translate) Model Card](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-4-Audio-Model-Card.pdf) |
| `claude-mythos-preview` | 2026-04-07 | deprecated | `—` | [System Card: Claude Mythos Preview](https://assets.claude.com/7624816413e9b4d2e3ba620c5a5e091b98b190a5.pdf) |
| `claude-3-sonnet` | 2024-03-04 | deprecated | `—` | [The Claude 3 Model Family: Opus, Sonnet, Haiku (model card PDF)](https://assets.claude.com/c6a80a657af445f40e31afac050f3bf76d3b1404.pdf) |
| `claude-3-haiku` | 2024-03-13 | deprecated | `—` | [The Claude 3 Model Family: Opus, Sonnet, Haiku (model card PDF)](https://assets.claude.com/c6a80a657af445f40e31afac050f3bf76d3b1404.pdf) |
| `claude-3-5-sonnet-june` | 2024-06-20 | deprecated | `claude-3-sonnet` | [Claude 3.5 Sonnet Model Card Addendum](https://assets.claude.com/fed9cc193a14b84131812372d8d5857f8f304c52.pdf) |
| `claude-3-5-haiku` | 2024-11-04 | deprecated | `claude-3-haiku` | [Model Card Addendum: Claude 3.5 Haiku and Upgraded Claude 3.5 Sonnet](https://assets.claude.com/c7822cdc35ad788ec87e14b3a9d45010f1f86c38.pdf) |
| `claude-2` | 2023-07-11 | deprecated | `—` | [Model Card and Evaluations for Claude Models](https://assets.claude.com/bd2a28d2535bfb0494cc8e2a3bf135d2e7523226.pdf) |

## Edits to existing entries

- `gpt-6-1-terra`: predecessor `gpt-5-6-terra`, with a sourced delta (cutoff February 16 → June 1, 2026; Agents' Last Exam gain from the 6.1 card).
- `gemini-3-8-flash`: predecessor `gemini-3-7-flash`. The delta now compares with 3.7 Flash.
- `gpt-4o` ← `gpt-4`, `gemini-1-5-pro` ← `gemini-1-0-pro`, `claude-3-5-sonnet` ← `claude-3-5-sonnet-june`, `claude-haiku-4-5` ← `claude-3-5-haiku`. Each has a delta.
- `gpt-6-2-sol`: 2026-11-23 consumer-app `routed` notice from the [GPT-6.2 in ChatGPT card](https://deploymentsafety.openai.com/gpt-6-2-chatgpt). The safety field stays the API rating.
- `gpt-6-sol`: 2026-11-23 consumer-app `routed` to `gpt-6-2-sol` (same card).
- `gpt-5-6-sol`: 2026-10-07 consumer-app `routed` to `gpt-6-sol` ([GPT-6 October card](https://deploymentsafety.openai.com/gpt-6-october/gpt-6-october.pdf): "These models will replace GPT-5.6 Sol and GPT-5.6 Luna in ChatGPT").
- `claude-opus-4`, `claude-sonnet-4`: secondary link to the current index PDF. See the Claude 4 section.
- `deepseek-v4-1-flash-1214`: `kvasirKey` `deepseek-v4.1-flash-1214` (coordinator request; key verified on Kvasir by the coordinator).

## GPT-6.2 in ChatGPT

The card calls the model "a version of GPT-6.2, optimized for the chat tab", named "GPT-6.2 (November 23)". Its tables and text say "GPT-6.2 Sol (November 23)", and it replaces "GPT-6 Sol (October 7)". It is therefore a ChatGPT version of `gpt-6-2-sol`, not a new catalog entry. The card states that this ChatGPT version "meets the High threshold for AI Self-Improvement capabilities". Section 3.1.3: Internal Research Debugging 82.21% (above the 80% cut-off and above Astra's 81.85%); KernelGen 1P 74.15% (below the cut-off); OpenAI took "a conservative approach". The API GPT-6.2 Sol card keeps Sol below High, so the API safety field did not change.

## Claude 4 card

- Catalog URL `6d8a8055….pdf`: 4,976,826 bytes, SHA-256 `5e3e6337…98cb`. It has the change log (July 16, 2025: footnote 28 and formatting; September 2, 2025: corrected Claude Code Impossible Tasks numbers, footnote 29).
- Current index URL `07b2a3f9….pdf`: 4,967,773 bytes, SHA-256 `c358464289e24283fc9d5613d2a676fd8aaba510f1449bcedae01a74d8232ab4`. It has no change log, adds an "Abstract" entry to the contents, and has the original Impossible Tasks values (Opus 4: 47%/5%; Sonnet 4: 45%/10%, against 51%/19% and 51%/7% in the corrected file).
- Decision: the index file is the **earlier** text, not a newer revision. `6d8a8055…` stays `primaryUrl` (archive hash unchanged). The index PDF is a secondary link with that note. No catalog field uses the Impossible Tasks numbers.

## Traps

- GPT-5.3 Instant card is dated March 3, 2026 (the audit said March 2). OpenAI states there is no GPT-5.4 Instant.
- GPT-5.5 Instant has no dedicated API page (`gpt-5.5-instant` returns 404). The API name is `chat-latest`, so context and output stay Undisclosed.
- The model release notes heading says "GPT-5-Codex-Max". The card and API name are GPT-5.1-Codex-Max.
- GPT-5.1-Codex (non-Max) and GPT-5-Codex-Mini have no own card; they are not in the catalog. GPT-5.1-Codex-Max therefore follows GPT-5-Codex directly.
- GPT-5.6 Terra launch numbers give no effort level; each mode note says "reasoning effort Undisclosed".
- gpt-oss-20b shares the gpt-oss card. Benchmarks are the "high" columns; Codeforces 2516 is with tools (2230 without).
- GPT-4: the system card gives no knowledge cutoff. The current API page lists December 1, 2023 for the `gpt-4` alias; the entry says so.
- GPT-Live-1 mini has no API page (404). Context and cutoff stay Undisclosed.
- Gemini 3.6 Flash: the July post gives "DeepSWE 49% vs 37%" with no version. Gemini 3.7 Flash uses "DeepSWE v1.1". The two values are not compared as one benchmark version.
- Gemini 2.0 Flash-Lite cutoff: the card says June 2024, the API page says August 2024. Both are in the entry.
- Gemini 3.1 Flash-Lite: the card and API page give no cutoff, so it is Undisclosed.
- Gemini 1.5 Flash and Gemini 1.0 Pro use the 1.5 and 1.0 technical reports. Gemini 1.0 Pro is the family member for the 1.0 report; Ultra and Nano are not separate entries.
- Gemini HTML docs are script shells. Append `.md.txt` to read the Markdown (models, changelog, deprecations).
- Claude 3.5 Haiku launched in the API on November 4, 2024, text-only. Vision came on February 24, 2025. The addendum's explicit ASL-3 rule-out covers the upgraded Claude 3.5 Sonnet only.
- Claude Mythos Preview: restricted release; the card states the decision "does not stem from Responsible Scaling Policy requirements". Context, output, and cutoff are Undisclosed.

## Skipped (reasons)

- GPT-Rosalind-6: same weights as GPT-6 Astra.
- GPT-5.6 Cyber, GPT-5-Codex-Mini, Gemini 3.5 Flash Cyber: no own card.
- o1-preview: lifecycle notes only; the shared o1 card is already used by `openai-o1` and `openai-o1-mini`.
- ChatGPT agent and Deep research: agent products, not catalog models.
- GPT-4V: vision mode of GPT-4, covered by the GPT-4 entry.
- Gemini TTS, Transcribe, Live Translate, image, and video models: not conversational LLMs (owner scope excludes TTS and transcription).
- Gemini 3 Deep Think: announcement only; an inference mode of Gemini 3 Pro (audit SKIP). Gemini 2.5 Computer Use: specialized model, audit SKIP (low priority).
- GPT-Rosalind-5.5 and codex-1: audit SKIP (domain variant, low value).
- Claude Mythos 5.x: same model as Fable.
- GPT-Live-1.1 Quip and GPT-Live-1.1 API: covered by the `gpt-live-1-1` entry (shared card). The `gpt-live-1-mini` notice names Quip as its replacement.
