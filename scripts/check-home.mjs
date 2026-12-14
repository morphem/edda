import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { join } from 'node:path';

const catalog = JSON.parse(readFileSync(new URL('../src/data/models.json', import.meta.url), 'utf8'));

// Exercise the production build with the same CSP as the dossier checks.
export async function checkHome(browser, origin, csp, outDir) {
  for (const width of [360, 390, 1440]) {
    for (const theme of ['light', 'dark']) {
      const tab = await browser.newPage({ viewport: { width, height: 900 }, colorScheme: theme });
      const errors = [];
      tab.on('pageerror', (error) => errors.push(tab.url() + ' ' + error.message));
      tab.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
      tab.setDefaultTimeout(5000);
      await tab.clock.setFixedTime(new Date('2026-12-13T12:00:00Z'));
      const find = (selector) => tab.locator(selector);
      const view = async (id) => {
        await find(`#${id}:visible`).waitFor();
        assert.equal(await find('.home-view:visible').count(), 1);
        assert.equal(await find('.home-nav [aria-current="page"]').getAttribute('data-view'), id);
        assert.ok(await tab.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth),
          `${id} overflows at ${width} px in ${theme} mode`);
      };
      const capture = (name) => tab.screenshot({ path: join(outDir, `exp-02-${name}-${width}-${theme}.png`) });
      const query = find('#model-query');
      const rows = find('#catalog-rows tr');
      const press = async (selector) => {
        await find(selector).focus();
        await tab.keyboard.press('Enter');
      };

      try {
        const response = await tab.goto(origin + '/#view=catalog&q=sonnet');
        assert.equal(response.headers()['content-security-policy'], csp);
        await view('catalog');
        assert.equal(await query.inputValue(), 'sonnet');
        assert.ok(await rows.count() > 0 && await rows.count() < catalog.length);
        const captureMatch = (name) => tab.screenshot({ path: join(outDir, `home-search-${name}-${width}-${theme}.png`) });
        await query.fill('gpt 5 1 thinking');
        await view('catalog');
        assert.equal(await rows.first().locator('button').getAttribute('data-model'), 'gpt-5-1-thinking');
        assert.equal(await find('#search-match .badge').innerText(), 'Deprecated');
        await captureMatch('match');
        await press('#match-parent');
        await view('compare');
        assert.equal(await find('#compare-a').inputValue(), 'gpt-5');
        assert.equal(await find('#compare-b').inputValue(), 'gpt-5-1-thinking');
        await tab.goBack();
        await view('catalog');
        assert.equal(await query.inputValue(), 'gpt 5 1 thinking');
        await query.fill('opus 3');
        await find('#lab').selectOption('anthropic');
        await press('#search-match [data-model="claude-3-opus"]');
        await press('#tray-search');
        await tab.keyboard.type('gpt 4o');
        assert.equal(await rows.count(), 0);
        assert.match(await find('#search-match').innerText(), /exclude GPT-4o/);
        assert.match(await find('#catalog-count').innerText(), /exclude GPT-4o/);
        assert.equal(await find('#search-match').getAttribute('aria-label'), 'Filter notice');
        await captureMatch('filters');
        await press('#search-all');
        assert.equal(await query.inputValue(), 'gpt 4o');
        assert.equal(await find('#lab').inputValue(), 'all');
        assert.ok(await query.evaluate((node) => node === document.activeElement));
        await view('catalog');
        assert.ok(await find('#match-parent').isHidden());
        await captureMatch('pair');
        await press('#search-match [data-model="gpt-4o"]');
        await view('compare');
        assert.equal(await find('#compare-a').inputValue(), 'claude-3-opus');
        assert.equal(await find('#compare-b').inputValue(), 'gpt-4o');
        await tab.goBack();
        await view('catalog');
        assert.ok(await find('#compare-tray').isHidden());
        await query.fill('sonnet');
        assert.ok(await find('#search-match').isHidden());
        await press('#catalog-rows [data-model="claude-sonnet-4-6"]');
        await view('catalog');
        assert.match(await find('#tray-message').innerText(), /Sonnet 4.6/);
        await press('#tray-search');
        assert.ok(await query.evaluate((node) => node === document.activeElement));
        await tab.keyboard.type('gemini-4-argon');
        assert.equal(new URL(tab.url()).hash, '#view=catalog&q=gemini-4-argon');
        await capture('tray');
        await press('#catalog-rows [data-model="gemini-4-argon"]');
        await view('compare');
        assert.equal(await find('#compare-a').inputValue(), 'claude-sonnet-4-6');
        assert.equal(await find('#compare-b').inputValue(), 'gemini-4-argon');
        await tab.goBack();
        await view('catalog');
        assert.equal(await query.inputValue(), 'gemini-4-argon');
        await tab.goForward();
        await view('compare');
        await press('.home-nav [data-view="catalog"]');
        await view('catalog');
        await find('#reset-filters').click();
        assert.equal(await rows.count(), catalog.length);
        assert.match(await find('.highlight.latest').innerText(), /GPT-6.3 Astra/);
        assert.match(await find('.highlight.next').innerText(), /Gemini 4 Argon/);
        await capture('catalog');
        await find('#featured-only').check();
        assert.equal(await rows.count(), 7);
        await find('#featured-only').uncheck();
        await press('#more-filters summary');
        await find('#notices').selectOption('upcoming');
        assert.equal(await rows.count(), 17);
        await view('catalog');
        await find('.home-nav [data-view="catalog"]').focus();
        await tab.keyboard.press('Tab');
        await tab.keyboard.press('Enter');
        await view('changes');
        assert.match(await find('#coverage').innerText(), /178 sourced notices across 51 of 95 models/);
        assert.equal(await find('#upcoming .notice-row').count(), 22);
        assert.equal(await find('#past .notice-row').count(), 156);
        assert.equal(await find('#upcoming time').first().innerText(), '2026-12-15');
        await capture('changes');
        await find('#service').selectOption('api');
        assert.equal(await find('.notice-row').count(), 81);
        await find('#change-lab').selectOption('google');
        assert.equal(await find('#upcoming .notice-row').count(), 2);
        assert.equal(new URL(tab.url()).hash, '#view=changes&lab=google&service=api');
        await find('#service').selectOption('open-weights');
        assert.equal(await find('.notice-row').count(), 0);

        await press('.home-nav [data-view="timeline"]');
        await view('timeline');
        const counts = await find('.tl-node-label').evaluateAll((labels) => {
          const boxes = labels.map((label) => label.getBoundingClientRect());
          let overlaps = 0;
          boxes.forEach((a, i) => {
            for (const b of boxes.slice(i + 1)) {
              if (a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) overlaps++;
            }
          });
          return { overlaps, nodes: labels.length, total: labels.reduce((sum, el) => sum + Number(el.textContent), 0) };
        });
        console.log('Timeline', width, theme, counts);
        assert.equal(counts.overlaps, 0);
        assert.equal(counts.total, catalog.length);
        const capture03 = (selector, name) => find(selector).screenshot({
          path: join(outDir, `exp-03-${name}-${width}-${theme}.png`),
        });
        await capture03('#timeline-root', 'timeline');
        const selected = find('.tl-node[aria-current="true"]');
        const scroll = find('.timeline-scroll');
        const initialOffset = await scroll.evaluate((el) => el.scrollLeft);
        await selected.click();
        assert.equal(await scroll.evaluate((el) => el.scrollLeft), initialOffset);
        assert.ok(await selected.evaluate((el) => document.activeElement === el));
        const beforeLabel = await selected.getAttribute('aria-label');
        await tab.keyboard.press('ArrowLeft');
        assert.notEqual(await selected.getAttribute('aria-label'), beforeLabel);
        assert.ok(await selected.evaluate((el) => document.activeElement === el));
        const cluster = find('.tl-node').filter({ hasText: /^[2-9]/ }).last();
        await cluster.focus();
        const offset = () => find('.timeline-scroll').evaluate((el) => el.scrollLeft);
        const before = await offset();
        await tab.keyboard.press('Enter');
        assert.equal(await offset(), before);
        assert.ok(await cluster.evaluate((el) => document.activeElement === el));
        await tab.keyboard.press('Tab');
        assert.ok(await find('#timeline-release:focus').count());
        assert.equal(await find('#timeline-release option').count(), Number(await cluster.textContent()));
        await find('#timeline-release').selectOption({ index: 1 });
        assert.ok((await find('#timeline-release option:checked').textContent()).includes(await find('.inspector-title').textContent()));
        await find('label:has([name="timeline-mode"][value="unified"])').click();
        assert.equal(await find('.tl-unified-axis').count(), 1);
        assert.ok(await find('.timeline-svg').isVisible());
        const family = catalog[0].familyId;
        await find('#timeline-family').selectOption(family);
        assert.ok(await find('#timeline-family:focus').count());
        const filtered = await find('.tl-node-label').allTextContents();
        assert.equal(filtered.reduce((sum, n) => sum + Number(n), 0), catalog.filter((m) => m.familyId === family).length);
        await tab.goBack();
        await view('changes');
        assert.equal(await find('#service').inputValue(), 'open-weights');
        await tab.goto(origin + '/models/gpt-6-3-astra/');
        await find('.breadcrumb a[href*="#lab="]').click();
        await view('catalog');
        assert.equal(await find('#lab').inputValue(), 'openai');
        assert.equal(await rows.count(), catalog.filter((m) => m.vendorId === 'openai').length);
        await tab.goto(origin + '/models/gpt-6-3-astra/');
        await find('.model-hero a[href*="view=compare"]').click();
        await view('compare');
        assert.equal(await find('#compare-a').inputValue(), 'gpt-6-2-astra');
        assert.equal(await find('#compare-b').inputValue(), 'gpt-6-3-astra');
        await tab.goto(origin + '/#featured');
        await view('catalog');
        assert.equal(await rows.count(), 7);
        await tab.goto(origin + '/#a=gpt-6-2-astra&b=gpt-6-3-astra');
        await view('compare');
        const sample = ['gemini-4-carbon', 'gpt-5-6-sol', 'gemini-4-neon'];
        const ids = width === 360 && theme === 'light' ? catalog.map((m) => m.id) : sample;
        for (const id of ids) {
          await tab.goto(origin + '/models/' + id + '/');
          await find('.lineage-strip').waitFor();
          assert.ok(await tab.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), id);
          const model = catalog.find((m) => m.id === id);
          const path = await find('ol.lineage-nodes li').evaluateAll((items) => items.map((li) => li.dataset.model));
          assert.equal(path.at(-1), id);
          for (const [i, step] of path.entries()) {
            assert.equal(catalog.find((m) => m.id === step).predecessorId ?? undefined, path[i - 1], id);
          }
          assert.equal(await find('.model-hero + [aria-labelledby="evidence-heading"] a[href="#sources-heading"]').count(), 1);
          assert.equal(await find('#model-showcase-slot[hidden]:empty').count(), 1);
          assert.equal(await find('[aria-labelledby="specs-heading"] .visuals-grid').count(), 1);
          for (const [section, parent] of [['successors', id], ['siblings', model.predecessorId]]) {
            const expected = catalog.filter((m) => parent && m.predecessorId === parent && m.id !== id);
            const actual = await find(`.${section} li`).evaluateAll((items) => items.map((li) => li.dataset.model));
            assert.deepEqual(actual.sort(), expected.map((m) => m.id).sort());
          }
          if (!sample.includes(id)) continue;
          await capture03('.lineage-strip', id);
          await capture03('[aria-labelledby="evidence-heading"]', id + '-evidence');
        }
        assert.deepEqual(errors, []);
        console.log(`ok   Home flows · ${width} px · ${theme}`);
      } finally {
        await tab.close();
      }
    }
  }
}
