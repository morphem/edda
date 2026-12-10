# Round A dependent catalog edits

Verified on 2026-12-10 UTC. Apply these proposals after adding the six Round A entries. Dates of API notices and shutdowns describe availability on that surface.

## Claude Fable 5.2

Set `predecessorId` to `claude-fable-5-1` (2026-09-01 → 2026-11-09). Replace `deltaFromPredecessor` with these lines.

- SWE-bench Pro rose from 81.2% to 93.0% at max effort in Anthropic’s comparison.
- Humanity’s Last Exam without tools rose from 60.9% to 73.2% in Anthropic’s comparison.
- FrontierCode 2.0 rose from 32.4% to 49.1% at xhigh, the best tested effort for both models.
- The Remote Labor Index automation rate rose from 17.9% to 41.3%. Scale AI used high effort, a 200,000-token context, and a 32,000-token response limit for both Claude models.
- Standard Claude API prices fell from $10 input and $50 output to $8 input and $40 output per million tokens. Anthropic reports output up to 30% faster.

Sources: [Fable 5.2 and Mythos 5.2 system card, Table 8.1.A and sections 8.4 and 8.14.6](https://assets.claude.com/27d60918d218125e7504bc7354c4b4626ec56b11.pdf) · [Fable 5.2 announcement](https://www.anthropic.com/claude-fable-and-mythos-5-2) · [Fable 5.1 API specifications](https://platform.claude.com/docs/en/models/fable-5-1/overview)

## GPT-6.2 Sol

Set `predecessorId` to `gpt-6-1-sol` (2026-09-29 → 2026-11-17). Replace `deltaFromPredecessor` with these lines.

- At max effort, Terminal-Bench-Science 0.1 rose from 57.0% to 68.0%, and FrontierCode 2.0 rose from 39.0% to 43.8%.
- At max effort, the all-pass rate on OpenAI’s internal GDPval v2 chart rose from 41.5% to 46.9%. OpenAI describes this as a 5.3 percentage point gain in the launch text.
- Improper actions fell from 1.32% to 0.71% of scored trials on OpenAI’s simulated workplace tasks.
- Standard API input and output prices stayed at $2 and $10 per million tokens.

Sources: [GPT-6.2 launch and GDPval comparison](https://openai.com/index/introducing-gpt-6-2-astra-sol/) · [GPT-6.2 system card, workplace deployment simulation](https://deploymentsafety.openai.com/gpt-6-2-astra-sol/gpt-6-2-astra-sol.pdf) · [GPT-6.1 Sol API pricing](https://developers.openai.com/api/docs/models/gpt-6.1-sol) · [GPT-6.2 Sol API pricing](https://developers.openai.com/api/docs/models/gpt-6.2-sol)

## Claude Haiku 5.5

Set `predecessorId` to `claude-haiku-4-5` (2025-10-15 → 2026-10-07). Replace `deltaFromPredecessor` with these lines.

- The Claude API context window rose from 200,000 to 1 million tokens. The maximum output rose from 64,000 to 128,000 tokens.
- Adaptive thinking and named effort levels replaced manual extended-thinking token budgets.
- Humanity’s Last Exam without tools rose from 10.2% with a fixed thinking budget to 45.9% at max effort.
- OSWorld 2.1 offline partial credit rose from 15.7% with fixed thinking and without server-side compaction to 72.4% at max effort.
- GDPval-AA v2.1 rose from 735 to 1,620 Elo. Haiku 5.5 used max effort.
- Anthropic estimates an average run-cost reduction of about 75%, based on its Haiku 4.5 prompt-length distribution and changes in output use.

Sources: [Haiku 5.5 system card, Table 8.1.A and sections 8.5, 8.9, and 8.10.2](https://assets.claude.com/e1080d6bf5ae2018ea3c2f414064be03232f5be5.pdf) · [Haiku 5.5 announcement, pricing footnote](https://www.anthropic.com/claude-haiku-5-5) · [Haiku 4.5 API specifications](https://platform.claude.com/docs/en/models/haiku-4-5/overview)

## GPT-4o and GPT-5 nano

- In the existing `gpt-4o` lifecycle events dated 2026-10-14 and 2027-01-14, replace `replacementName` with `replacementId: "gpt-6-luna"`. If the events have yet to land, add them with kinds `announced-deprecation` and `shutdown`, surface `api`, and the vendor notice below. The dates apply to the API snapshots `gpt-4o-2024-08-06` and `gpt-4o-2024-11-20`.
- GPT-5 nano is off-catalog. When it enters, give it the same replacement ID for its 2026-12-11 API shutdown. OpenAI lists 2026-06-11 in the notice-date column. The date describes the deprecation notice and does not establish when the recommended replacement was first named.
- OpenAI also recommends GPT-6 Luna for the 2027-01-14 API shutdown of GPT-4o mini, GPT-4.1, and GPT-4.1 mini. Set the replacement in those entries if they enter the catalog.
- These migration relationships belong in `lifecycleEvents`. The GPT-6 Luna lineage follows GPT-5.6 Luna (2026-06-26 → 2026-09-22).

Source: [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations)

## Open predecessors

- Muse Ember 1.1 starts with `predecessorId: null`. Its official predecessor is the off-catalog Muse Ember 1.0 (2026-11-09 → 2026-12-08). The entry records the comparison. The API still lists version 1.0.
- Fable 5.1, GPT-6.1 Sol, and Haiku 4.5 use `predecessorId: null`. Their documented older models are off-catalog. The follow-on Round B edges can be Fable 5 (2026-06-09 → 2026-09-01), GPT-6 Sol (2026-09-22 → 2026-09-29), and Haiku 3.5 (2024-11-04 → 2025-10-15). Claude Platform release notes date Haiku 3.5’s API availability to November 4.

Sources: [Meta Ember API documentation](https://dev.meta.ai/docs/muse-ember) · [Fable 5 announcement](https://www.anthropic.com/news/claude-fable-5-mythos-5) · [OpenAI GPT-6 Sol launch](https://openai.com/index/introducing-gpt-6-sol-and-luna/) · [Claude Haiku 4.5 system card](https://assets.claude.com/7aad69bf12627d42234e01ee7c36305dc2f6a970.pdf) · [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview)
