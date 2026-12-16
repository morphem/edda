export interface ChangelogEntry {
  version: string;
  date: string;
  items: { where: string; text: string }[];
}

export const CHANGELOG: readonly ChangelogEntry[] = [
  {
    version: '0.12.0',
    date: '2026-12-16',
    items: [
      { where: 'Catalog', text: 'Added 23 models with sourced cards or reports: 6 from Meta, 4 from Qwen, 3 from xAI, 3 from Zhipu, 3 from MiniMax, 2 from DeepSeek, and 2 from Moonshot. New lines include Muse Spark, Muse Ember 1.0, Muse Glimmer, and Qwen3-Coder-Next.' },
      { where: 'Voice models', text: 'Added Grok Voice 1.0 and 2.0 as a separate voice family with audio input and output.' },
      { where: 'Lineage', text: 'Added the skipped releases GLM-4.7, GLM-5.1, Kimi K2.6, MiniMax M2.1, MiniMax M2.7, and Grok 4.20 into their chains. DeepSeek-V4.1-Flash-1017, Qwen4-35B-A3B, Qwen3.8-2.4T-A95B, Muse Ember 1.1, and Muse Wonder now follow their named base models.' },
      { where: 'Sources', text: 'xAI news links now go to their current address. Llama 4 links go to the current official model page. Terminal-Bench rows use one spelling and show when the source does not state the version.' },
    ],
  },
  {
    version: '0.11.0',
    date: '2026-12-16',
    items: [
      { where: 'Catalog', text: 'Added 36 models with sourced cards: 18 from OpenAI, 12 from Google, and 6 from Anthropic. New lines include OpenAI Codex, Instant, and mini models, Gemini Flash-Lite, and Claude 3 and Claude 2.' },
      { where: 'Voice models', text: 'Added GPT-Live and Gemini Live as separate voice families with audio input and output.' },
      { where: 'Lineage', text: 'GPT-6.1 Terra now follows GPT-5.6 Terra, and Gemini 3.8 Flash follows Gemini 3.7 Flash. GPT-4, Gemini 1.0 Pro, Claude 3 Sonnet, and Claude 3.5 Haiku now start their chains.' },
      { where: 'Notices', text: 'GPT-6.2 Sol shows the November 23 ChatGPT version and its High rating for AI Self-Improvement. GPT-5.6 Sol and GPT-6 Sol show when ChatGPT moved to newer models.' },
      { where: 'Kvasir', text: 'DeepSeek-V4.1-Flash-1214 now links to its live Kvasir results.' },
    ],
  },
  {
    version: '0.10.6',
    date: '2026-12-15',
    items: [{ where: 'Navigation', text: 'The service links stay in place. The button on the right shows the theme you can switch to.' }],
  },
  {
    version: '0.10.5',
    date: '2026-12-15',
    items: [{ where: 'Privacy', text: 'Find usage settings in the footer after you choose. Privacy stays in place when you open it.' }],
  },
  {
    version: '0.10.4',
    date: '2026-12-15',
    items: [{ where: 'Catalog', text: 'Added DeepSeek-V4.1-Flash-1214 with its vendor-reported agent results. The deepseek-flash API name now points to it instead of 1017.' }],
  },
  {
    version: '0.10.3',
    date: '2026-12-14',
    items: [{ where: 'Privacy', text: 'Choose whether to share feature counts and time on the page. You can withdraw at any time.' }],
  },
  {
    version: '0.10.2',
    date: '2026-12-14',
    items: [{ where: 'Catalog', text: 'Open model cards and check sources even when JavaScript is unavailable.' }],
  },
  {
    version: '0.10.1',
    date: '2026-12-14',
    items: [
      {
        where: 'BlinkNeuron Masthead & Heading',
        text: 'Aligned the masthead, display title scale, tagline rhythm, and far-edge theme toggle with the shared BlinkNeuron triad standard across the home archive and all 95 model pages while keeping the compact mobile height.',
      },
      {
        where: 'Myth Tooltip & What\'s New Dialog',
        text: 'Added full keyboard, hover, pointer-entry, tap, and Escape fallback handling for the Why Edda? button when interestfor is unavailable, and aligned the What\'s new dialog chrome (36rem width, 14px radius, 2px cyan top rule, h2 title, scrolling body, and right-aligned footer).',
      },
    ],
  },
  {
    version: '0.10.0',
    date: '2026-12-14',
    items: [
      {
        where: 'Catalog Search',
        text: 'Ranked official model names, IDs, and short names ahead of text references across all 95 models, tolerating spaces, punctuation, full-width characters, and reordered words while preserving contiguous version matches (such as 4o and gpt 4) and full text-mention parity.',
      },
      {
        where: 'Quick Match & Filter Recovery',
        text: 'Added a quick-match card directly below search for unambiguous hits (Open card, Compare with predecessor, and Set as base / Compare now) plus explicit filter recovery with accessible status announcements when active filters hide matching models.',
      },
    ],
  },
  {
    version: '0.9.0',
    date: '2026-12-14',
    items: [
      {
        where: 'Catalog (Batch 2b)',
        text: 'Added fifteen more historical model cards across nine labs: Claude Opus 4.1, Claude Opus 4.7, GPT-5.1 Thinking, GPT-5.4 Thinking, GPT-6.1 Terra, Gemini 3 Flash, Gemini 3.5 Flash, Grok 4.5, DeepSeek-R1-0528, DeepSeek-V3.1, Qwen3.5-397B-A17B, Kimi K2 Thinking, GLM-4.6, MiniMax M2, and MiniMax M2.5. The catalog now covers 95 models with 95/95 primary sources archived.',
      },
      {
        where: 'Lineage & Availability',
        text: 'Closed the remaining multi-generation gaps across Claude Opus (3 to 5.5), GPT-5/6, Gemini Flash, Grok, DeepSeek, Qwen, Kimi, GLM, and MiniMax, and expanded sourced availability history to 178 notices across 51 models.',
      },
    ],
  },
  {
    version: '0.8.0',
    date: '2026-12-13',
    items: [
      {
        where: 'Catalog (Batch 2a)',
        text: 'Added fifteen historical landmark model cards across Anthropic, OpenAI, Google, xAI, and Zhipu AI: Claude 3 Opus, Claude 3.5 Sonnet (Oct 2024), Claude Sonnet 4, Claude Opus 4.5, Claude Opus 4.8, OpenAI o1, GPT-4.5, GPT-4.1, OpenAI o4-mini, GPT-5.2 Thinking, Gemini 1.5 Pro, Gemini 2.0 Flash, Gemini 2.5 Flash, Grok 4.1, and GLM-4.5. The catalog now covers 80 models with 80/80 primary sources archived.',
      },
      {
        where: 'Lineage & Availability',
        text: 'Linked eleven existing cards to their newly added predecessors (closing major 2024–2026 gaps across Opus, Sonnet, GPT/o-series, Gemini Pro/Flash, Grok, and GLM) and expanded sourced availability history to 138 notices across 39 models.',
      },
    ],
  },
  {
    version: '0.7.0',
    date: '2026-12-13',
    items: [
      {
        where: 'Timeline',
        text: 'Replaced overlapping timeline labels with monthly release count nodes, sticky lab labels, a family selector, and a keyboard-accessible release picker that preserves focus and scroll position.',
      },
      {
        where: 'Lineage Branches',
        text: 'Separated model lineages into the direct ancestor path, parallel branches from the same parent, and direct successors, removing all false sibling-to-sibling edges across all 65 dossiers.',
      },
      {
        where: 'Model Dossiers',
        text: 'Moved primary source verification, predecessor changes, and vendor-stated limitations above the technical diagrams on every model page.',
      },
    ],
  },
  {
    version: '0.6.0',
    date: '2026-12-13',
    items: [
      {
        where: 'Home & Catalog',
        text: 'Split the home page into four views (Catalog, Changes, Timeline, Generation Diff) with a compact catalog table, status and family filters, all seven Featured picks, and a two-step cross-search compare tray.',
      },
      {
        where: 'Changes Index',
        text: 'Added a dedicated Changes view listing all 87 sourced lifecycle notices across 26 models, split into upcoming scheduled dates and past documented changes with service and lab filters.',
      },
      {
        where: 'Navigation',
        text: 'Added explicit view routing in URL hashes so shared catalog searches open directly in Catalog while preserving legacy comparison, lab breadcrumb, and section links.',
      },
    ],
  },
  {
    version: '0.5.0',
    date: '2026-12-13',
    items: [
      {
        where: 'Generation Diff',
        text: 'Redesigned Generation Diff to show sourced release changes side by side with vendor-stated limitations and primary source links. Added a direct-successors selector for all 47 predecessor pairs and grouped both model pickers by lab.',
      },
      {
        where: 'Vendor Benchmarks',
        text: 'Replaced automatic cross-card score subtraction with grouped vendor-reported benchmark runs that preserve each reported mode, effort setting, and caveat.',
      },
    ],
  },
  {
    version: '0.4.2',
    date: '2026-12-12',
    items: [
      {
        where: 'Catalog',
        text: 'Added GPT-6.3 Astra (released 2026-12-11), the new OpenAI flagship with native audio and video input and persistent mode. GPT-6.2 Astra is now Legacy. The catalog has 65 models.',
      },
    ],
  },
  {
    version: '0.4.1',
    date: '2026-12-11',
    items: [
      {
        where: 'Availability History',
        text: 'Added 87 sourced availability events across the catalog: API shutdowns, routing, and consumer app removals and restorations. For example, GPT-4o left ChatGPT at the GPT-5 launch on 2025-08-07, returned for paid users on 2025-08-12, and was retired from ChatGPT on 2026-02-13.',
      },
    ],
  },
  {
    version: '0.4.0',
    date: '2026-12-11',
    items: [
      {
        where: 'Catalog',
        text: 'Added fifteen earlier-generation cards: GPT-6 Sol, GPT-5.6 Sol, Claude Sonnet 5, Claude Fable 5, Claude Sonnet 4.5, Gemini 3.1 Pro, Gemini 3 Pro, Muse Wonder, Grok 4.6, DeepSeek-V4-Pro, DeepSeek-V3.2, Qwen3.8, Kimi K3, MiniMax M3, and GLM-5.2. The catalog now has 64 models, and all 64 primary sources are archived.',
      },
      {
        where: 'Lineage',
        text: 'Twelve existing cards now link to their documented predecessors, so the Sonnet, Fable, Sol, Gemini Pro, Grok, DeepSeek, Qwen, Kimi, MiniMax, and GLM timelines show each intermediate generation.',
      },
    ],
  },
  {
    version: '0.3.0',
    date: '2026-12-10',
    items: [
      {
        where: 'Catalog',
        text: 'Added six verified cards: Muse Ember 1.1, Claude Fable 5.1, GPT-6.1 Sol, Claude Haiku 4.5, GPT-6 Luna, and GPT-5.6 Luna. The catalog now has 49 models, and all 49 primary sources are archived.',
      },
      {
        where: 'Lineage',
        text: 'Claude Fable 5.2, GPT-6.2 Sol, and Claude Haiku 5.5 now link to their documented predecessors, with sourced generation deltas. GPT-6 Luna follows GPT-5.6 Luna and is the linked replacement for the GPT-4o API shutdown.',
      },
    ],
  },
  {
    version: '0.2.3',
    date: '2026-12-10',
    items: [
      {
        where: 'Availability History',
        text: 'Model pages show an ordered, sourced history of deprecations, shutdowns, routing, and restorations for each surface (API, Consumer App, Cloud, Open Weights). Scheduled events are marked as Scheduled.',
      },
    ],
  },
  {
    version: '0.2.2',
    date: '2026-12-10',
    items: [
      {
        where: 'Lifecycle Notices',
        text: 'Model pages show dated vendor notices for shutdowns and API routing, with the official source: GPT-5 and o3 (shut down 2026-12-11), GPT-4o (2027-01-14), Gemini 4 Argon (routes to Gemini 4 Carbon from 2026-12-15), and Gemini 2.5 Pro (routes to Gemini 3.8 Flash since 2026-12-01).',
      },
    ],
  },
  {
    version: '0.2.1',
    date: '2026-12-06',
    items: [
      {
        where: 'BlinkNeuron Header',
        text: 'Aligned the header, sibling bar, page width, and light theme colors with Kvasir and Bifrost. The page does not move when you change between services.',
      },
      {
        where: 'Kvasir Bridge',
        text: 'Model pages link directly to Kvasir benchmarks, and Kvasir role cards, map details, and model rows link back to Edda model cards.',
      },
    ],
  },
  {
    version: '0.2.0',
    date: '2026-12-06',
    items: [
      {
        where: 'Catalog & Frontier Coverage',
        text: 'Expanded catalog with current Artificial Analysis / Kvasir frontier cards including GLM-5.4, Kimi K3.1 Pro, DeepSeek-V4-Pro, Qwen4-Max, MiniMax M4, Meta Muse, Grok 4, Claude Fable 5.2, Haiku 5.5, GPT-6.2 Sol, gpt-oss-120b, and Gemini 4 Carbon/Hydrogen.',
      },
      {
        where: 'Navigation & Kvasir Bridge',
        text: 'Added a global cross-family quick-jump and compare bar on every page, unified BlinkNeuron sibling links, and bidirectional Kvasir links with static /kvasir-map.json lookup.',
      },
      {
        where: 'Timeline & Visuals',
        text: 'Added a Swimlanes vs Unified Axis timeline switch plus theme-aware BlinkNeuron dark/light hardware-macro visuals for the hero and every vendor group.',
      },
    ],
  },
  {
    version: '0.1.0',
    date: '2026-12-06',
    items: [
      {
        where: 'Catalog & Timeline',
        text: 'Launched Edda with verified Model Cards and System Cards across six vendor groups on a shared chronological evolution timeline.',
      },
      {
        where: 'Evolutionary Diff',
        text: 'Added side-by-side Generation Diff comparing elapsed time, technical specs, capability unlocks, safety posture, and vendor-reported benchmarks.',
      },
      {
        where: 'Model Pages & Archive',
        text: 'Generated dedicated presentation pages (/models/<id>/) with interactive SVG visuals, explicit Undisclosed spec markers, and SHA-256 local source archive verification.',
      },
    ],
  },
];

export const VERSION = CHANGELOG[0].version;
