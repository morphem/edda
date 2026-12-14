# Edda Batch 2b — Anthropic and OpenAI

Verified on **2026-12-14 UTC**. The report uses the existing extracts in `ao-work/txt/` and checks the corresponding official URLs with HTTP GET. Supplemental evidence comes from official documentation and the archived Opus 4.5 and 4.8 cards. The quoted excerpts preserve the source wording. PDF line breaks and layout spaces are normalized.

The catalog dates use the first public release. The GPT-5.1 Thinking card uses the ChatGPT release date, November 12, 2025. The API launch followed on November 13. The Opus 4.1 card gives August 2025 on the cover. The entry uses the August 5 public release for the day and records the September 15 card update below.

For all five models, the parameter count, architecture type, and training compute are Undisclosed. Each score is vendor-reported. The benchmark notes identify the effort setting and test conditions where the vendor published them.

## Claude Opus 4.1

- **System card addendum, Sections 1, 1.1, 4.1, and 5.** The addendum links back to the May 2025 Claude 4 card. Anthropic retained ASL-3 safeguards and ran targeted evaluations. The behavioral audit found less cooperation with harmful requests. Some reward-hacking results regressed. The addendum does not describe model-specific training data. Its September 15 changelog records an update to Section 6.3. [System card addendum PDF](https://assets.claude.com/9fa30625273bafdf5af82c93719d7ca606485a16.pdf) · [Stable card URL](https://www.anthropic.com/claude-opus-4-1-system-card)

  > Claude Opus 4.1 represents incremental improvements over Claude Opus 4, with enhancements in reasoning quality, instruction-following, and overall performance.

- **Launch, coding score, and API specifications.** Anthropic released the model on August 5, 2025. The launch post reports 74.5% on all 500 SWE-bench Verified problems, with extended thinking disabled. The Opus 4 launch comparison reports 72.5% in that mode. The models overview lists a 200K context window and a 32K maximum output. Standard Claude API rates were $15 input and $75 output per million tokens. [Opus 4.1 announcement](https://www.anthropic.com/news/claude-opus-4-1) · [Claude 4 announcement](https://www.anthropic.com/news/claude-4) · [Claude models overview](https://platform.claude.com/docs/en/models/overview) · [Claude Platform pricing](https://platform.claude.com/docs/en/about-claude/pricing)

  > Pricing is the same as Opus 4.

  > No extended thinking: SWE-bench Verified, Terminal-Bench

- **Knowledge cutoff and modalities.** Amazon Bedrock reports March 2025 as the knowledge cutoff. Its model card lists text and image inputs and text output. The Anthropic addendum leaves the model-specific training data cutoff Undisclosed. [Amazon Bedrock model card](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-opus-4-1.html)

  > Knowledge cutoff: Mar 2025

- **Claude API lifecycle.** Anthropic deprecated the model on June 5, 2026 and retired it on August 5, 2026. The current deprecation table lists Opus 4.8 as the replacement for both records. The August 5 release note also recommends Opus 5. The JSON uses the replacement from the deprecation table. [Claude Platform model deprecations, June 5 row](https://platform.claude.com/docs/en/about-claude/model-deprecations) · [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview)

  > This model was retired August 5, 2026.

- **Amazon Bedrock lifecycle.** The model entered Legacy on July 8, 2026 in `us-east-1`, `us-east-2`, and `us-west-2`. Public extended access started on October 8, 2026. Amazon scheduled end of life on January 8, 2027. These dates apply to the regions listed in the Bedrock schedule. [Amazon Bedrock lifecycle table, Claude Opus 4.1 row](https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle-legacy.html)

  > July 8, 2026

  > January 8, 2027

  > October 8, 2026

## Claude Opus 4.7

- **Release and specifications.** Anthropic released Opus 4.7 on April 16, 2026 as the direct Opus 4.6 upgrade. The model accepts images up to 2,576 pixels on the long edge. The updated tokenizer can use up to approximately 35% more tokens for the same text. Anthropic added extra-high effort between high and maximum. At launch, Claude Code defaulted to extra-high. The model page gives high as the Claude API default. [Opus 4.7 launch, “Also launching today” and “Migrating”](https://www.anthropic.com/news/claude-opus-4-7) · [Opus 4.6 announcement](https://www.anthropic.com/news/claude-opus-4-6) · [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview)

  > Our latest model, Claude Opus 4.7, is now generally available.

- **Model page and pricing.** The API has a 1M-token context window, 128K maximum output, and a 300K output limit on the Batch API in beta. Standard rates are $5 input and $25 output per million tokens. The model page gives January 2026 for reliable knowledge and training data. [Opus 4.7 model page, Specifications](https://platform.claude.com/docs/en/models/opus-4-7/overview) · [Claude models overview](https://platform.claude.com/docs/en/models/overview)

  > Reliable knowledge cutoff Jan 2026

  > Training data cutoff Jan 2026

- **Training, safety, and benchmarks.** Section 1.1.1 lists public internet information, public and private datasets, and synthetic data from other models. The executive summary reports improvements in resistance to prompt injection and some weaker AI safety research refusal results. Anthropic deploys under CB-1 and autonomy threat model 1. Table 8.1.A reports SWE-bench Verified at 87.6% and SWE-bench Pro at 64.3% at maximum effort. Terminal-Bench 2.0 is 69.4% with thinking disabled and uses the Terminus-2 harness. Anthropic reports 80.8% for Opus 4.6 in the Verified comparison. [Opus 4.7 system card, executive summary and Sections 1.1.1 and 8.1–8.3](https://assets.claude.com/037f06850df7fbe871e206dad004c3db5fd50340.pdf) · [Stable card URL](https://www.anthropic.com/claude-opus-4-7-system-card) · [Anthropic Transparency Hub, Opus 4.7 summary](https://www.anthropic.com/transparency)

  > For Opus 4.7, we report Terminal-Bench 2.0 scores with thinking disabled.

  > Based on our assessments, we have decided to deploy Claude Opus 4.7 under CB-1 capabilities and autonomy threat model 1.

- **Claude API lifecycle.** On June 25, 2026 Anthropic announced removal of fast mode and recommended Opus 4.8 fast mode. On July 24 Anthropic removed fast mode, kept the base model available at standard speed, and recommended Opus 5 or Opus 4.8 for fast mode. The JSON records Opus 5 as the first listed replacement on removal. The model page classifies Opus 4.7 as active and legacy. April 16, 2027 is its earliest possible retirement, so it remains a date floor. [Claude Platform release notes, June 25 and July 24](https://platform.claude.com/docs/en/release-notes/overview) · [Markdown edition of the release notes](https://platform.claude.com/docs/en/release-notes/overview.md) · [Claude Platform model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)

  > Claude Opus 4.7 itself remains available at standard speed.

## GPT-5.1 Thinking

- **Release and model identity.** The system card and ChatGPT announcement are dated November 12, 2025. The November 13 developer launch names the API model `gpt-5.1`. Its pinned snapshot is `gpt-5.1-2025-11-13`. The addendum describes adaptive thinking and gives baseline safety metrics. It does not disclose model-specific training. The JSON uses GPT-5.1 Thinking and its corresponding API variant. [System card addendum PDF](https://cdn.openai.com/pdf/4173ec8d-1229-47db-96de-06d87147e07e/5_1_system_card.pdf) · [Deployment Safety Hub](https://deploymentsafety.openai.com/gpt-5-1) · [ChatGPT launch](https://openai.com/index/gpt-5-1/) · [Developer launch](https://openai.com/index/gpt-5-1-for-developers/)

  > GPT-5.1 Thinking adapts thinking time more precisely to each question.

- **API limits, pricing, effort, and scores.** The context window is 400K, the output limit is 128K, and the knowledge cutoff is September 30, 2024. The standard rates are $1.25 input, $0.125 cached input, and $10 output per million tokens. GPT-5.1 replaces GPT-5's minimal effort with none and makes none the default. The API launch adds prompt cache retention of up to 24 hours. Its high-effort table reports SWE-bench Verified at 76.3% versus 72.8% for GPT-5, GPQA Diamond at 88.1%, and AIME 2025 at 94.0%. GPQA Diamond and AIME use no tools. [GPT-5.1 API model page](https://developers.openai.com/api/docs/models/gpt-5.1) · [GPT-5 API model page](https://developers.openai.com/api/docs/models/gpt-5) · [Developer launch, evaluation appendix](https://openai.com/index/gpt-5-1-for-developers/)

  > Reasoning.effort supports: none (default), low, medium, and high.

- **Preparedness and limitations.** OpenAI retained GPT-5 mitigations and treated GPT-5.1 as High for Biological and Chemical. The addendum reports improvements on the offline mental health benchmark for Thinking. It also reports regressions on some disallowed content and on image inputs involving self-harm. Early online measurements have wide uncertainty. [System card addendum, Sections 2 and 3](https://cdn.openai.com/pdf/4173ec8d-1229-47db-96de-06d87147e07e/5_1_system_card.pdf)

- **ChatGPT and API lifecycle.** On December 11, 2025, OpenAI began the GPT-5.2 rollout and announced a three-month sunset for GPT-5.1 in ChatGPT. OpenAI removed Thinking on March 11, 2026 and moved existing Thinking conversations to GPT-5.4 Thinking. On October 1, 2026 OpenAI deprecated `gpt-5.1` and its pinned API snapshot. The table schedules API shutdown for April 1, 2027 and lists `gpt-6.2-sol` as the replacement. The API deprecation of GPT-5.1 Instant and Codex variants applies to separate model IDs. [GPT-5.2 launch, Availability & pricing](https://openai.com/index/introducing-gpt-5-2/) · [Model Release Notes, March 11](https://help.openai.com/en/articles/9624314-model-release-notes) · [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations)

  > As of March 11, 2026, GPT-5.1 models are no longer available in ChatGPT.

  > Apr 1, 2027

  > Oct 1, 2026

## GPT-5.4 Thinking

- **Release and API mapping.** The March 5, 2026 system card names GPT-5.2 Thinking as its main baseline. OpenAI released native computer use in Codex and the API. The API model is `gpt-5.4`, with pinned snapshot `gpt-5.4-2026-03-05`. [GPT-5.4 Thinking system card, Section 1](https://deploymentsafety.openai.com/gpt-5-4-thinking/gpt-5-4-thinking.pdf) · [Deployment Safety Hub](https://deploymentsafety.openai.com/gpt-5-4-thinking) · [GPT-5.4 launch](https://openai.com/index/introducing-gpt-5-4/)

- **API specifications and benchmarks.** The API supports 1,050,000 context tokens and 128K output tokens. The knowledge cutoff is August 31, 2025. Standard rates are $2.50 input, $0.25 cached input, and $15 output per million tokens. Prompts over 272K input tokens incur a full-session surcharge. The launch evaluation uses extra-high effort and reports 83.0% GDPval wins or ties, 57.7% SWE-Bench Pro (Public), 75.0% OSWorld-Verified, and 81.2% MMMU Pro without tools. Its baseline row for GPT-5.2 lists 47.3% for OSWorld-Verified. [GPT-5.4 API model page](https://developers.openai.com/api/docs/models/gpt-5.4) · [GPT-5.2 API model page](https://developers.openai.com/api/docs/models/gpt-5.2) · [GPT-5.4 launch, evaluation tables and method](https://openai.com/index/introducing-gpt-5-4/)

  > 1,050,000 context window

  > Aug 31, 2025 knowledge cutoff

  > Evals were run with reasoning effort set to xhigh, except where specified otherwise.

- **Safety and training.** Section 2 lists public internet, partner, and user, trainer, or researcher data. It describes filtering and reinforcement learning for reasoning. Section 5 treats the model as High in Biological and Chemical and Cybersecurity. The card reports better resistance to prompt injection in email connectors and a slight regression in function calls. Section 3.4 limits those results to held-out splits of training data. [GPT-5.4 Thinking system card, Sections 2, 3.4, and 5](https://deploymentsafety.openai.com/gpt-5-4-thinking/gpt-5-4-thinking.pdf)

- **ChatGPT fallback and API service tiers.** On March 18, 2026 OpenAI announced GPT-5.4 mini as a ChatGPT fallback when paid users reach Thinking rate limits. The November 18 API notice schedules removal of two EU-residency service tiers on January 11, 2027. Standard processing remains available. No base GPT-5.4 API shutdown date appears in the supplied deprecations extract. [Model Release Notes, March 18](https://help.openai.com/en/articles/9624314-model-release-notes) · [OpenAI API deprecations, Feature and endpoint deprecations](https://developers.openai.com/api/docs/deprecations)

  > GPT-5.2, GPT-5.4, and GPT-5.4 mini with EU data residency and service_tier: fast or priority

  > Jan 11, 2027

  > Nov 18, 2026

## GPT-6.1 Terra

- **Release, availability, and lineage.** OpenAI released GPT-6.1 Terra on October 26, 2026 for the API, ChatGPT Work, and Codex. The Work and Codex announcement excludes UAE inference residency. OpenAI uses GPT-5.6 Terra as the prior Terra model in its launch comparisons. The catalog has no standalone GPT-5.6 Terra card. The JSON sets `predecessorId` to `null` and leaves the lineage delta empty. GPT-6 Astra is the parent system card. The October 26 launch is outside the schema's lifecycle event types. The November 23 notice concerns GPT-5.6 Terra. The December 11 notice adds the separate GPT-6.1 Terra Healthcare configuration. [GPT-6.1 Terra launch](https://openai.com/index/introducing-gpt-6-1-terra/) · [Model Release Notes, October 26, November 23, and December 11](https://help.openai.com/en/articles/9624314-model-release-notes) · [ChatGPT release notes, October 26](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)

  > In ChatGPT, Terra is available in Work and Codex, not Chat.

- **API specifications.** The API supports 1,050,000 context tokens, 128K output tokens, and text and image inputs. It returns text and supports structured outputs. The API model page gives June 1, 2026 as the knowledge cutoff. Medium is the default effort. Standard rates are $1 input, $0.05 cached input, and $5 output per million tokens. [GPT-6.1 Terra API model page](https://developers.openai.com/api/docs/models/gpt-6.1-terra)

  > Tool calling requires the Responses API.

  > Jun 01, 2026 knowledge cutoff

- **Safety, training, and performance.** The addendum refers to GPT-6 Astra for types of data and training. OpenAI treats Terra as Critical in Cybersecurity and High in Biological and Chemical. OpenAI applied the safeguards used for GPT-6 Astra and GPT-6.1 Sol with updated probes. At medium effort Terra gains 15 percentage points over GPT-5.6 Terra on Agents’ Last Exam. At maximum effort OpenAI reports 50.3% on Terminal-Bench 4.0. At low effort the factual-error rate falls from 53.6% to 16.7% in OpenAI's internal evaluation. [System card addendum, Sections 1–3](https://deploymentsafety.openai.com/gpt-6-1-terra/gpt-6-1-terra.pdf) · [Deployment Safety Hub](https://deploymentsafety.openai.com/gpt-6-1-terra) · [Launch evaluations](https://openai.com/index/introducing-gpt-6-1-terra/)

  > GPT-6.1 Terra uses the same types of data and training as GPT-6 Astra, described in the GPT-6 Astra card.

- **Kvasir.** The supplied `kvasir-app.js` contains no explicit GPT-6.1 Terra key. The entry omits `kvasirKey`. Kvasir serves as a key check only. [Kvasir application script](https://kvasir.blinkneuron.eu/app.js?v=2.23)

## Dependent lineage edits

| Existing child | New predecessor | Evidence |
| --- | --- | --- |
| `claude-opus-4-5` | `claude-opus-4-1` | The Claude models overview gives API limits and rates. The Opus 4.5 card gives both SWE-bench Verified results in Table 2.3.A and confirms the 4.5 no-thinking mode in Table 2.4.A. The launch describes the new effort parameter. [Models overview](https://platform.claude.com/docs/en/models/overview) · [Opus 4.5 system card](https://assets.claude.com/bf10f64990cfda0ba858290be7b8cc6317685f47.pdf) · [Opus 4.5 launch](https://www.anthropic.com/news/claude-opus-4-5) |
| `claude-opus-4-8` | `claude-opus-4-7` | The announcement identifies Opus 4.7 as the predecessor. Table 8.1.A in the Opus 4.8 card gives the Verified scores. The Transparency Hub gives the cutoffs. The release notes describe the Claude Code default and adaptive thinking change. [Opus 4.8 launch](https://www.anthropic.com/news/claude-opus-4-8) · [Opus 4.8 system card](https://assets.claude.com/0f0c97ad20d8005706296bd92aa1c27c6b2f4f61.pdf) · [Transparency Hub](https://www.anthropic.com/transparency) · [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview) |
| `gpt-5-2-thinking` | `gpt-5-1-thinking` | The GPT-5.2 launch compares SWE-Bench Pro (Public) at each model's maximum API effort. The model pages give the cutoffs, rates, limits, and default effort. [GPT-5.2 launch](https://openai.com/index/introducing-gpt-5-2/) · [GPT-5.1 API model page](https://developers.openai.com/api/docs/models/gpt-5.1) · [GPT-5.2 API model page](https://developers.openai.com/api/docs/models/gpt-5.2) |
| `gpt-5-5` | `gpt-5-4-thinking` | The GPT-5.5 launch reports coding and computer-use comparisons at extra-high effort. The API model pages give the specifications and default effort. [GPT-5.5 launch](https://openai.com/index/introducing-gpt-5-5/) · [GPT-5.4 API model page](https://developers.openai.com/api/docs/models/gpt-5.4) · [GPT-5.5 API model page](https://developers.openai.com/api/docs/models/gpt-5.5) |

Opus 4.5 card, footnote 4 of Table 2.3.A

> Without extended thinking.

Opus 4.8 announcement

> It’s available today for the same price.

## HTTP 200 log

Each row records the final status of an HTTPS GET with redirects enabled. A dash in the final URL column means the request stayed on its original URL.

| Requested URL | Final status | Final URL | Content type |
| --- | --- | --- | --- |
| <https://assets.claude.com/037f06850df7fbe871e206dad004c3db5fd50340.pdf> | 200 | — | `application/pdf` |
| <https://assets.claude.com/0f0c97ad20d8005706296bd92aa1c27c6b2f4f61.pdf> | 200 | — | `application/pdf` |
| <https://assets.claude.com/9fa30625273bafdf5af82c93719d7ca606485a16.pdf> | 200 | — | `application/pdf` |
| <https://assets.claude.com/bf10f64990cfda0ba858290be7b8cc6317685f47.pdf> | 200 | — | `application/pdf` |
| <https://cdn.openai.com/pdf/4173ec8d-1229-47db-96de-06d87147e07e/5_1_system_card.pdf> | 200 | — | `application/pdf` |
| <https://deploymentsafety.openai.com/gpt-5-1> | 200 | — | `text/html` |
| <https://deploymentsafety.openai.com/gpt-5-4-thinking> | 200 | — | `text/html` |
| <https://deploymentsafety.openai.com/gpt-5-4-thinking/gpt-5-4-thinking.pdf> | 200 | — | `application/pdf` |
| <https://deploymentsafety.openai.com/gpt-6-1-terra> | 200 | — | `text/html` |
| <https://deploymentsafety.openai.com/gpt-6-1-terra/gpt-6-1-terra.pdf> | 200 | — | `application/pdf` |
| <https://developers.openai.com/api/docs/deprecations> | 200 | — | `text/html; charset=utf-8` |
| <https://developers.openai.com/api/docs/models/gpt-5> | 200 | — | `text/html` |
| <https://developers.openai.com/api/docs/models/gpt-5.1> | 200 | — | `text/html` |
| <https://developers.openai.com/api/docs/models/gpt-5.2> | 200 | — | `text/html` |
| <https://developers.openai.com/api/docs/models/gpt-5.4> | 200 | — | `text/html` |
| <https://developers.openai.com/api/docs/models/gpt-5.5> | 200 | — | `text/html` |
| <https://developers.openai.com/api/docs/models/gpt-6.1-terra> | 200 | — | `text/html` |
| <https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-opus-4-1.html> | 200 | — | `text/html` |
| <https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle-legacy.html> | 200 | — | `text/html` |
| <https://help.openai.com/en/articles/6825453-chatgpt-release-notes> | 200 | — | `text/html; charset=utf-8` |
| <https://help.openai.com/en/articles/9624314-model-release-notes> | 200 | — | `text/html; charset=utf-8` |
| <https://kvasir.blinkneuron.eu/app.js?v=2.23> | 200 | — | `text/javascript; charset=utf-8` |
| <https://openai.com/index/gpt-5-1-for-developers/> | 200 | — | `text/html; charset=utf-8` |
| <https://openai.com/index/gpt-5-1/> | 200 | — | `text/html; charset=utf-8` |
| <https://openai.com/index/introducing-gpt-5-2/> | 200 | — | `text/html; charset=utf-8` |
| <https://openai.com/index/introducing-gpt-5-4/> | 200 | — | `text/html; charset=utf-8` |
| <https://openai.com/index/introducing-gpt-5-5/> | 200 | — | `text/html; charset=utf-8` |
| <https://openai.com/index/introducing-gpt-6-1-terra/> | 200 | — | `text/html; charset=utf-8` |
| <https://platform.claude.com/docs/en/about-claude/model-deprecations> | 200 | — | `text/html; charset=utf-8` |
| <https://platform.claude.com/docs/en/about-claude/pricing> | 200 | — | `text/html; charset=utf-8` |
| <https://platform.claude.com/docs/en/models/opus-4-7/overview> | 200 | — | `text/html; charset=utf-8` |
| <https://platform.claude.com/docs/en/models/overview> | 200 | — | `text/html; charset=utf-8` |
| <https://platform.claude.com/docs/en/release-notes/overview> | 200 | — | `text/html; charset=utf-8` |
| <https://platform.claude.com/docs/en/release-notes/overview.md> | 200 | — | `text/markdown; charset=utf-8` |
| <https://www.anthropic.com/claude-opus-4-1-system-card> | 200 | <https://assets.claude.com/9fa30625273bafdf5af82c93719d7ca606485a16.pdf> | `application/pdf` |
| <https://www.anthropic.com/claude-opus-4-7-system-card> | 200 | <https://assets.claude.com/037f06850df7fbe871e206dad004c3db5fd50340.pdf> | `application/pdf` |
| <https://www.anthropic.com/news/claude-4> | 200 | — | `text/html; charset=utf-8` |
| <https://www.anthropic.com/news/claude-opus-4-1> | 200 | — | `text/html; charset=utf-8` |
| <https://www.anthropic.com/news/claude-opus-4-5> | 200 | — | `text/html; charset=utf-8` |
| <https://www.anthropic.com/news/claude-opus-4-6> | 200 | — | `text/html; charset=utf-8` |
| <https://www.anthropic.com/news/claude-opus-4-7> | 200 | — | `text/html; charset=utf-8` |
| <https://www.anthropic.com/news/claude-opus-4-8> | 200 | — | `text/html; charset=utf-8` |
| <https://www.anthropic.com/transparency> | 200 | — | `text/html; charset=utf-8` |
