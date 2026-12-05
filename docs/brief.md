# Edda — Seed Brief (2026-12-06)

## Concept

Build a dedicated, public BlinkNeuron website (`edda.blinkneuron.eu`) that catalogs and compares **official AI Model Cards and System Cards**—including both latest releases and earlier historical cards (for example Claude Opus 4, Sonnet 4.6, Opus 4.8, Opus 5, Opus 5.5, alongside OpenAI GPT and Google Gemini model families).

Why **Edda**: in Norse tradition, the *Edda* (Poetic and Prose) is the primary written canon. Here Edda is the primary written canon of model cards, sitting alongside:
- **Kvasir** — live benchmarks & daily model choice (`kvasir.blinkneuron.eu`)
- **Bifrost** — coding harnesses & control planes (`bifrost.blinkneuron.eu`)

## Core goals to refine with the owner

1. **Lineage & archive:** Browse model cards chronologically by family/vendor, preserving older cards (Opus 4, Sonnet 4.6, Opus 4.8, etc.) rather than overwriting them when newer versions ship.
2. **Structured card digest:** Extract comparable, source-backed facts from each official System Card / Model Card:
   - Release date, model family/generation, context window, modalities, knowledge cutoff,
   - Stated strengths, intended use, and explicit limitations / caveats,
   - Official benchmark claims as reported by the vendor (clearly labelled as vendor-reported vs independent Kvasir live benchmarks),
   - Safety / alignment / ASL / preparedness level, evaluation highlights, and notable behavioral findings from the card,
   - Direct link to the primary official PDF / announcement / card page (and archived metadata/date).
3. **Side-by-side generation diff:** Compare two model cards across releases (for example Sonnet 4.6 vs Sonnet 5.5, or Opus 4.8 vs Opus 5.5) to see what improved, what regressed, and what new safety or behavioral notes appeared.
4. **Ecosystem integration:** Cross-link relevant models to live pricing/benchmarks in **Kvasir** and keep the shared BlinkNeuron visual language and zero-inline-CSP static architecture (like **Bifrost**).

## Open decisions for the first session in `edda`

1. **v1 vendor & family roster:** Which labs and historical cutoffs to cover first (for example Anthropic Claude 4.x–5.x, OpenAI GPT-5/6 & o-series, Google Gemini 3–4, plus open-weights like DeepSeek / Qwen / Mistral)?
2. **Card depth & format:** Curated structured JSON cards with primary links + full summary sections, or also local PDF/markdown extraction snapshots?
3. **Sibling bar timing:** Add `Edda` to `xreal/brand-blinkneuron.md` (and sync Kvasir + Bifrost sibling bars) once `edda.blinkneuron.eu` goes live on Unraid.
