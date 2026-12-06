# Kvasir ↔ Edda Ecosystem Bridge

This document defines the bidirectional link contract between **Kvasir** (`kvasir.blinkneuron.eu`, live independent benchmarks and credit budgets) and **Edda** (`edda.blinkneuron.eu`, official Model Cards and System Cards).

## 1. Shared Canonical Key (`kvasirKey`)

Every Edda model that appears on Kvasir's board carries an optional `kvasirKey` field matching Kvasir's `kvasir/naming.py:model_key()` output verbatim. Examples:

| Edda `id` | Kvasir `key` (`kvasirKey`) |
|---|---|
| `claude-opus-5-5` | `opus-5.5` |
| `claude-sonnet-5-5` | `sonnet-5.5` |
| `claude-fable-5-2` | `fable-5.2` |
| `claude-haiku-5-5` | `haiku-5.5` |
| `gpt-6-2-astra` | `gpt-6.2-astra` |
| `gpt-6-2-sol` | `gpt-6.2-sol` |
| `gpt-6-astra` | `gpt-6-astra` |
| `gpt-oss-120b` | `gpt-oss-120b` |
| `gemini-4-neon` | `gemini-4-neon` |
| `gemini-4-carbon` | `gemini-4-carbon` |
| `gemini-4-hydrogen` | `gemini-4-hydrogen` |
| `gemini-4-argon` | `gemini-4-argon` |
| `gemini-3-8-flash` | `gemini-3.8-flash` |
| `grok-4-7` | `grok-4.7` |
| `glm-5-4` | `glm-5.4` |
| `kimi-k3-1-pro` | `kimi-k3.1-pro` |
| `deepseek-v4-pro-0813` | `deepseek-v4-pro-0813` |
| `deepseek-v4-1-flash-1017` | `deepseek-v4.1-flash-1017` |
| `qwen4-max` | `qwen4-max` |
| `qwen4-35b-a3b` | `qwen4.35b-a3b` |
| `minimax-m4` | `minimax-m4` |

Historical or retired models that no longer appear on Kvasir's live board omit `kvasirKey` and link to `https://kvasir.blinkneuron.eu/#models` as general context.

## 2. Edda → Kvasir Links

On any Edda model page with `kvasirKey`, Edda renders two direct ecosystem actions:

- **Live chart link:** `https://kvasir.blinkneuron.eu/?model=<kvasirKey>#map`
- **All models table link:** `https://kvasir.blinkneuron.eu/?model=<kvasirKey>#models`

Current Kvasir opens the requested `#map` or `#models` tab immediately and ignores unknown query parameters safely. When Kvasir adds `?model=<key>` support in a follow-up PR, it will automatically highlight that model family on the scatter chart or table row.

## 3. Kvasir → Edda Lookup Map

At build time, `scripts/generate-model-pages.mjs` emits a static JSON index to `public/kvasir-map.json` (served at `https://edda.blinkneuron.eu/kvasir-map.json`):

```json
{
  "generatedAt": "2026-12-06",
  "origin": "https://edda.blinkneuron.eu",
  "models": {
    "opus-5.5": {
      "id": "claude-opus-5-5",
      "name": "Claude Opus 5.5",
      "url": "https://edda.blinkneuron.eu/models/claude-opus-5-5/",
      "releaseDate": "2026-09-22",
      "cardDate": "2026-09-22"
    }
  }
}
```

Kvasir can bundle a static snapshot of `kvasir-map.json` (or sync it during its scheduled refresh) to show a direct **"Model card on Edda ↗"** link on every matching model row without violating strict `connect-src 'self'` CSP in the browser.
