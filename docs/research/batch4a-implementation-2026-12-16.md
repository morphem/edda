# Batch 4a implementation (2026-12-16)

Scope: priority-1 (2026) additions from the [Batch 4 gap audit](batch4-gap-audit-2026-12-16.md) for DeepSeek, Qwen, Meta, xAI, Zhipu, Moonshot, and MiniMax. The scope also includes lineage fixes, source URL fixes, and Terminal-Bench normalization. Release `0.12.0`, not committed. All new claims have `verifiedAt` 2026-12-16.

## Added models (23)

DeepSeek 2 · Qwen 4 · Meta 6 · xAI 3 · Zhipu 3 · Moonshot 2 · MiniMax 3. Totals: 155 models, 29 families, 155/155 archived, 208 lifecycle notices across 70 models, 28 Kvasir links.

| ID | Name | Release | Predecessor | Status | Primary source |
|---|---|---|---|---|---|
| `deepseek-v4-flash` | DeepSeek-V4-Flash | 2026-04-24 | `deepseek-v3-2` | legacy | https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash |
| `deepseek-v4-1-flash` | DeepSeek-V4.1-Flash | 2026-09-10 | `deepseek-v4-flash` | legacy | https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash |
| `qwen3-7-max` | Qwen3.7-Max | 2026-05-21 | `qwen3-5-397b-a17b` | legacy | https://www.alibabacloud.com/blog/qwen3-7-the-agent-frontier_603154 |
| `qwen3-6-35b-a3b` | Qwen3.6-35B-A3B | 2026-04-16 | `qwen3-5-397b-a17b` | legacy | https://huggingface.co/Qwen/Qwen3.6-35B-A3B |
| `qwen3-8-flash-next` | Qwen3.8-Flash-Next | 2026-08-26 | none | legacy | https://huggingface.co/Qwen/Qwen3.8-Flash-Next |
| `qwen3-coder-next` | Qwen3-Coder-Next | 2026-01-30 | none | legacy | https://huggingface.co/Qwen/Qwen3-Coder-Next |
| `muse-spark` | Muse Spark | 2026-04-08 | none | legacy | https://ai.meta.com/static-resource/muse-spark-safety-and-preparedness-report/ |
| `muse-spark-1-1` | Muse Spark 1.1 | 2026-07-09 | `muse-spark` | legacy | https://research.meta.ai/static/muse-spark-1-1-evaluation-report |
| `muse-spark-1-2` | Muse Spark 1.2 | 2026-08-05 | `muse-spark-1-1` | legacy | https://research.meta.ai/blog/introducing-muse-code-and-muse-spark-1-2 |
| `muse-spark-1-3` | Muse Spark 1.3 | 2026-09-02 | `muse-spark-1-2` | current | https://research.meta.ai/static/muse-spark-1-3-evaluation-report |
| `muse-ember` | Muse Ember 1.0 | 2026-11-09 | none | legacy | https://research.meta.ai/blog/muse-ember |
| `muse-glimmer-30b` | Muse Glimmer 30B | 2026-08-10 | none | current | https://huggingface.co/meta-models/Muse-Glimmer-30B |
| `grok-4-20` | Grok 4.20 | 2026-03-10 | `grok-4-1` | legacy | https://data.x.ai/2026-04-07-grok-4-20-model-card.pdf |
| `grok-voice-1` | Grok Voice 1.0 | 2026-04-23 | none | legacy | https://spacexsi.com/news/grok-voice-think-fast-1 |
| `grok-voice-2` | Grok Voice 2.0 | 2026-07-29 | `grok-voice-1` | deprecated | https://spacexsi.com/news/grok-voice-think-fast-2 |
| `glm-4-7` | GLM-4.7 | 2025-12-22 | `glm-4-6` | legacy | https://huggingface.co/zai-org/GLM-4.7 |
| `glm-5-1` | GLM-5.1 | 2026-04-07 | `glm-5` | legacy | https://huggingface.co/zai-org/GLM-5.1 |
| `glm-5-3-flash` | GLM-5.3-Flash | 2026-08-26 | `glm-5-2` | current | https://huggingface.co/zai-org/GLM-5.3-Flash |
| `kimi-k2-6` | Kimi K2.6 | 2026-04-20 | `kimi-k2-5` | legacy | https://huggingface.co/moonshotai/Kimi-K2.6 |
| `kimi-k2-7-code` | Kimi K2.7 Code | 2026-06-11 | `kimi-k2-6` | current | https://huggingface.co/moonshotai/Kimi-K2.7-Code |
| `minimax-m2-1` | MiniMax M2.1 | 2025-12-22 | `minimax-m2` | legacy | https://huggingface.co/MiniMaxAI/MiniMax-M2.1 |
| `minimax-m2-7` | MiniMax M2.7 | 2026-03-18 | `minimax-m2-5` | legacy | https://huggingface.co/MiniMaxAI/MiniMax-M2.7 |
| `minimax-m3-1-flash` | MiniMax M3.1 Flash | 2026-10-19 | `minimax-m3` | current | https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash |

New families: `qwen-coder`, `muse-glimmer`, `grok-voice`. Grok Voice uses `audio` in `modalitiesIn` and `modalitiesOut`.

## Lineage changes to existing entries

Each new link has a sourced `deltaFromPredecessor`. All chains stay acyclic and chronological.

| Model | Old predecessor | New predecessor |
|---|---|---|
| `deepseek-v4-1-flash-1017` | `deepseek-v4-pro-0813` | `deepseek-v4-1-flash` (new base) |
| `qwen4-35b-a3b` | `qwen3-235b-a22b` | `qwen3-8-flash-next` |
| `qwen3-8-2-4t-a95b` | `qwen3-5-397b-a17b` | `qwen3-7-max` |
| `glm-5` | `glm-4-6` | `glm-4-7` |
| `glm-5-2` | `glm-5` | `glm-5-1` |
| `kimi-k3` | `kimi-k2-5` | `kimi-k2-6` |
| `minimax-m2-5` | `minimax-m2` | `minimax-m2-1` |
| `minimax-m3` | `minimax-m2-5` | `minimax-m2-7` |
| `grok-4-5` | `grok-4-1` | `grok-4-20` |
| `muse-ember-1-1` | none | `muse-ember` (Muse Ember 1.0) |
| `muse-wonder` | none | `muse-spark-1-3` (review flag below) |

`muse-spark-open` keeps a null predecessor. The 7 older null predecessors (parents `kimi-k2`, `minimax-m1`, `grok-2`, `glm-4-32b-0414`, `deepseek-v2-5`, `qwen2-5-max`, `llama-3-70b-instruct`) stay null: no parent is in the catalog. Batch 4b adds the parents.

## Source fixes

- `x.ai/news/*` now returns 308 to `spacexsi.com/news/*`. Titles and dates on the new URLs match. Changed: `grok-2` (secondary), `grok-3` (primary, re-archived), `grok-4` (2 links), `grok-4-1`, `grok-4-6`, `grok-4-7`.
- Llama 4 Maverick and Scout: the dead downloads link is now "Meta Llama 4 models and downloads", `https://dev.meta.ai/llama/models/llama-4`.
- `muse-wonder`: blog URL changed to `https://research.meta.ai/blog/muse-wonder`.
- `minimax-m4`: the removed `text-m3-function-call.md` link is now `https://platform.minimax.io/docs/guides/text-generation.md#tool-calling` (tool-calling content verified).

## Terminal-Bench normalization

- One spelling: `Terminal-Bench <version>`. Renamed rows: `claude-opus-4` ("Terminal-bench"), `claude-opus-4-5` ("Terminal-bench 2.0"), `deepseek-v4-pro-0813` ("Terminal Bench 2.1"), and `gemini-4-neon` plus `deepseek-v4-1-flash-1214` ("Terminal-Bench-Science 0.1" is the vendor name and is kept as one name).
- `muse-ember-1-1` keeps "Terminal-Bench 4.1-AA": `-AA` is the Meta suffix for its Artificial Analysis runs.
- Unversioned rows: `claude-haiku-4-5` (2 rows), `claude-opus-4`, `glm-4-5`, `deepseek-v3-1`, `minimax-m2`. The sources were read again and do not give a version. Each row now has the note "The source does not state the Terminal-Bench version." No score changed.

## Traps and decisions

- **Qwen3.7-Max date:** the qwen.ai blog needs scripts to render. The Alibaba Cloud repost is dated 2026-05-21 and says the API is "coming soon". The Model Studio snapshot is 2026-05-20; snapshot 2026-06-08 adds vision. Release date used: 2026-05-21.
- **Repository dates:** Qwen3-Coder-Next (2026-01-30) and Kimi K2.7 Code (2026-06-11) use the Hugging Face repository date. No vendor post gives a release day.
- **Chart images:** Qwen3-Coder-Next and GLM-5.3-Flash benchmark values come from the vendor chart images in their cards.
- **Qwen3.8-Flash-Next** compares against Qwen3.7-Plus (not in the catalog). Predecessor stays null.
- **DeepSeek-V4.1-Flash NL2Repo-Bench:** the card says 64.0, the changelog says 65.4. The card value is used with a note.
- **DeepSeek-V4-Flash-0731 and V4-Flash-Vision-Exp** are snapshots without own cards. They are `routed` lifecycle events and a milestone on `deepseek-v4-flash`.
- **Muse Spark naming:** API docs call 1.1 the "original version". The 1.1 report calls the April model "Muse Spark 1.0". The 1.3 report compares with 1.1. The 1.3 versus 1.2 values come from `dev.meta.ai/models/muse-spark` (1.3 at max effort, 1.2 at xhigh effort).
- **Muse Spark and Llama 4:** the launch post calls Llama 4 Maverick "our previous model". No cross-family link was added; the claim is in `trainingNotes`.
- **Muse Wonder link (review):** the post uses Muse Spark 1.3 as the reference trend in its generalization plot and says Wonder builds on larger bases. The link to `muse-spark-1-3` is a judgment call.
- **Muse contributor variants** were removed on 2026-12-16. Not recorded: the validator rejects a same-day removal on a `current` model.
- **Grok Voice tau-voice:** 67.3% on the 1.0 launch leaderboard, but 52.1% in the Artificial Analysis run in the 2.0 post. Both keep their source note. Grok Voice 3.0 has no post; it appears only as `replacementName` on the 2.0 deprecation event.
- **Grok 4.5 card** compares with Grok 4.3 (not in the catalog), not with Grok 4.20.
- **MiniMax M2 Terminal-Bench:** the M2.1 card gives M2 Terminal-Bench 2.0 = 30.0. The catalog M2 row (46.3) is unversioned. The values are not comparable.
- **MiniMax M3.1 Flash:** a claim that M2.5 and M2.7 API traffic routes to it was not verified. No lifecycle event was added.
- **Dates:** GLM-5.1 uses the Z.ai release-notes date (2026-04-07). MiniMax M2.1 uses 2025-12-22 from the platform release notes (the blog says 2025-12-23).

## Skipped

| Item | Reason |
|---|---|
| Qwen3.6-Plus, Qwen3.7-Plus, Grok 4.3 | API-only, no card |
| DeepSeek-V4-Flash-0731 | Lifecycle event on `deepseek-v4-flash` |
| V4-Flash-Vision-Exp, DSpark variants, Qwen3.8-27B, Qwen3.7-Flash, GLM-4.7-Flash, MiniMax M2-her | Variants with low value |
| Muse Wonder Full, unnamed specialized Muse models, MobileLLM, Llama 4 Behemoth | No separate card or not released |
| Grok 4.7 Fast, Grok Build 0.1, Kimi K2.8 Preview | No card |
| Qwen 2026 omni or voice model | None with a card found; Qwen3-Omni-30B-A3B (2025-09) goes to Batch 4b |
| Qwen3-2507 and Kimi K2-0905 snapshot events | 2025 scope (Batch 4b); K2 parent missing |
| Decision models | Parked by the owner |

## Verification

`npm test` 32/32 · `validate:data` 155 models, 155/155 archived · `build` · `check:links` (157 HTML files) · `render:nginx` · X1-255 `screens` pass.
