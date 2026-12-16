import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { themeScript } from './check-links.mjs';

const ORIGIN = 'https://edda.blinkneuron.eu';
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Ends a label with one period, so labels that already end with a period do not get a second one. */
function sentence(value) {
  return /[.!?]$/.test(value) ? value : value + '.';
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => entities[character]);
}

function modelPage(model, themeBlock) {
  const url = `${ORIGIN}/models/${model.id}/`;
  const title = escapeHtml(`${model.name} Model Card — Edda`);
  const description = escapeHtml(model.summary);
  const ogImage = `${ORIGIN}/og/edda.jpg`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="color-scheme" content="light dark">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Edda · BlinkNeuron">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${ogImage}">
${themeBlock}
<link rel="icon" href="../../favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="../../src/styles/main.css">
<link rel="stylesheet" href="../../src/usage.css">
<script type="module" src="../../src/usage.js"></script>
</head>

<body data-model-id="${escapeHtml(model.id)}">
<a class="skip-link" href="#model-page-root">Skip to content</a>
<header class="masthead page-width">
  <!-- Sibling bar: a static copy of the table in xreal/brand-blinkneuron.md, "Sibling bar".
       tests/siblings.test.ts compares the two. Never fetch this list at run time. -->
  <nav class="siblings" aria-label="BlinkNeuron services">
    <a class="wordmark" href="https://blinkneuron.eu" title="BlinkNeuron home"><span>blink</span><b>neuron</b></a>
    <span class="sep" aria-hidden="true">·</span>
    <a href="https://kvasir.blinkneuron.eu" title="Which AI agent to start, from live benchmarks" data-name="Kvasir">Kvasir</a>
    <span class="sep" aria-hidden="true">·</span>
    <a href="https://bifrost.blinkneuron.eu" title="AI agent control planes, compared" data-name="Bifrost">Bifrost</a>
    <span class="sep" aria-hidden="true">·</span>
    <a href="https://edda.blinkneuron.eu" title="Official AI Model Cards and System Cards" aria-current="page" data-name="Edda">Edda</a>
  </nav>
  <nav class="masthead-nav" aria-label="Edda navigation">
    <a href="../../">All cards</a>
    <a href="../../#timeline">Timeline</a>
    <a href="../../#compare">Generation Diff</a>
    <a href="../../#catalog">Browse families</a>
  </nav>
  <button class="theme-button" id="theme" type="button" aria-label="Switch theme" hidden>
    <svg class="theme-moon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
      <path d="M20.7 14.2A8.6 8.6 0 0 1 9.8 3.3a9 9 0 1 0 10.9 10.9Z"/>
    </svg>
    <svg class="theme-sun" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2"/>
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4m10.6 10.6 1.4 1.4m0-13.4-1.4 1.4M6.7 17.3l-1.4 1.4"/>
    </svg>
  </button>
</header>

<div class="jump-strip-shell">
  <div class="page-width jump-strip" id="model-jump-strip" aria-label="Quick cross-family navigation"></div>
</div>

<main id="model-page-root" class="page-width" tabindex="-1">
    <article class="noscript-card">
      <h1>${escapeHtml(model.name)}</h1>
      <p>${description}</p>
      <p>Context window: ${escapeHtml(sentence(model.specs.contextLabel))} Parameters: ${escapeHtml(sentence(model.specs.parametersLabel))}</p>
      <p>Card published: ${escapeHtml(model.cardDate)}. Sources checked: ${escapeHtml(model.source.verifiedAt)}.</p>
      <p>Release date: ${escapeHtml(model.releaseDate)}. Primary source: <a href="${escapeHtml(model.source.primaryUrl)}">${escapeHtml(model.source.primaryLabel)}</a>.</p>
      <ul>${model.source.secondaryUrls.map(({ label, url }) =>
        `<li><a href="${escapeHtml(url)}">${escapeHtml(label)}</a></li>`).join('')}</ul>
    </article>
</main>

<div class="page-width" data-usage="model" hidden></div>
<footer class="site-footer page-width">
  <div class="wordmark"><span>blink</span><b>neuron</b></div>
  <p>Krzysztof Prawdzik · BlinkNeuron</p>
  <nav aria-label="BlinkNeuron ecosystem">
    <button class="text-button footer-changelog" id="changelog-link" type="button">Changelog</button>
    <a href="https://kvasir.blinkneuron.eu">Kvasir</a>
    <a href="https://bifrost.blinkneuron.eu">Bifrost</a>
    <a href="https://blinkneuron.eu">blinkneuron.eu</a>
  </nav>
</footer>
<dialog class="news-dialog" id="changelog-dialog" closedby="any" aria-labelledby="changelog-title">
  <div class="news-head">
    <div>
      <p class="eyebrow" id="changelog-kicker">Edda</p>
      <h2 id="changelog-title">What's new</h2>
    </div>
    <button class="icon-button" id="changelog-close" type="button" aria-label="Close">×</button>
  </div>
  <div class="news-body" id="changelog-body"></div>
  <div class="news-foot">
    <button class="button primary-button" id="changelog-ok" type="button" autofocus>Got it</button>
  </div>
</dialog>
<script type="module" src="../../src/modelPage.ts"></script>
</body>
</html>
`;
}

try {
  const models = JSON.parse(readFileSync('src/data/models.json', 'utf8'));
  const { block } = themeScript(readFileSync('index.html', 'utf8'), 'index.html');
  const pages = new Map();
  const kvasirMap = {};

  for (const model of models) {
    if (typeof model.id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(model.id) || pages.has(model.id)) {
      throw new Error('src/data/models.json: Use a unique lowercase slug for each model ID. Found ' + JSON.stringify(model.id) + '.');
    }
    pages.set(model.id, modelPage(model, block));
    if (typeof model.kvasirKey === 'string' && model.kvasirKey.length > 0) {
      kvasirMap[model.kvasirKey] = {
        id: model.id,
        name: model.name,
        url: `${ORIGIN}/models/${model.id}/`,
        releaseDate: model.releaseDate,
        cardDate: model.cardDate,
      };
    }
  }

  mkdirSync('models', { recursive: true });
  const directoryRows = models.map((model) =>
    `<tr><td><a href="./models/${model.id}/">${escapeHtml(model.name)}</a></td>` +
    `<td>${escapeHtml(model.releaseDate)}</td><td colspan="3">${escapeHtml(model.familyName)}</td></tr>`);
  writeFileSync('models/directory.inc', directoryRows.join('\n'));
  const paths = ['/', ...Array.from(pages.keys(), (id) => `/models/${id}/`)];
  const entries = paths.map((path) => `  <url><loc>${ORIGIN}${path}</loc></url>`);
  writeFileSync('public/sitemap.xml', [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n'));

  for (const [id, html] of pages) {
    const directory = join('models', id);
    mkdirSync(directory, { recursive: true });
    writeFileSync(join(directory, 'index.html'), html);
  }
  for (const entry of readdirSync('models', { withFileTypes: true })) {
    if (entry.isDirectory() && !pages.has(entry.name)) {
      rmSync(join('models', entry.name), { recursive: true });
    }
  }

  mkdirSync('public', { recursive: true });
  writeFileSync(
    join('public', 'kvasir-map.json'),
    JSON.stringify(
      {
        generatedAt: new Date().toISOString().slice(0, 10),
        origin: ORIGIN,
        models: kvasirMap,
      },
      null,
      2,
    ) + '\n',
  );

  console.log('Generated ' + pages.size + ' model pages and kvasir-map.json (' + Object.keys(kvasirMap).length + ' Kvasir keys).');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
