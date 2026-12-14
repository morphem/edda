# Edda

Edda (`edda.blinkneuron.eu`, planned) is a static interactive archive and evolutionary comparator of official **AI Model Cards and System Cards** across current and historical LLM generations. It is the third sibling in the BlinkNeuron AI tooling trilogy alongside **Kvasir** (`kvasir.blinkneuron.eu`, live benchmarks and daily model choice) and **Bifrost** (`bifrost.blinkneuron.eu`, coding harnesses and control planes). Stack: Vite 6, TypeScript 5, vanilla DOM/SVG/Canvas, zero frontend framework, zero backend, served in production by a read-only non-root (`99:100`) `nginx:1.30.8-alpine` container behind SWAG on Unraid. Original vendor PDFs and HTML card snapshots live in local gitignored `archive/` (mirrored to `/mnt/user/appdata/edda/archive/` on Node304), while `src/data/archive-manifest.json` records `SHA-256` checksums and capture dates in Git. Code, comments, documentation, UI copy, and commits are English under ASD-STE100 discipline (`../xreal/CONSTITUTION.md` §1); conversation with the owner stays Polish.

## The invariants that must never break

**Every model-card claim cites a primary HTTPS source with a verification date, undisclosed specs stay explicit, and every built page passes strict zero-`unsafe-inline` CSP.** Guarded by `npm test`, `npm run validate:data`, `npm run check:links`, and `npm run render:nginx` (which hashes the single `#theme-init` pre-paint script into `nginx.generated.conf`). Never invent parameters, cutoff dates, or benchmark scores. Never add inline `style="..."`, `element.style.*`, `innerHTML`, or root-relative `/assets/` paths that break `/dev/edda/`.

## Domain notes

- **Brand and sibling bar:** Follow `../xreal/brand-blinkneuron.md` — HTML text wordmark `blinkneuron` (no logo), dark and light themes sharing `bn.theme`, semantic colors only (`cyan` = verified capability or gain, `violet` = limitation or regression, `sky` = lineage or Kvasir cross-link, `amber` = undisclosed field or caveat). Add Edda to the global sibling bar only when `edda.blinkneuron.eu` goes live.
- **Vendor benchmarks vs Kvasir:** Every score inside `models.json` is vendor-reported from the model's official card or announcement and must carry its effort or mode note when published. Never blend vendor-reported scores with Kvasir's live independent benchmarks; link to `https://kvasir.blinkneuron.eu` for current independent rankings and pricing.
- **Local source archive:** `npm run archive:sources` fetches each model's `primaryUrl` into `archive/` and updates `src/data/archive-manifest.json` with `SHA-256`, byte size, content type, and timestamp. Public pages link to the official vendor URL and display the archive badge without redistributing copyrighted vendor PDFs.
- **Lineage links:** `predecessorId` forms an acyclic chronological chain per model family (`releaseDate` must not move backwards) so the timeline and Generation Diff calculate exact elapsed time and capability jumps.
- **No cryptic UI abbreviations:** Write full clear labels (`Undisclosed`, `Open Weights`, `Proprietary`, `Vendor-Reported`, `Archived`) in pills, headers, and legends.
- **Browser support:** Use Baseline *widely available* features freely. Use newer features (such as `popover`, `hidden="until-found"`, View Transitions) only as progressive enhancements or with a tiny fallback (`<= 20` lines, zero dependencies). Consult `modern-web-guidance` before editing HTML, CSS, or client JS.
- **Preview and deploy:** `npm run build:preview` mirrors `dist/` to `publish/` for `https://lab.prawdzik.eu/dev/edda/`. Production deploys as a stateless container on Unraid port `8694` → `8080` behind SWAG (`deploy/edda.blinkneuron.eu.conf`), public without Authelia.

## Behavioural guidelines (Andrej Karpathy skills)

1. **Think before coding** — state assumptions and surface trade-offs before changing code.
2. **Simplicity first** — minimum code that solves the problem; no frameworks or speculative abstractions.
3. **Surgical changes** — touch only what the task needs; match existing style.
4. **Goal-driven execution** — run `npm test`, `npm run validate:data`, `npm run build`, `npm run check:links`, and `npm run render:nginx` before calling work done.

## Repo commands

```bash
npm install                # install Vite + TypeScript
npm run dev                # generate model pages and run Vite dev server (--host)
npm test                   # node:test suite (timeline, lineage diff, URL state, data invariants)
npm run validate:data      # strict schema, lineage, and HTTPS source validation on src/data/
npm run archive:sources    # download official PDFs/HTML cards into archive/ and refresh manifest
npm run generate:pages     # generate static /models/<id>/index.html entry points
npm run build              # generate pages + tsc --noEmit + vite build -> dist/
npm run check:links        # verify relative paths at / and /dev/edda/ + zero inline styles/handlers
npm run render:nginx       # compute SHA-256 CSP hash of #theme-init -> nginx.generated.conf
npm run build:preview      # build dist/ and mirror cleanly into publish/ for /dev/edda/
```

## Architecture in one breath

| Path | Responsibility |
|---|---|
| `docs/requirements.md` · `docs/research/` | Owner-approved requirements and primary-source vendor research logs. |
| `src/core/` | Pure TypeScript types (`types.ts`), lineage/timeline/diff engine (`evolution.ts`), filtering/search (`filter.ts`), and URL fragment state (`urlState.ts`). |
| `src/data/` | Verified structured catalog (`models.json`, `vendors.json`, `archive-manifest.json`, `changelog.ts`, typed exports in `index.ts`). |
| `src/ui/` | Safe DOM builder (`dom.ts`, zero `innerHTML`), interactive SVG/Canvas evolution timeline (`timeline.ts`), Generation Diff comparator (`comparator.ts`), model-card technical visualizations (`cardVisuals.ts`), and theme + changelog + mythology popover controller (`theme.ts`). |
| `src/main.ts` · `src/modelPage.ts` · `src/styles/main.css` | Home catalog/timeline/diff controller, per-model presentation page controller (`/models/<id>/`), and BlinkNeuron stylesheet. |
| `scripts/` · `tests/` | Model page generator, source PDF archiver, data validator, dist link/CSP checker, nginx CSP renderer, and `node:test` suite. |
| `archive/` | Gitignored local vault of downloaded official System Card PDFs and HTML snapshots (tracked by hash in `src/data/archive-manifest.json`). |
| `Dockerfile` · `deploy/` · `unraid/` · `.github/workflows/` | Hardened `99:100` nginx container, SWAG site-conf, Unraid CA template (port `8694`), and CI/GHCR workflows. |

## Optional product counts

Visitors can use every feature without making a choice. The local usage module reads a
site-specific preference. Only explicit opt-in permits fixed event names. Never add form
values, addresses, identifiers or raw URLs. Keep the release constant in usage.js and the
SWAG allowlist in deploy/ in sync when a measurement cohort changes. Deploy the allowlist
before the client. Keep prior categories while older clients are active. Run the live browser
checks documented in the BlinkNeuron landing repository after deployment.
