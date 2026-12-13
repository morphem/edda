import assert from 'node:assert/strict';
import { join } from 'node:path';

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
        assert.ok(await rows.count() > 0 && await rows.count() < 65);
        await press('[data-model="claude-sonnet-4-6"]');
        await view('catalog');
        assert.match(await find('#tray-message').innerText(), /Sonnet 4.6/);
        await press('#tray-search');
        assert.ok(await query.evaluate((node) => node === document.activeElement));
        await tab.keyboard.type('gemini-4-argon');
        assert.equal(new URL(tab.url()).hash, '#view=catalog&q=gemini-4-argon');
        await capture('tray');
        await press('[data-model="gemini-4-argon"]');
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
        assert.equal(await rows.count(), 65);
        assert.match(await find('.highlight.latest').innerText(), /GPT-6.3 Astra/);
        assert.match(await find('.highlight.next').innerText(), /Gemini 4 Argon/);
        await capture('catalog');
        await find('#featured-only').check();
        assert.equal(await rows.count(), 7);
        await find('#featured-only').uncheck();
        await press('#more-filters summary');
        await find('#notices').selectOption('upcoming');
        assert.equal(await rows.count(), 9);
        await view('catalog');
        await find('.home-nav [data-view="catalog"]').focus();
        await tab.keyboard.press('Tab');
        await tab.keyboard.press('Enter');
        await view('changes');
        assert.match(await find('#coverage').innerText(), /87 sourced notices across 26 of 65 models/);
        assert.equal(await find('#upcoming .notice-row').count(), 11);
        assert.equal(await find('#past .notice-row').count(), 76);
        assert.equal(await find('#upcoming time').first().innerText(), '2026-12-15');
        await capture('changes');
        await find('#service').selectOption('api');
        assert.equal(await find('.notice-row').count(), 40);
        await find('#change-lab').selectOption('google');
        assert.equal(await find('#upcoming .notice-row').count(), 2);
        assert.equal(new URL(tab.url()).hash, '#view=changes&lab=google&service=api');
        await find('#service').selectOption('open-weights');
        assert.equal(await find('.notice-row').count(), 0);

        await press('.home-nav [data-view="timeline"]');
        await view('timeline');
        await find('label:has([name="timeline-mode"][value="unified"])').click();
        assert.equal(await find('.tl-unified-axis').count(), 1);
        assert.ok(await find('.timeline-svg').isVisible());
        await tab.goBack();
        await view('changes');
        assert.equal(await find('#service').inputValue(), 'open-weights');
        await tab.goto(origin + '/models/gpt-6-3-astra/');
        await find('.breadcrumb a[href*="#lab="]').click();
        await view('catalog');
        assert.equal(await find('#lab').inputValue(), 'openai');
        assert.equal(await rows.count(), 14);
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
        assert.deepEqual(errors, []);
        console.log(`ok   Home flows · ${width} px · ${theme}`);
      } finally {
        await tab.close();
      }
    }
  }
}
