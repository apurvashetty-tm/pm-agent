import assert from 'node:assert/strict';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import http from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const app = path.join(root, 'app');
const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
};
let server;
let browser;

async function openState(t, state) {
  if (!browser) {
    const { chromium } = createRequire(path.join(root, 'tests/package.json'))('playwright');
    server = http.createServer(async (req, res) => {
      let file;
      try {
        const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
        file = path.resolve(app, '.' + pathname);
        if (!file.startsWith(app + path.sep) || !(await stat(file)).isFile()) {
          res.writeHead(404).end();
          return;
        }
      } catch {
        res.writeHead(404).end();
        return;
      }
      res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' });
      createReadStream(file).on('error', () => res.destroy()).pipe(res);
    });
    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', resolve);
    });
    try {
      browser = await chromium.launch({
        executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      });
    } catch (error) {
      await new Promise(resolve => server.close(resolve));
      throw error;
    }
  }
  const page = await browser.newPage({ viewport: { width: 360, height: 640 } });
  t.after(() => page.close());
  page.setDefaultTimeout(4000);
  await page.goto(`http://127.0.0.1:${server.address().port}/index.html?capture=1&s=${encodeURIComponent(state)}`);
  await page.waitForFunction(() => Boolean(window.__tm && window.TM_STATE_MAP));
  const screen = page.locator('#screen');
  await screen.waitFor();
  return { page, screen };
}

after(async () => {
  try {
    await browser?.close();
  } finally {
    if (server?.listening) await new Promise(resolve => server.close(resolve));
  }
});

test('G: medicine row exposes its visible name and strength and the Prescribe hint', async t => {
  const { screen } = await openState(t, 'a-top');
  const row = screen.locator('.medicine-item:visible').first();
  const title = row.locator('.tm-row__title');
  await title.waitFor();
  const name = (await title.innerText()).replace(/\s+/g, ' ').trim();
  assert.ok(name, 'Visible medicine name and strength');
  const namedButton = screen.getByRole('button', { name }).and(row);
  assert.equal(await namedButton.count(), 1, `Medicine row must be a button named with "${name}"`);

  const describedBy = await row.getAttribute('aria-describedby');
  assert.ok(describedBy?.trim(), 'Medicine row must reference the hint via aria-describedby');
  const hint = await row.evaluate((element, ids) => ids.map(id => {
    const target = element.ownerDocument.getElementById(id);
    if (!target) throw new Error(`Missing aria-describedby target: ${id}`);
    return target.textContent.trim();
  }).join(' '), describedBy.trim().split(/\s+/));
  assert.equal(hint, 'Opens Prescribe.');
});

test('G: Callback and Unavailable stack in order at 1.3× text without clipping', async t => {
  const { page, screen } = await openState(t, 's7d-result-missing');
  const button = name => screen.getByRole('button', { name, exact: true });
  const callback = button('Callback');
  const unavailable = button('Unavailable');
  await callback.waitFor();
  await unavailable.waitFor();
  await page.evaluate(() => document.fonts.ready);

  const pair = screen.locator('.tm-btn-pair').filter({ has: page.getByRole('button', { name: 'Unavailable', exact: true }) });
  async function measure() {
    const [first, second, container] = await Promise.all([
      callback.boundingBox(), unavailable.boundingBox(), pair.boundingBox(),
    ]);
    assert.ok(first && second && container, 'Both buttons and the pair must be visible');
    return { first, second, container };
  }
  const normal = await measure();
  assert.ok(normal.first.x + normal.first.width <= normal.second.x + 1, 'Callback is left of Unavailable');
  assert.ok(Math.abs(normal.first.y - normal.second.y) <= 1, 'Buttons share a row at normal size');

  await page.addStyleTag({ content: `
    .tm-btn {
      font-size: calc(var(--tm-font-size-body-lg) * 1.3) !important;
      line-height: calc(var(--tm-font-lineheight-lg) * 1.3) !important;
    }
  ` });
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await page.waitForTimeout(200);

  const large = await measure();
  assert.ok(Math.abs(large.container.width - normal.container.width) <= 2, 'Stack keeps the original pair width');
  assert.ok(large.second.y >= large.first.y + large.first.height, 'Unavailable is below Callback');
  for (const [label, box, locator] of [
    ['Callback', large.first, callback], ['Unavailable', large.second, unavailable],
  ]) {
    assert.ok(Math.abs(box.width - large.container.width) <= 2, `${label} fills the pair width`);
    assert.ok(Math.abs(box.x - large.container.x) <= 2, `${label} aligns with the pair`);
    const overflow = await locator.evaluate(element => {
      // Check the button and its label descendants so a truncated child cannot hide overflow.
      return [element, ...element.querySelectorAll('*')].some(child =>
        child instanceof HTMLElement && child.clientWidth > 0 && child.scrollWidth > child.clientWidth + 1);
    });
    assert.equal(overflow, false, `${label} is clipped`);
  }
});

test('G: Prescribe SOS control has switch role', async t => {
  const { screen } = await openState(t, 'd-default');
  const toggle = screen.locator('#ps-sos');
  await toggle.waitFor();
  assert.equal(await toggle.getAttribute('role'), 'switch');
  assert.equal(await screen.getByRole('switch').and(toggle).count(), 1);
});

test('G: Rx viewer disables zoom-out at 50% and announces the zoom level politely', async t => {
  const { page } = await openState(t, 'a-rx-viewer');
  const viewer = page.locator('#rx-overlay');
  const zoomOut = viewer.getByRole('button', { name: 'Zoom out', exact: true });
  const label = viewer.locator('#rx-zoom-label');
  await zoomOut.waitFor();
  await label.waitFor();
  assert.match(await label.innerText(), /^100\s*%$/);

  // Allow any step size while keeping the loop bounded if zoom never updates.
  for (let taps = 0; taps < 50 && !/^50\s*%$/.test(await label.innerText()); taps++) {
    assert.ok(await zoomOut.isEnabled(), 'Zoom-out stays enabled above 50%');
    await zoomOut.click();
  }
  assert.match(await label.innerText(), /^50\s*%$/);
  assert.equal(await zoomOut.isDisabled(), true);
  assert.equal(await label.evaluate(element => element.closest('[aria-live]')?.getAttribute('aria-live')), 'polite');
});
