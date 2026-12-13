const { chromium, devices } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const [url, sha] = process.argv.slice(2);
  const browser = await chromium.launch({ args: ['--enable-webgl', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    for (const [name, options] of [
      ['desktop', { viewport: { width: 1280, height: 720 } }],
      ['mobile-landscape', { ...devices['Galaxy S9+'], viewport: { width: 780, height: 360 }, screen: { width: 780, height: 360 } }]
    ]) {
      const context = await browser.newContext(options);
      try {
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', e => errors.push(String(e)));
        page.on('console', m => { if (m.type() === 'error' && /SCRIPT ERROR|Parse Error|WebGL.*(failed|lost)|RuntimeError|abort\(/i.test(m.text())) errors.push(m.text()); });
        const marker = await context.request.get(new URL('build-commit.txt?sha=' + sha, url).href);
        assert.equal(marker.status(), 200);
        assert.equal((await marker.text()).trim(), sha);
        const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 });
        assert.equal(response.status(), 200);
        await page.locator('#canvas').waitFor({ state: 'visible', timeout: 120000 });
        await page.locator('#status').waitFor({ state: 'hidden', timeout: 120000 });
        await page.waitForTimeout(2500);
        assert.equal(await page.locator('#status').isVisible(), false, 'Godot status/error overlay visible');
        const bounds = await page.locator('#canvas').boundingBox();
        assert.ok(bounds && bounds.width > 100 && bounds.height > 100, 'Invalid canvas');
        const shot1 = await page.locator('#canvas').screenshot();
        if (name === 'desktop') { await page.keyboard.down('d'); await page.waitForTimeout(800); await page.keyboard.up('d'); }
        else { await page.touchscreen.tap(90, 265); await page.waitForTimeout(800); }
        const shot2 = await page.locator('#canvas').screenshot();
        assert.ok(!shot1.equals(shot2), 'Canvas did not update after input');
        assert.deepEqual(errors, []);
        console.log(name + ': Godot canvas loaded and changed after input, ' + sha);
      } finally { await context.close(); }
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
