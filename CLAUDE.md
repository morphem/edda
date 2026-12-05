# Edda

Edda (`edda.blinkneuron.eu`, planned) is a static interactive archive and comparator of published **AI Model Cards and System Cards** across current and historical model generations.

It is the third sibling in the BlinkNeuron AI tooling trilogy:
- **Kvasir** (`kvasir.blinkneuron.eu`): picks the model to start today from live benchmarks and credit budgets.
- **Bifrost** (`bifrost.blinkneuron.eu`): picks the coding harness and control plane for your subscriptions and workflow.
- **Edda** (`edda.blinkneuron.eu`): archives, structures, and compares official Model Cards and System Cards across releases (for example Claude Opus 4, Sonnet 4.6, Opus 4.8, Opus 5, Opus 5.5, GPT series, Gemini series).

## Working agreement

- Follow `../xreal/CONSTITUTION.md`, `../xreal/ecosystem/MAP.md`, and `../xreal/brand-blinkneuron.md`.
- Write code, comments, documentation, UI copy, and commits in **English** under ASD-STE100 discipline. Talk to the owner in **Polish**.
- Follow BlinkNeuron brand rules: HTML wordmark `blinkneuron` (no logo), dark/light themes sharing `bn.theme`, semantic colors only (`cyan`, `violet`, `sky`, `amber`), strict zero-`unsafe-inline` CSP.
- Every model-card claim must cite its primary HTTPS source (official System Card PDF or vendor documentation page) and a verification date. Never invent or extrapolate unverified figures.
- Test static preview builds at `https://lab.prawdzik.eu/dev/edda/` (serves `publish/`, logged-in owner only).
- Start from `docs/brief.md` when kicking off the first planning session with the owner.
