# Edda lifecycle research log

Verification date is 2026-12-11. The review covers all 49 models in catalog commit cb7ccdf. The tables include model-specific changes on the vendor's services, Google Cloud, and Alibaba Cloud or QwenCloud. A cloud event describes only the named provider's offering.

The schema records deprecation, removal, shutdown, routing, and restoration. Initial launches, routine model updates, and open weights that remain published do not create lifecycle events. A single cutover that retires a model and routes its ID is recorded as routing. A future date marks a published schedule. A source may recommend a newer replacement after the original notice.

A blank event list means the checked sources did not establish a dated event in scope. A replacement field appears when the vendor identifies a replacement. Evidence cells quote short vendor excerpts or table values. Text outside quotation marks identifies their context.

The input contains 11 events across six models. All existing records match the cited dates, services, and replacement IDs. They retain their original verification dates. New records use 2026-12-11.

## OpenAI

11 catalog models reviewed. 27 catalog events.

| Model | Date | Kind | Surface | Availability change | Vendor evidence | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-4o` | 2025-08-07 | removed | consumer-app | OpenAI replaced GPT-4o with GPT-5 as ChatGPT rolled out the new default to signed-in users. | “replacing GPT‑4o, OpenAI o3” | [OpenAI introduces GPT-5](https://openai.com/index/introducing-gpt-5/) |
| `openai-o3` | 2025-08-07 | removed | consumer-app | OpenAI replaced o3 with GPT-5 as the new default rolled out to signed-in ChatGPT users. | “replacing GPT‑4o, OpenAI o3” | [OpenAI introduces GPT-5](https://openai.com/index/introducing-gpt-5/) |
| `gpt-4o` | 2025-08-12 | restored | consumer-app | OpenAI restored GPT-4o to the ChatGPT model selector for all paid users after feedback from Plus and Pro users. | “4o is back in the model picker for all paid users by default.” | [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| `openai-o3` | 2025-08-12 | restored | consumer-app | OpenAI gave paid users access to o3 through the Show additional models setting in ChatGPT. | “models like o3” | [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| `gpt-5` | 2025-11-12 | routed | consumer-app | OpenAI began the GPT-5.1 Instant and Thinking rollout. Paid users kept GPT-5 in the Legacy models list. | “GPT‑5 (Instant and Thinking) will remain available” | [OpenAI introduces GPT-5.1](https://openai.com/index/gpt-5-1/) |
| `gpt-5` | 2025-11-12 | announced-deprecation | consumer-app | OpenAI announced a three-month sunset period for GPT-5 Instant and Thinking in ChatGPT. | “The GPT‑5 sunset period” | [OpenAI introduces GPT-5.1](https://openai.com/index/gpt-5-1/) |
| `gpt-4o` | 2025-11-18 | announced-deprecation | api | OpenAI announced the shutdown of the chatgpt-4o-latest API model. | “chatgpt-4o-latest” | [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations) |
| `gpt-5` | 2025-11-19 | routed | consumer-app | OpenAI began the GPT-5.1 Pro rollout. The model selector kept GPT-5 Pro as a legacy option. | “GPT-5.1 Pro” | [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| `gpt-5` | 2025-11-19 | announced-deprecation | consumer-app | OpenAI announced a 90-day sunset period for GPT-5 Pro in ChatGPT. | “before being retired” | [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| `gpt-4o` | 2026-01-29 | announced-deprecation | consumer-app | OpenAI announced the retirement of GPT-4o in ChatGPT on February 13, 2026. | “we will retire GPT‑4o” | [OpenAI GPT-4o retirement announcement](https://openai.com/index/retiring-gpt-4o-and-older-models/) |
| `gpt-4o` | 2026-02-13 | removed | consumer-app | ChatGPT removed GPT-4o from regular chats. Business, Enterprise, and Edu customers retained access in custom GPTs. | “ChatGPT retired the following models” | [OpenAI Help Center model retirement](https://help.openai.com/en/articles/20001051-retiring-gpt-4o-and-other-chatgpt-models) |
| `gpt-5` | 2026-02-13 | removed | consumer-app | ChatGPT removed GPT-5 Instant and Thinking from general use. Enterprise workspaces retained GPT-5 access through February 19. | “GPT-5 (Instant and Thinking)” | [OpenAI Help Center model retirement](https://help.openai.com/en/articles/20001051-retiring-gpt-4o-and-other-chatgpt-models) |
| `gpt-4o` | 2026-02-17 | shutdown | api | OpenAI shut down the chatgpt-4o-latest API model. | “chatgpt-4o-latest” | [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations) |
| `gpt-5` | 2026-02-19 | removed | consumer-app | February 19 was the last date OpenAI gave for ChatGPT Enterprise access to GPT-5 and paid access to GPT-5 Pro. | “through February 19, 2026” | [OpenAI Help Center model retirement](https://help.openai.com/en/articles/20001051-retiring-gpt-4o-and-other-chatgpt-models) |
| `gpt-4o` | 2026-04-03 | removed | consumer-app | ChatGPT ended the GPT-4o exception for custom GPTs on Business, Enterprise, and Edu plans. | “fully retired across all plans” | [OpenAI Help Center model retirement](https://help.openai.com/en/articles/20001051-retiring-gpt-4o-and-other-chatgpt-models) |
| `gpt-4o` | 2026-04-22 | announced-deprecation | api | OpenAI announced the shutdown of the gpt-4o-2024-05-13 API snapshot. | “gpt-4o-2024-05-13” | [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations) |
| `openai-o3` | 2026-05-28 | announced-deprecation | consumer-app | OpenAI announced that ChatGPT would retire o3 on August 26, 2026. | “o3 will be retired from ChatGPT” | [OpenAI model release notes](https://help.openai.com/en/articles/9624314-model-release-notes) |
| `gpt-5` | 2026-06-11 | announced-deprecation | api | OpenAI announced the API shutdown of gpt-5 and gpt-5-2025-08-07. | “gpt-5, gpt-5-2025-08-07” | [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations) |
| `openai-o3` | 2026-06-11 | announced-deprecation | api | OpenAI announced the API shutdown of o3 and o3-2025-04-16. | “o3, o3-2025-04-16” | [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations) |
| `openai-o3` | 2026-08-26 | removed | consumer-app | OpenAI set August 26 as the date to retire o3 from ChatGPT after a 90-day notice period. | “August 26, 2026” | [OpenAI model release notes](https://help.openai.com/en/articles/9624314-model-release-notes) |
| `gpt-5-6-luna` | 2026-10-08 | routed | consumer-app | The Free and Go rollout of GPT-6 Luna in the Chat tab began. GPT-5.6 Luna remained available in Work and Codex. | “Free and Go starting tomorrow” | [October 7 ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| `gpt-4o` | 2026-10-14 | announced-deprecation | api | OpenAI announced the API shutdown of the snapshots gpt-4o-2024-08-06 and gpt-4o-2024-11-20. | “GPT-4o (gpt-4o-2024-08-06, gpt-4o-2024-11-20)” | [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations) |
| `gpt-5-5` | 2026-10-14 | removed | consumer-app | OpenAI retired GPT-5.5 from ChatGPT, ChatGPT Work, and Codex. The API remained available. | “We’re retiring GPT-5.5 from ChatGPT, ChatGPT Work, and Codex.” | [OpenAI model release notes](https://help.openai.com/en/articles/9624314-model-release-notes) |
| `gpt-4o` | 2026-10-23 | shutdown | api | OpenAI shut down the gpt-4o-2024-05-13 API snapshot. | “gpt-4o-2024-05-13” | [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations) |
| `gpt-5` | 2026-12-11 | shutdown | api | OpenAI shuts down the API models gpt-5 and gpt-5-2025-08-07. | “Dec 11, 2026” | [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations) |
| `openai-o3` | 2026-12-11 | shutdown | api | OpenAI shuts down the API models o3 and o3-2025-04-16. | “Dec 11, 2026” | [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations) |
| `gpt-4o` | 2027-01-14 (scheduled) | shutdown | api | OpenAI shuts down the API snapshots gpt-4o-2024-08-06 and gpt-4o-2024-11-20. | “Jan 14, 2027” | [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations) |

No dated events found for `gpt-oss-120b`, `gpt-6-astra`, `gpt-6-2-astra`, `gpt-6-2-sol`, `gpt-6-1-sol`, `gpt-6-luna`.

OpenAI attributed the GPT-4o restoration to feedback from Plus and Pro users. The August 7 release started a rollout to signed-in users. The August 12 note confirms restored access for all paid users. The February 13, 2026 removal applied to regular ChatGPT use. The April 3 exception applied to custom GPTs on Business, Enterprise, and Edu. [GPT-5 launch](https://openai.com/index/introducing-gpt-5/) · [Restoration and retirement account](https://openai.com/index/retiring-gpt-4o-and-older-models/) · [Plan scope](https://help.openai.com/en/articles/20001051-retiring-gpt-4o-and-other-chatgpt-models)

The API table still placed the December 11 shutdowns of GPT-5 and o3 under upcoming shutdowns during verification. The JSON retains the published date. The source does not establish that the endpoints had already stopped responding. GPT-4o speech, transcription, and search variants have their own retirement schedules. [API deprecations](https://developers.openai.com/api/docs/deprecations)

Availability checks covered the [API model list](https://developers.openai.com/api/docs/models), [GPT-6 app access by plan](https://help.openai.com/en/articles/20001354-gpt-6-and-other-models-in-chatgpt), [GPT-6.2 launch](https://openai.com/index/introducing-gpt-6-2-astra-sol/), and [GPT-OSS weights page](https://openai.com/index/introducing-gpt-oss/). GPT-5.5 still has API access. GPT-6.2 introduced changes to Chat alongside continued access to GPT-6 Astra and GPT-6.1 Sol in Work and Codex.

## Anthropic

11 catalog models reviewed. 10 catalog events.

| Model | Date | Kind | Surface | Availability change | Vendor evidence | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `claude-3-opus` (off catalog) | 2025-06-30 | deprecated | api | Anthropic deprecated Claude Opus 3 and announced its API retirement. | “of its upcoming retirement” | [Claude Platform model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) |
| `claude-3-opus` (off catalog) | 2025-06-30 | deprecated | cloud | Google deprecated its managed Claude 3 Opus endpoint. | “deprecated as of June 30, 2025” | [Google Cloud partner model deprecations](https://docs.cloud.google.com/gemini/platform/models/deprecations/partner-models?hl=en) |
| `claude-3-opus` (off catalog) | 2025-08-01 | shutdown | cloud | Google set August 1 as the shutdown date for its managed Claude 3 Opus endpoint. | “shut down on August 1, 2025” | [Google Cloud partner model deprecations](https://docs.cloud.google.com/gemini/platform/models/deprecations/partner-models?hl=en) |
| `claude-3-7-sonnet` | 2025-10-28 | deprecated | api | Anthropic deprecated claude-3-7-sonnet-20250219 and announced its Claude API retirement. | “notified developers” | [Claude Platform model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) |
| `claude-3-7-sonnet` | 2025-11-11 | deprecated | cloud | Google deprecated Claude 3.7 Sonnet on Vertex AI and limited access to existing customers. | “deprecated as of November 11, 2025” | [Google Cloud partner model deprecations](https://docs.cloud.google.com/gemini/platform/models/deprecations/partner-models?hl=en) |
| `claude-3-opus` (off catalog) | 2026-01-05 | shutdown | api | Anthropic retired Claude Opus 3 from general API access. | “retired January 5, 2026” | [Claude Platform model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) |
| `claude-3-7-sonnet` | 2026-02-19 | shutdown | api | Anthropic retired claude-3-7-sonnet-20250219 from the Claude API. | “retired February 19, 2026” | [Claude Platform model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) |
| `claude-3-opus` (off catalog) | 2026-02-25 | access update | api and consumer-app | Anthropic confirmed that paid Claude users can access Opus 3. API access is available by request. February 25 is the publication date. | “still accessible to all paid” | [Anthropic Claude Opus 3 retirement update](https://www.anthropic.com/news/deprecation-updates-opus-3) |
| `claude-opus-4` | 2026-04-14 | deprecated | api | Anthropic deprecated claude-opus-4-20250514 and announced its Claude API retirement. | “Claude Opus 4 models” | [Claude Platform model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) |
| `claude-3-7-sonnet` | 2026-05-11 | shutdown | cloud | Google set May 11 as the shutdown date for its managed Claude 3.7 Sonnet endpoint. | “shut down on May 11, 2026” | [Google Cloud partner model deprecations](https://docs.cloud.google.com/gemini/platform/models/deprecations/partner-models?hl=en) |
| `claude-opus-4` | 2026-06-15 | shutdown | api | Anthropic retired claude-opus-4-20250514 from the Claude API. | “retired June 15, 2026” | [Claude Platform model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) |
| `claude-haiku-4-5` | 2026-10-15 | announced-deprecation | consumer-app | Anthropic announced the removal of Claude Haiku 4.5 from the model selector on the Free, Pro, and Max plans. | “We announced this change on October 15, 2026.” | [Claude Haiku 4.5 model selector retirement](https://support.claude.com/en/articles/17444146-claude-haiku-4-5-was-removed-from-the-model-selector) |
| `claude-haiku-4-5` | 2026-10-29 | removed | consumer-app | Anthropic removed Haiku 4.5 from Claude chat, Cowork, and Design on Free, Pro, and Max plans. Claude switched selected models to Haiku 5.5. | “Claude Haiku 5.5 replaced it.” | [Claude Haiku 4.5 model selector retirement](https://support.claude.com/en/articles/17444146-claude-haiku-4-5-was-removed-from-the-model-selector) |
| `claude-sonnet-4-6` | 2026-12-08 | removed | consumer-app | Anthropic removed Sonnet 4.6 from Claude chat and Cowork for Free, Pro, Max, and Ultra. Continued chats use Sonnet 5.5 or the user's default. | “As of December 8, 2026, you can no longer select Sonnet 4.6” | [Claude Sonnet 4.6 model selector retirement](https://support.claude.com/en/articles/18537562-claude-sonnet-4-6-is-leaving-the-model-selector-and-model-list) |
| `claude-sonnet-4-6` | 2026-12-17 (scheduled) | removed | consumer-app | Anthropic plans to remove Sonnet 4.6 from the Claude Code model list for Pro, Max, and Ultra. Team and Enterprise keep access. | “Starting December 17, Sonnet 4.6 no longer appears” | [Claude Sonnet 4.6 model selector retirement](https://support.claude.com/en/articles/18537562-claude-sonnet-4-6-is-leaving-the-model-selector-and-model-list) |

No dated events found for `claude-opus-4-6`, `claude-opus-5`, `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`, `claude-fable-5-2`, `claude-fable-5-1`.

The Claude API table covers Anthropic-operated services. Google publishes its separately managed retirement dates. Anthropic labels the older active models as legacy in the model documentation. The dates listed as “not sooner than” are support commitments. The Opus 3 access update is dated February 25, 2026. It gives no date for a restoration or the start of API access by request. [Claude Platform lifecycle](https://platform.claude.com/docs/en/about-claude/model-deprecations) · [Claude model overview](https://platform.claude.com/docs/en/about-claude/models/overview) · [Claude app changelog](https://claude.com/changelog) · [Opus 3 access update](https://www.anthropic.com/news/deprecation-updates-opus-3) Anthropic also lists Fable 5.1 and Fable 5.2 in the app selector on paid plans. [Fable model access by plan](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan)

## Google

6 catalog models reviewed. 11 catalog events.

| Model | Date | Kind | Surface | Availability change | Vendor evidence | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-2-5-pro` | 2025-06-26 | routed | api | Google routed the March 25 and May 6 preview model IDs to stable gemini-2.5-pro. | “redirecting to the latest stable version” | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| `gemini-2-5-pro` | 2025-06-26 | shutdown | api | Google shut down the gemini-2.5-pro-exp-03-25 endpoint. | “`gemini-2.5-pro-exp-03-25` is shut down.” | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| `gemini-2-5-pro` | 2025-11-04 | announced-deprecation | api | Google announced the shutdown of the March 25, May 6, and June 5 Gemini 2.5 Pro preview IDs. | “Deprecation announcement” | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| `gemini-2-5-pro` | 2025-12-02 | shutdown | api | Google set December 2 as the shutdown date for the March 25, May 6, and June 5 Gemini 2.5 Pro preview IDs. | “December 2, 2025” | [Gemini API deprecations](https://ai.google.dev/gemini-api/docs/deprecations) |
| `gemini-2-5-pro` | 2026-10-20 | shutdown | cloud | Google retired the stable Gemini 2.5 Pro model on Vertex AI. | “This model is being retired on October 20th, 2026.” | [Google Cloud Gemini 2.5 Pro model page](https://docs.cloud.google.com/gemini/platform/models/gemini/2-5-pro) |
| `gemini-2-5-pro` | 2026-10-20 | removed | cloud | Google removed Gemini 2.5 Pro from Gemini Enterprise in the Canada and Japan in-country regions. | “will be removed from the Gemini Enterprise app” | [Gemini Enterprise release notes](https://docs.cloud.google.com/gemini/enterprise/docs/release-notes?hl=en) |
| `gemini-2-5-pro` | 2026-11-02 | deprecated | api | Google deprecated gemini-2.5-pro and removed it from the Google AI Studio model selector. | “no longer available to select” | [Gemini API changelog, 2026-11-02](https://ai.google.dev/gemini-api/docs/changelog) |
| `gemini-2-5-pro` | 2026-12-01 | routed | api | API requests to gemini-2.5-pro route automatically to Gemini 3.8 Flash. | “automatically route to” | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| `gemini-4-argon` | 2026-12-01 | deprecated | api | Google deprecated gemini-4-argon and announced automatic routing to Gemini 4 Carbon at Carbon rates. | “Gemini 4 Argon deprecation” | [Gemini API changelog, 2026-12-01](https://ai.google.dev/gemini-api/docs/changelog) |
| `gemini-4-argon` | 2026-12-15 (scheduled) | routed | api | API requests to gemini-4-argon route automatically to Gemini 4 Carbon. | “automatically route to” | [Gemini API deprecations](https://ai.google.dev/gemini-api/docs/deprecations) |
| `gemini-4-argon` | 2026-12-15 (scheduled) | removed | api | Google plans to remove Gemini 4 Argon from the Google AI Studio model selector. | “no longer be available to select in Google AI Studio” | [Gemini API deprecations](https://ai.google.dev/gemini-api/docs/deprecations) |

No dated events found for `gemini-3-8-flash`, `gemini-4-carbon`, `gemini-4-hydrogen`, `gemini-4-neon`.

Google describes a May 2025 redirection from the March Gemini 2.5 Pro preview to the May preview. The May 6 changelog gives the publication date and leaves the switch date unspecified. The June 26 entry gives an effective date for redirection to the stable model. [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)

Google Cloud documents the October 20, 2026 retirement of Gemini 2.5 Pro separately from the December 1 Gemini API routing. Google Cloud still lists Gemini 4 Argon. An earliest possible retirement date for a Cloud model does not establish a shutdown date. Checked the current Gemini 3.8 Flash, 4 Carbon, 4 Hydrogen, and 4 Neon entries and the Gemini app release notes. [Google Cloud versions](https://docs.cloud.google.com/gemini/platform/models/model-versions?hl=en) · [Gemini API deprecations](https://ai.google.dev/gemini-api/docs/deprecations) · [Gemini app release notes](https://gemini.google/release-notes/)

## Meta

5 catalog models reviewed. 2 catalog events.

| Model | Date | Kind | Surface | Availability change | Vendor evidence | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `llama-4-maverick` | 2027-03-01 (scheduled) | shutdown | cloud | QwenCloud plans to shut down its hosted Llama 4 Maverick Instruct model on March 1, 2027. | “on March 1, 2027” | [QwenCloud retirement notice](https://docs.qwencloud.com/changelog/model-deprecations/2345) |
| `llama-4-scout` | 2027-03-01 (scheduled) | shutdown | cloud | QwenCloud plans to shut down its hosted Llama 4 Scout Instruct model on March 1, 2027. | “on March 1, 2027” | [QwenCloud retirement notice](https://docs.qwencloud.com/changelog/model-deprecations/2345) |

No dated events found for `llama-3-1-405b-instruct`, `muse-spark-open`, `muse-ember-1-1`.

Meta's LlamaCon announcement establishes the hosted preview for Llama 4. Meta's old product pages now redirect to its developer site. The vendor model cards still list the [Llama 3.1 405B Instruct weights](https://huggingface.co/meta-llama/Llama-3.1-405B-Instruct), [Llama 4 Maverick weights](https://huggingface.co/meta-llama/Llama-4-Maverick-17B-128E-Instruct), [Llama 4 Scout weights](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct), and [Muse Spark Open weights](https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B). Meta lists Muse Ember 1.1 on its model page. [LlamaCon announcement](https://ai.meta.com/blog/llamacon-llama-news/) · [Meta Muse Ember](https://dev.meta.ai/models/muse-ember)

## xAI

3 catalog models reviewed. 2 catalog events.

| Model | Date | Kind | Surface | Availability change | Vendor evidence | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `grok-3` | 2026-05-15 | routed | api | xAI retired grok-3 at noon Pacific time. It began to route requests for that API model ID to Grok 4.3. | “will automatically redirect to `grok-4.3`” | [xAI May 15 model retirement guide](https://docs.grok.com/developers/migration/may-15-retirement) |
| `grok-4` | 2026-05-15 | routed | api | xAI retired grok-4-0709 at noon Pacific time. It began to route requests for that API model ID to Grok 4.3. | “will automatically redirect to `grok-4.3`” | [xAI May 15 model retirement guide](https://docs.grok.com/developers/migration/may-15-retirement) |

No dated events found for `grok-4-7`.

The retirement guide gives one cutover for each model with a retirement and a redirect. Grok 3 requests use `none` reasoning effort on Grok 4.3. Grok 4 requests use `low`. The guide does not state its publication date. [xAI retirement guide](https://docs.grok.com/developers/migration/may-15-retirement) · [xAI API release notes](https://docs.grok.com/developers/release-notes) · [Grok 4.7 model page](https://docs.grok.com/developers/models/grok-4.7) · [Grok app changelog](https://grok.com/product/grok/changelog)

## DeepSeek

4 catalog models reviewed. 6 catalog events.

| Model | Date | Kind | Surface | Availability change | Vendor evidence | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `deepseek-v3` | 2025-03-24 | routed | api | DeepSeek changed the model behind deepseek-chat from the original V3 release to DeepSeek V3-0324. | “`deepseek-chat` Model Upgraded to DeepSeek-V3-0324” | [DeepSeek API changelog](https://api-docs.deepseek.com/updates/) |
| `deepseek-r1` | 2025-05-28 | routed | api | DeepSeek changed the model behind deepseek-reasoner from the original R1 release to DeepSeek R1-0528. | “`deepseek-reasoner` Model Upgraded to DeepSeek-R1-0528” | [DeepSeek API changelog](https://api-docs.deepseek.com/updates/) |
| `deepseek-v3` | 2026-06-08 | announced-deprecation | cloud | Alibaba Cloud announced the Model Studio retirement of deepseek-v3 on October 10, 2026. | “将于 2026 年 10 月 10 日对下表中的快照模型进行下线处理” | [Alibaba Cloud legacy snapshot retirement notice](https://www.aliyun.com/notice/118345) |
| `deepseek-r1` | 2026-09-21 | routed | cloud | Alibaba Cloud OpenSearch stopped serving DeepSeek R1 and forwards requests for its ID to Qwen3.8 Flash. | “automatically routed to the recommended replacement models” | [Alibaba Cloud OpenSearch model retirement notice](https://www.alibabacloud.com/help/en/open-search/search-platform/product-overview/announcement-intelligent-open-search-opensearch-ai-search-open-platform-partial) |
| `deepseek-r1` | 2026-10-10 | shutdown | cloud | Alibaba Cloud ended hosted inference for deepseek-r1 on Model Studio. | “the relevant models will officially cease service” | [Alibaba Cloud postponed legacy model retirements](https://www.alibabacloud.com/en/notice/model_studio_notice_on_the_postponed_retirement_of_selected_legacy_models_7d0?_p_lc=1) |
| `deepseek-v3` | 2026-10-10 | shutdown | cloud | Alibaba Cloud ended hosted inference for deepseek-v3 on Model Studio. | “不再支持模型推理” | [Alibaba Cloud legacy snapshot retirement notice](https://www.aliyun.com/notice/118345) |

No dated events found for `deepseek-v4-pro-0813`, `deepseek-v4-1-flash-1017`.

DeepSeek's dated changelog gives March 24 for the V3 endpoint change. The release post index labels the V3-0324 release March 25. The May 28 R1 post links to the new model in chat but does not establish a separate removal date for the first R1 checkpoint. DeepSeek later ended the shared `deepseek-chat` and `deepseek-reasoner` aliases after they served the V4 Flash family. Those later aliases did not serve the original V3 or R1 at retirement. [DeepSeek changelog](https://api-docs.deepseek.com/updates/) · [R1-0528 announcement](https://api-docs.deepseek.com/news/news250528/) · [DeepSeek V4 Preview announcement](https://api-docs.deepseek.com/news/news260424/)

DeepSeek confirmed continued service for V4 Pro beyond September 14. Both V4-Pro-0813 and V4.1-Flash-1017 appear in the current pricing table. Earlier Flash versions routed to the 1017 model. Its row in the catalog refers to the receiving model. [DeepSeek API changelog](https://api-docs.deepseek.com/updates/) · [Current model IDs and pricing](https://api-docs.deepseek.com/quick_start/pricing/)

## Alibaba Cloud / Qwen

3 catalog models reviewed. 3 catalog events.

| Model | Date | Kind | Surface | Availability change | Vendor evidence | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3-235b-a22b` | 2026-06-08 | announced-deprecation | cloud | Alibaba Cloud announced the Model Studio retirement of qwen3-235b-a22b on October 10, 2026. | “将于 2026 年 10 月 10 日对下表中的快照模型进行下线处理” | [Alibaba Cloud legacy snapshot retirement notice](https://www.aliyun.com/notice/118345) |
| `qwen3-235b-a22b` | 2026-09-21 | routed | cloud | Alibaba Cloud OpenSearch stopped serving Qwen3-235B-A22B and forwards requests for its ID to Qwen3.8 Flash. | “automatically routed to the recommended replacement models” | [Alibaba Cloud OpenSearch model retirement notice](https://www.alibabacloud.com/help/en/open-search/search-platform/product-overview/announcement-intelligent-open-search-opensearch-ai-search-open-platform-partial) |
| `qwen3-235b-a22b` | 2026-10-10 | shutdown | cloud | Alibaba Cloud Model Studio ended hosted inference for qwen3-235b-a22b. It recommended qwen3.7-plus. | “将于 2026 年 10 月 10 日对下表中的快照模型进行下线处理” | [Alibaba Cloud legacy snapshot retirement notice](https://www.aliyun.com/notice/118345) |

No dated events found for `qwen4-max`, `qwen4-35b-a3b`.

The Alibaba Cloud snapshot notice dates the Model Studio change. The OpenSearch notice gives a separate cutover for the same model ID on that service. The vendor still publishes the Qwen3 weights. Alibaba retired the Qwen4-Max preview and routed its calls to the stable Qwen4-Max. The stable catalog model is the replacement. [Qwen3 weights](https://huggingface.co/Qwen/Qwen3-235B-A22B) · [Qwen4-Max](https://www.alibabacloud.com/help/en/model-studio/qwen4-max) · [QwenCloud model updates](https://docs.qwencloud.com/changelog/models) · [Qwen4-35B-A3B](https://docs.qwencloud.com/models/qwen4-35b-a3b)

## Moonshot / Kimi

2 catalog models reviewed. 4 catalog events.

| Model | Date | Kind | Surface | Availability change | Vendor evidence | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `kimi-k2-5` | 2026-07-16 | removed | api | Moonshot stopped offering Kimi K2.5 to new API accounts when it launched Kimi K3. | “no longer offered to newly registered users” | [Kimi API Platform changelog](https://platform.kimi.ai/docs/platform-changelog) · [K3 release date](https://www.kimi.com/en/blog/) |
| `kimi-k2-5` | 2026-08-31 | shutdown | api | Moonshot shut down the Kimi K2.5 API. Requests for kimi-k2.5 return HTTP 404. | “`kimi-k2.5` was officially discontinued on **August 31, 2026**” | [Kimi API Platform model list](https://platform.kimi.ai/docs/models.md) · [Archived vendor text](https://web.archive.org/web/20261104061006id_/https://platform.kimi.ai/docs/models.md) |
| `kimi-k2-5` | 2026-08-31 | shutdown | cloud | Alibaba Cloud ended inference and fine-tuning for the partner-supplied kimi/kimi-k2.5 model. | “inference and fine-tuning retired” | [Alibaba Cloud Model Studio model retirement list](https://help.aliyun.com/en/model-studio/model-depreciation) |
| `kimi-k2-5` | 2027-03-01 (scheduled) | shutdown | cloud | QwenCloud plans to shut down its separate kimi-k2.5 model on March 1, 2027. | “on March 1, 2027” | [QwenCloud retirement notice](https://docs.qwencloud.com/changelog/model-deprecations/2345) |

No dated events found for `kimi-k3-1-pro`.

The July cutoff for new accounts occurred at the Kimi K3 API launch. The research blog index gives July 16. The live platform changelog confirms the August retirement and the HTTP 404 response. Moonshot's archived official model list supplies the exact day and now recommends Kimi K3.1 Pro. The changelog's replacement for the August shutdown is Kimi K3. The Alibaba Cloud ID `kimi/kimi-k2.5` and the QwenCloud ID `kimi-k2.5` have separate schedules. [Kimi research blog index](https://www.kimi.com/en/blog/) · [Kimi Platform changelog](https://platform.kimi.ai/docs/platform-changelog) · [Archived Moonshot model list](https://web.archive.org/web/20261104061006id_/https://platform.kimi.ai/docs/models.md) · [QwenCloud retirement notice](https://docs.qwencloud.com/changelog/model-deprecations/2345)

## Z.ai / Zhipu

3 catalog models reviewed. 1 catalog events.

| Model | Date | Kind | Surface | Availability change | Vendor evidence | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5` | 2027-03-01 (scheduled) | shutdown | cloud | QwenCloud plans to shut down its hosted GLM-5 model on March 1, 2027. | “on March 1, 2027” | [QwenCloud retirement notice](https://docs.qwencloud.com/changelog/model-deprecations/2345) |

No dated events found for `glm-5-3`, `glm-5-4`.

The QwenCloud notice applies to its hosted GLM-5 offering. Z.ai lists GLM-5.3 and GLM-5.4 in its own pricing and documentation. The GLM-5.4 migration guide recommends migration and gives no retirement date for GLM-5.3. The GLM-5 weights remain published. [Z.ai release notes](https://docs.z.ai/release-notes/new-released) · [Z.ai pricing](https://docs.z.ai/guides/overview/pricing) · [GLM-5.4 migration guide](https://docs.z.ai/guides/overview/migrate-to-glm-new) · [GLM-5 weights](https://huggingface.co/zai-org/GLM-5)

## MiniMax

1 catalog models reviewed. 0 catalog events.

| Model | Date | Kind | Surface | Availability change | Vendor evidence | Source |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | No dated lifecycle event found. | — | See the vendor checks below. |

No dated events found for `minimax-m4`.

MiniMax lists M4 in its model announcement and API documentation. The M4 weights and report remain published in MiniMax's project repository. [MiniMax M4 announcement](https://www.minimax.io/blog/m4) · [MiniMax API text generation](https://platform.minimax.io/docs/guides/text-generation) · [MiniMax M4 repository](https://github.com/MiniMax-AI/MiniMax-M4)

## Unverified claims and dates

- **UNVERIFIED — Meta Llama API public preview shutdown on 2026-07-06.** Haystack and Spheron give this date for Meta's hosted service. Meta's model and product pages checked for this report give no shutdown date. A redirect from the old developer page does not establish the date. Available evidence links the preview to Llama 4. It does not establish inclusion of Llama 3.1 405B. [Meta launch](https://ai.meta.com/blog/llamacon-llama-news/) · [Haystack report](https://haystack.deepset.ai/integrations/meta_llama) · [Spheron report](https://www.spheron.network/blog/meta-shut-down-the-llama-api-self-hosting-llama-is-now-offic/)
- **UNVERIFIED on a Moonshot-owned domain — the 2026-08-04 Kimi K2.5 notice.** Moonshot's own Weibo account published the date and August 31 schedule. Sina reproduces that official-account post. Moonshot's current domain confirms the shutdown, and its archived model list dates it to August 31. The August 4 notice stays in this log. [Moonshot's account feed on Sina](https://www.sina.cn/media/7909392214) · [Archived Moonshot documentation](https://web.archive.org/web/20261104061006id_/https://platform.kimi.ai/docs/models.md)
- **UNVERIFIED — the effective day of the May 2025 Gemini 2.5 Pro preview redirect** and **the exact date of any Gemini app removal of Gemini 2.5 Pro.** Google's launch and changelog confirm newer versions and the June API replacement. The sources checked do not give an exact date for either of these changes. [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) · [Gemini app release notes](https://gemini.google/release-notes/)
- **UNVERIFIED — the exact app removal dates for Claude 3.7 Sonnet and Claude Opus 4 and a separate restoration date for Claude 3 Opus.** The API has documented retirement dates. The Opus 3 update establishes limited access as of publication. [Claude Platform deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) · [Claude app changelog](https://claude.com/changelog) · [Opus 3 access update](https://www.anthropic.com/news/deprecation-updates-opus-3)
- **UNVERIFIED — Gemini app cutovers reported by users.** Community posts report that Gemini 4 Neon replaced Gemini 4 Argon on November 18 and that Gemini 4 Hydrogen replaced Gemini 3.8 Flash. The posts are user reports on Google's support site. Ars Technica also reports the Flash replacement. The vendor announcements establish the rollouts of the new models. [Argon community report](https://support.google.com/gemini/thread/478758289/gemini-feature-removed-without-notice-or-reason-why?hl=en-GB) · [3.8 Flash community report](https://support.google.com/gemini/thread/478006293/50-reduction-in-workflow-from-3-8-flash-to-hydrogen?hl=en-AU) · [Ars Technica report](https://arstechnica.com/google/2026/11/google-rolls-out-gemini-4-hydrogen-finally-replacing-3-8-flash/)
