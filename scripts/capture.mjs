import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

// Pass the verified deployed URL to capture that instance with the same UI flow.
const base = process.argv[2] || 'http://127.0.0.1:4173/heritage-pattern-studio/';
const directory = fileURLToPath(new URL('../docs/presentation-assets/', import.meta.url));
const options = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' };
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ ...options, headless: true });
const errors = [];
function watch(page) {
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', response => {
    if (response.status() >= 400 && response.url().startsWith(new URL(base).origin)) {
      errors.push(response.status() + ' ' + response.url());
    }
  });
}
async function capture(page, name, fullPage = false) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(image => image.decode()));
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    await new Promise(requestAnimationFrame);
  });
  // Preserve real notification timing and avoid polluting the next slide.
  await page.locator('#status.show').waitFor({ state: 'hidden', timeout: 6000 });
  const size = await page.evaluate(() => ({ visible: innerWidth, content: document.documentElement.scrollWidth }));
  assert.ok(size.content <= size.visible + 1, '横向溢出 ' + name + ': ' + JSON.stringify(size));
  await page.screenshot({ path: join(directory, name + '.png'), fullPage, animations: 'disabled' });
  console.log(name, page.url());
}
try {
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 1040 }, locale: 'zh-CN', reducedMotion: 'reduce' });
  const page = await desktop.newPage();
  watch(page);
  const response = await page.goto(base, { waitUntil: 'networkidle' });
  assert.ok(response?.ok(), '站点访问失败');
  await page.getByRole('link', { name: '进入设计工作台' }).first().waitFor();
  await capture(page, '01-homepage', true);
  await page.getByRole('link', { name: '浏览纹样图鉴' }).first().click();
  await page.locator('#libraryGrid .libcard').first().waitFor();
  await capture(page, '02-pattern-library', true);
  await page.locator('button[data-act="detail:diamond"]').first().click();
  await page.locator('button[data-act="use:diamond"]').click();
  await page.locator('#canvasArt').waitFor();
  await capture(page, '03-design-workspace', true);

  // Generate a reproducible new design through the site's visible controls.
  await page.locator('#brief').fill('菱形纹、靛蓝与朱红、四方连续，适合帆布包设计。');
  await page.locator('button[data-act="parse"]').click();
  await page.locator('[data-param="size"]').focus();
  await page.locator('[data-param="size"]').press('ArrowRight');
  await page.locator('#seed').fill('38107');
  await page.locator('#seed').press('Tab');
  await page.locator('button[data-act="generate"]').click();
  assert.equal(await page.locator('.historyItem').count(), 1);
  await capture(page, '04-generation-process', true);
  await page.locator('button[data-act="batch"]').click();
  assert.equal(await page.locator('.variantGrid button').count(), 4);
  await capture(page, '05-pattern-variations');
  await page.locator('button[data-act="close"]').click();
  await page.locator('button[data-act="history:4"]').click();
  await page.locator('button[data-act="tiles:3"]').click();
  await page.locator('#zoom').selectOption('92');
  await capture(page, '06-seamless-pattern');
  await page.locator('button[data-act="provenance"]').click();
  await page.locator('dialog[open] .facts').waitFor();
  await capture(page, '07-cultural-provenance');
  await page.locator('button[data-act="close"]').click();
  await page.getByRole('link', { name: '应用到产品' }).click();
  await page.locator('[data-product="type"]').selectOption('tote');
  await page.locator('[data-product="repeat"]').press('ArrowLeft');
  await page.locator('[data-product="scale"]').press('ArrowRight');
  await capture(page, '08-product-application', true);

  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    locale: 'zh-CN', reducedMotion: 'reduce',
  });
  const phone = await mobile.newPage();
  watch(phone);
  await phone.goto(base, { waitUntil: 'networkidle' });
  await phone.getByRole('link', { name: '进入设计工作台' }).first().click();
  await phone.locator('#canvasArt').waitFor();
  await phone.locator('[data-param="palette"]').selectOption('indigo');
  await capture(phone, '09-mobile-preview');
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
