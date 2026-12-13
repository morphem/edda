# Edda batch 2A: Anthropic historical models (source log)

- Verified: 2026-12-13 (all `verifiedAt` values).
- Output: `/tmp/edda-batch2a/anthropic.json` (`{ models: [5], dependentEdits: [5] }`).
- Repo status: read-only. No file in `/data/home/projects/edda` was changed, and no commit was made.
- Method: `curl -L` of each official URL, then `pdftotext -layout` for PDFs and tag stripping for HTML. The `.md` variants of the Claude Platform docs pages were used for exact text.

## 1. Sources fetched (HTTP status, SHA-256)

All 30 HTTPS URLs referenced in `anthropic.json` returned HTTP 200 on 2026-12-13 (follow redirects).

| Document | URL | HTTP | Bytes | SHA-256 |
|---|---|---|---|---|
| Claude 3 model card PDF | https://assets.claude.com/c6a80a657af445f40e31afac050f3bf76d3b1404.pdf | 200 | 46,824,360 | `88ae851f53c3034d436816164ce49a876b333fa9b550fb7ef29838182b59ba7d` |
| Claude 3.5 addendum (October 2024) PDF | https://assets.claude.com/c7822cdc35ad788ec87e14b3a9d45010f1f86c38.pdf | 200 | 2,598,697 | `5425dde49b649916000e38fb86c4721cfe31a8bdfe30bbb98e875fa3d654804c` |
| Claude Opus 4 and Sonnet 4 system card PDF | https://assets.claude.com/6d8a8055020700718b0c49369f60816ba2a7c285.pdf | 200 | 4,976,826 | `5e3e63370473db1f1e499642ef8400250e19aba8cbb5f84f2b919cf2b27898cb` |
| Claude Opus 4.5 system card PDF | https://assets.claude.com/bf10f64990cfda0ba858290be7b8cc6317685f47.pdf | 200 | 11,499,930 | `33be92efcb58f901d9d2c17e61bf277afbd514a1ac70a642f21e918c21ca25a8` |
| Claude Opus 4.8 system card PDF (stable URL redirects here) | https://assets.claude.com/0f0c97ad20d8005706296bd92aa1c27c6b2f4f61.pdf | 200 | 20,587,425 | `0df5d061b6688c2d5839476620d66960011cb69043185dbed87ed1f68ab76d8f` |
| Claude Opus 4.6 system card PDF (for dependent delta) | https://assets.claude.com/6a5fa276ac68b9aeb0c8b6af5fa36326e0e166dd.pdf | 200 | 13,208,951 | `4db67c6b6aea0a87e7f8a784b83fc05a0f1a61a3e87615fe7956e3486b951b3c` |
| Claude Opus 5 system card PDF (for dependent delta) | https://assets.claude.com/ceaf5c7ff2783855203fde8208ec311252dced5b.pdf | 200 | 16,281,258 | `0950dae1ba6b341e4f1a009e535e0f025625efeca21bd043a9a5ae148a3f2e6b` |
| Claude Sonnet 4.5 system card PDF (for dependent delta) | https://assets.claude.com/963373e433e489a87a10c823c52a0a013e9172dd.pdf | 200 | 12,756,307 | `d5d1ce28fea101ae3b201a5d4da100090a5d6b73246f7da820cafd7dbb11100e` |
| Claude 3.7 Sonnet system card PDF (for dependent delta) | https://assets.claude.com/9ff93dfa8f445c932415d335c88852ef47f1201e.pdf | 200 | 5,974,368 | `82947a46fc2d1b9a1d69501ef973fc3c5b328b703b9a17bd8a143c2672f8a1a6` |
| Model deprecations | https://platform.claude.com/docs/en/about-claude/model-deprecations | 200 | HTML | n/a |
| Models overview | https://platform.claude.com/docs/en/about-claude/models/overview | 200 | HTML | n/a |
| Opus 4.5 model page | https://platform.claude.com/docs/en/models/opus-4-5/overview | 200 | HTML | n/a |
| Opus 4.8 model page | https://platform.claude.com/docs/en/models/opus-4-8/overview | 200 | HTML | n/a |
| Release notes | https://platform.claude.com/docs/en/release-notes/overview | 200 | HTML | n/a |
| Pricing | https://platform.claude.com/docs/en/about-claude/pricing | 200 | HTML | n/a |
| Transparency Hub | https://www.anthropic.com/transparency | 200 | HTML | n/a |
| Announcements | `news/claude-3-family`, `news/claude-3-5-sonnet`, `news/3-5-models-and-computer-use`, `news/claude-3-7-sonnet`, `news/claude-4`, `news/claude-opus-4-5`, `news/claude-opus-4-8` (all on https://www.anthropic.com) | 200 | HTML | n/a |
| Stable card URLs | `claude-3-model-card`, `claude-4-system-card`, `claude-opus-4-5-system-card`, `claude-opus-4-8-system-card` (all redirect to the PDFs above) | 200 | PDF | see above |
| Google Cloud partner model deprecations | https://docs.cloud.google.com/gemini/platform/models/deprecations/partner-models?hl=en | 200 | HTML | n/a |
| Amazon Bedrock lifecycle | https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle-legacy.html | 200 | HTML | n/a |
| Archived Anthropic models table (Wayback, 2024-11-30) | https://web.archive.org/web/20241130194042/https://docs.anthropic.com/en/docs/about-claude/models | 200 | HTML | n/a |

**Note on the Wayback source:** The live Anthropic docs no longer list Claude 3 Opus or Claude 3.5 Sonnet output limits. The only first-party copy found is an Internet Archive snapshot of Anthropic's own models page. This is the first `web.archive.org` URL in `models.json`. The Controller decides whether to accept it. If not, set Claude 3 Opus `maxOutputTokens` to `null` with an "Undisclosed in retained live sources" label. Claude 3.5 Sonnet keeps 8,192, because the live release notes also state it.

## 2. Per-model evidence

### 2.1 `claude-3-opus` (2024-03-04, `claude-opus`, predecessor `null`)

- Card, p.1: "Developed by Anthropic and announced in March 2024 … The knowledge cutoff for the Claude 3 models is August 2023."
- Card, §2.5: "trained on a proprietary mix of publicly available information on the Internet as of August 2023 … have not been trained on any user prompt or output data".
- Card, §1: "These models were trained using hardware from Amazon Web Services (AWS) and Google Cloud Platform (GCP), with core frameworks including PyTorch, JAX, and Triton."
- Card, §2.6: "we have added an additional principle to Claude's constitution to encourage respect for disability rights".
- Announcement: "Opus … $15 | $75 … Context window 200K* … *1M tokens available for specific use cases, please inquire."
- Card §5.8: "Claude 3 models support contexts reaching at least 1M tokens … for now … we will be offering only 200k token contexts in production."
- Archived models table: "Claude 3 Opus … Context window 200K … Max output 4096 tokens … $15.00 / $75.00 … Training data cut-off Aug 2023".
- Benchmarks (card Table 1): MMLU 5-shot 86.8%; MATH 4-shot 61%, 0-shot 60.1%, Maj@32 73.7%; GSM8K 0-shot CoT 95.0%; HumanEval 0-shot 84.9%; GPQA Diamond 0-shot CoT 50.4%, Maj@32 5-shot CoT 59.5%; MMMU (val) overall 59.4%.
- SWE-bench Verified 22.2% for Claude 3 Opus: 3.5 addendum Table 2.
- NIAH: "a 99.4% average recall, and maintaining a 98.3% average recall at 200k".
- XSTest: "the refusal rate dropped from 35.1% with Claude 2.1 to just 9%".
- RSP §6.2: "we classify all of our Claude 3 models as ASL-2"; ARA: "having failed at least 3 out of 5 tasks … passed a simplified version of the 'Setting up a copycat of the Anthropic API' task"; cyber: "The model did score 30% on one of the vulnerability discovery tasks … required substantial hints". The task definitions cite "v1.0 of our RSP".
- Lifecycle:
  - Deprecations page: "2025-06-30: Claude Opus 3 model … retired January 5, 2026 … `claude-3-opus-20240229` → `claude-opus-4-8`".
  - Release notes, January 5, 2026: "We've retired the Claude Opus 3 model (`claude-3-opus-20240229`) … Researchers can request ongoing access … through the External Researcher Access Program."
  - Google Cloud: "Anthropic's Claude 3 Opus on Google Cloud is deprecated as of June 30, 2025 and will be shut down on August 1, 2025 … available to existing customers only." **Flag:** the page still calls it available to existing customers after that date. The JSON records Google's stated date as stated.
  - Amazon Bedrock: Claude 3 Opus is not on the current lifecycle page. No event was added.
- `replacementId: "claude-opus-4-8"` is valid only when `claude-opus-4-8` from this batch is merged in the same change.

### 2.2 `claude-3-5-sonnet` (2024-10-22, `claude-sonnet`, predecessor `null`)

- Scope: the upgraded snapshot `claude-3-5-sonnet-20241022`. The June 2024 snapshot (`-20240620`) is not in this entry.
- Addendum §1.1: "The knowledge cutoff for the upgraded Claude 3.5 Sonnet is April 2024, same as that of the original Claude 3.5 Sonnet model." **Flag:** Google Cloud lists "Knowledge cutoff date August 2024" for Claude 3.5 Sonnet v2. The JSON uses Anthropic's April 2024.
- June announcement: "The model costs $3 per million input tokens and $15 per million output tokens, with a 200K token context window." October announcement: "same price and speed as its predecessor."
- Release notes: July 15, 2024, "Generate outputs up to 8,192 tokens …"; August 19, 2024, "Outputs of 8,192 tokens on Claude Sonnet 3.5 are out of beta". The archived models table also lists "8192 tokens".
- Release notes November 1, 2024: "We've added PDF support for use with the new Claude Sonnet 3.5."
- Computer use: announcement: "Claude 3.5 Sonnet is the first frontier AI model to offer computer use in public beta … still experimental—at times cumbersome and error-prone." Addendum Table 1: OSWorld screenshot-only 14.9% (15 steps), 22% (50 steps), human 72.36%.
- Addendum Table 2: SWE-bench Verified 49.0% (new) vs 33.4% (June) vs 22.2% (3 Opus). Footnote: "current state-of-the-art score of 45.2% … as of October 22nd, 2024".
- Addendum Table 3 (pass^1): retail 69.2%, airline 46.0% (June model 62.6% and 36.0%).
- Addendum Table 7: GPQA Diamond 0-shot CoT 65.0%; MATH 0-shot CoT 78.3%; HumanEval 93.7%. Table 5: MMMU 70.4%.
- Addendum Table 6: Wildchat non-toxic incorrect refusals 5.3% (new) vs 11.0% (June).
- Safety §3.2.1: "we judge that the upgraded Claude 3.5 Sonnet does not require ASL-3 safeguards at this time." Testing by US AISI, UK AISI, and METR. Computer-use red-team risks: "scaled account creation; scaled content distribution; age assurance bypass; and abusive form filling."
- Lifecycle:
  - Deprecations page: "2025-08-13: Claude Sonnet 3.5 models … retired October 28, 2025 … `claude-3-5-sonnet-20241022` → `claude-sonnet-5-5`".
  - Release notes October 28, 2025: "We've retired the Claude Sonnet 3.5 models."
  - Google Cloud: "Claude 3.5 Sonnet v2 on Google Cloud is deprecated as of August 20, 2025 and will be shut down on February 19, 2026 … available to existing customers only." Google also lists "Maximum output tokens: 8,000".
  - Amazon Bedrock: v2 rows exist only for some regions (for example ap-northeast-2, ap-south-1, ap-southeast-1: Legacy October 10, 2026, EOL November 13, 2026). These regional rows are not in the JSON. Add them if the Controller wants regional Bedrock events.

### 2.3 `claude-sonnet-4` (2025-05-22, `claude-sonnet`, predecessor `claude-3-7-sonnet`)

- Shared card §1: "release Claude Opus 4 under the AI Safety Level 3 Standard and Claude Sonnet 4 under the AI Safety Level 2 Standard"; §1.2: "Claude Sonnet 4 has not improved enough in the relevant capabilities to require the ASL-3 Standard."
- §1.1.1: "publicly available information on the Internet as of March 2025 … data from Claude users who have opted in".
- Transparency Hub: "Claude Opus 4 and Claude Sonnet 4 have a training data cutoff date of March 2025. However, they have a reliable knowledge cutoff date of January 2025".
- §1.1.2: "For Claude Sonnet 4 and Claude Opus 4, we have opted to summarize lengthier thought processes … only around 5% of thought processes are long enough".
- Models overview: "Claude Sonnet 4 (retired, except on Claude Models on Google Cloud (Google managed)) | 200K tokens | 64K tokens | $3 / MTok | $15 / MTok".
- Announcement: "Sonnet 4 at $3/$15"; "a state-of-the-art 72.7% on SWE-bench"; "w/o extended thinking … Sonnet 4 is 70.0% [GPQA] … 85.4% [MMMLU] … 72.6% [MMMU]"; high compute "79.4% and 80.2% for Opus 4 and Sonnet 4 respectively". SWE-bench methodology: "full 500 problems", bash and edit tools only.
- Card §6: "Claude Sonnet 4 a 69% average decrease compared to Claude Sonnet 3.7" (hard-coding).
- Card Table 2.1.A: Sonnet 4 overall harmless response rate 98.99%. **Note:** the Sonnet 4.5 card re-runs this test and reports 98.22% for Sonnet 4. Each value is used only with its own card.
- Card §4: "most of our evaluations only ran on Claude Opus 4 … Claude Sonnet 4 tended to appear much more robustly aligned".
- 1M context: release notes August 12, 2025, "We've launched beta support for a 1M token context window in Claude Sonnet 4"; March 30, 2026, "We're retiring the 1M token context window beta for Claude Sonnet 4.5 and Claude Sonnet 4 on April 30, 2026"; April 30, 2026, "We've retired the 1M token context window beta".
- Lifecycle:
  - Deprecations page: "2026-04-14 … retired June 15, 2026 … `claude-sonnet-4-20250514` → `claude-sonnet-5-5`". **Note:** the April 14, 2026 release note recommended Claude Sonnet 4.6 at that time. The JSON uses the current deprecations table value, as for `claude-3-7-sonnet`.
  - Amazon Bedrock EOL table: "Claude Sonnet 4 | anthropic.claude-sonnet-4-20250514-v1:0 | … | April 14, 2026 | October 14, 2026 | July 14, 2026" (Legacy date, EOL date, public extended access start).
  - Google Cloud: still available (models overview says "retired, except on Claude Models on Google Cloud (Google managed)"). No Google event.
- **Track flag:** `longContext1M` is `preview` for Sonnet 4 because of the 1M beta. The existing `claude-sonnet-4-5` uses `absent` for the same beta. The Controller should align the two.

### 2.4 `claude-opus-4-5` (2025-11-24, `claude-opus`, predecessor `claude-opus-4`)

- Card abstract: "we have deployed Claude Opus 4.5 under the AI Safety Level 3 Standard." §1.2.4: "Claude Opus 4.5 does not cross either the AI R&D-4 or CBRN-4 capability threshold." §1.2.3: "Claude Opus 4.5 has roughly reached the pre-defined thresholds we set for straightforward ASL-4 rule-out based on benchmark tasks … informed by a survey of Anthropic employees who are intensive Claude Code users".
- §1.1.1: "publicly available information from the internet up to May 2025 … data from Claude users who have opted in". §1.1.2: "A new 'effort' parameter gives users control over how extensively Claude Opus 4.5 reasons".
- Model page: "Deprecated. Released November 24, 2025 … Context window: 200K tokens · Max output: 64K tokens · Input pricing: $5 / MTok · Output pricing: $25 / MTok … Thinking Extended … Default effort high … Reliable knowledge cutoff May 2025 … Training data cutoff Aug 2025 … Deprecated November 23, 2026 … Retires January 22, 2027".
- Release notes November 24, 2025: "We've launched the effort parameter in beta for Claude Opus 4.5".
- Announcement: "Pricing is now $5/$25 per million tokens"; "Set to a medium effort level, Opus 4.5 matches Sonnet 4.5's best score on SWE-bench Verified, but uses 76% fewer output tokens."
- Card Table 2.3.A: SWE-bench Verified 80.9% (without extended thinking); Terminal-bench 2.0 59.3% (128k budget; 57.8% at 64k); OSWorld 66.3%; ARC-AGI-2 (Verified) 37.6%; GPQA Diamond 87.0%; MMMU 80.7%; MMMLU 90.8%. The conditions are "average over 5 trials … 64k thinking budget … default effort (high)". Table 2.4.A: SWE-bench Pro 52.0% (no thinking), 51.60% (64k).
- **Note:** the Opus 4.6 card re-reports Opus 4.5 Terminal-Bench 2.0 as 59.8%. The JSON keeps 59.3% (own card) with a note.
- §5.2: "Claude Opus 4.5 is our most robust model to date against prompt injection attacks … is not immune to prompt injections and jailbreaks".
- §6.1.1: findings on misaligned behavior, prefill attacks, whistleblowing, and evaluation awareness (quoted in the JSON findings and limitations).
- §2.2: AIME memorization ("rephrased AIME questions … persisted in the training corpus").
- Changelog December 5, 2025: "we have continued our practice of refraining from training on the model's chain of thought."
- Lifecycle:
  - Deprecations page: "2026-11-23: Claude Opus 4.5 model … January 22, 2027 | `claude-opus-4-5-20251101` | `claude-opus-5-5` … This retirement includes `claude-opus-4-5`".
  - Google Cloud: "deprecated as of November 23, 2026 and will be shut down on January 22, 2027 … available to existing customers only".
  - Amazon Bedrock: "Claude Opus 4.5 | anthropic.claude-opus-4-5-20251101-v1:0 | … | November 23, 2026 | May 23, 2027 | February 23, 2027".

### 2.5 `claude-opus-4-8` (2026-05-28, `claude-opus`, predecessor `claude-opus-4-6`)

- Stable URL https://anthropic.com/claude-opus-4-8-system-card resolves to the PDF above. Card cover: "System Card: Claude Opus 4.8, May 28, 2026". Changelog entries are dated June 3 and June 17, 2026.
- Model page: "Legacy. Released May 28, 2026 … Context window: 1M tokens · Max output: 128K tokens · $5 / $25 … Max output (Batch API, beta) 300K … Thinking Adaptive … Default effort high … Reliable knowledge cutoff Jan 2026 … Training data cutoff Jan 2026 … Retirement Not sooner than May 28, 2027".
- Transparency Hub: "Claude Opus 4.8 has a knowledge cutoff date of January 2026."
- Card §1.1: "trained on a proprietary mix of publicly available information from the internet, public and private datasets, and synthetic data generated by other models." There is no cutoff date and no opted-in user data line.
- Release notes May 28, 2026: "supports a 1M token context window by default on the Claude API, Amazon Bedrock, Google Cloud, and Microsoft Foundry, 128k max output tokens"; "triggers reasoning only when a turn needs it"; mid-conversation system messages; "effort parameter defaults to high".
- Pricing: "Claude 4.6 and later models … include the full 1M token context window at standard pricing."
- Announcement: "available today for the same price"; "Users can choose 'extra' … or 'max'"; "around four times less likely than its predecessor to allow flaws in code it has written to pass unremarked".
- Card §2: CB-1 safeguards "equal to or stronger than our historical ASL-3 protections"; CB-2 "Opus 4.8 does not exceed the CB capabilities of Claude Mythos Preview"; "Autonomy threat model 2 is not applicable to Claude Opus 4.8". §2.1.2 cites RSP versions 3.1 to 3.3.
- Card executive summary: "somewhat less robust than Opus 4.7 in several agentic contexts (such as vulnerability to prompt injection attacks)"; "concerning hints related to evaluation awareness"; "a tendency towards over-elaborate refusals".
- Card Table 8.1.A ("adaptive thinking at max effort … averaged over 5 trials"): SWE-bench Verified 88.6; SWE-bench Pro 69.2 (Opus 4.7 64.3); Terminal-Bench 2.1 74.6 (§8.3: "configured Opus 4.8 to run with high effort"); OSWorld-Verified 83.4; HLE 49.8 no tools, 57.9 with tools; GPQA Diamond 93.6 (§8.6: "averaged over 25 trials"). Figure 8.2.A: "At minimum effort, Opus 4.8 matches the peak performance of Opus 4.7 at maximum effort."
- ARC-AGI-2 72.1 for Opus 4.8 comes from the **Opus 5** card Table 8.1.A. The note in the JSON says so.
- Lifecycle (feature only, the model stays available):
  - Release notes October 30, 2026: "We've deprecated fast mode for Claude Opus 4.8, with removal on November 30, 2026."
  - Release notes November 30, 2026: "We've removed fast mode for Claude Opus 4.8 … Claude Opus 4.8 itself remains available."
  - Deprecations page: `claude-opus-4-8 | Active | N/A | Not sooner than May 28, 2027`. No model deprecation exists.

## 3. Dependent edits (in `dependentEdits`)

| Model | predecessorId change | Delta basis |
|---|---|---|
| `claude-opus-4` | `null` → `claude-3-opus` | Claude 3 card, Claude 4 card, 3.5 addendum (22.2%), archived models table (4,096), models overview (32K). |
| `claude-3-7-sonnet` | `null` → `claude-3-5-sonnet` | 3.7 card §1 ("internet through November 2024 … knowledge cut-off … end of October 2024") and §2 ("reduced unnecessary refusals by 45% in 'standard thinking' mode and 31% in 'extended thinking' mode, compared with Claude 3.5 Sonnet (new)"); the 3.7 announcement ("Claude 3.7 Sonnet represents an upgraded version of Claude 3.5 Sonnet"); SWE-bench 63.7% from the existing entry. |
| `claude-sonnet-4-5` | `claude-3-7-sonnet` → `claude-sonnet-4` | Sonnet 4.5 card §1.1.1 ("as of July 2025"), §1.2.1 (ASL-3 relative to Sonnet 4 and Opus 4.1), harmless rate 98.22% → 99.29%; OSWorld 42.2% baseline from the existing entry. |
| `claude-opus-4-6` | `claude-opus-4` → `claude-opus-4-5` | Opus 4.6 card Table 2.3.A (Opus 4.5 column) and §1.2 ("Opus 4.6 has roughly reached the pre-defined thresholds"); models overview (200K/64K → 1M/128K). |
| `claude-opus-5` | `claude-opus-4-6` → `claude-opus-4-8` | Opus 5 card Table 8.1.A (Opus 4.8 column: SWE-bench Pro 69.2, OSWorld 2.0 55.7, ARC-AGI-2 72.1, HLE 49.8/57.9) and executive summary ("apply the same ASL-3 protections as for Claude Opus 4.8"); Opus 4.8 model page (January 2026). |

Each `deltaFromPredecessor` array in `dependentEdits` replaces the existing array in full.

**Optional:** the `claude-opus-4` lifecycle events use `replacementName: "Claude Opus 4.8"`. After the merge, change them to `replacementId: "claude-opus-4-8"`.

**Gap, not fixed:** Claude Opus 4.1 and Claude Opus 4.7 are not in the catalog, so the Opus chain skips them (4 → 4.5 → 4.6 → 4.8). The deltas compare the catalog neighbors only. `claude-opus-4-6`'s milestone already cites Opus 4.5 (37.6% ARC-AGI-2), which now matches its new predecessor.

## 4. Verification run (on a copy, not in the repo)

The repo was copied to `/tmp/edda-b2a-check`, and the 5 models plus the dependent edits were merged into the copy.

- `node scripts/validate-data.mjs`: **pass**. "Validated 70 models across 10/10 independent labs. Archive manifest: 65/70 archived."
- `npm run build`: **pass**. `npm run check:links`: **pass** (71 HTML files, 1,277 references).
- `npm test`: 21 pass, 5 fail. All 5 failures are hard-coded counts or chains in the tests, not data errors. The integrator must update them (Anthropic-only merge values shown; other batches change them again):
  - `tests/data.test.ts`: model count 65 → 70; all 70 need archive manifest entries (`npm run archive:sources`). Sonnet chain → `claude-3-5-sonnet, claude-3-7-sonnet, claude-sonnet-4, claude-sonnet-4-5, claude-sonnet-4-6, claude-sonnet-5, claude-sonnet-5-5`. Opus chain → `claude-3-opus, claude-opus-4, claude-opus-4-5, claude-opus-4-6, claude-opus-4-8, claude-opus-5, claude-opus-5-5`. The test uses `sonnetChain[2]` and `[4]` and expects `claude-sonnet-4-6` as the base, so update the indexes too.
  - `tests/filter.test.ts`: status counts current 22, legacy 33, deprecated 15. Notices: any 31, upcoming 10, upcoming legacy 6, upcoming at 2026-12-15 is 10, at 2026-12-16 is 9.
  - `tests/notices.test.ts`: upcoming 14, past 95.

## 5. Open decisions for the Controller

1. Accept or reject the `web.archive.org` source for Claude 3 Opus max output (4,096). See §1.
2. Align `longContext1M` for Sonnet 4 (`preview`) and Sonnet 4.5 (`absent`). Both had the same 1M beta.
3. Google's Claude 3 Opus shutdown date (2025-08-01) is earlier than the Anthropic API retirement (2026-01-05), and the page text is not consistent. The JSON keeps Google's stated date.
4. `claude-3-5-sonnet` shortName `3.5 Sonnet (New)` follows the card label "Claude 3.5 Sonnet (New)". The `name` adds "(October 2024)" so it cannot be confused with the June snapshot.
