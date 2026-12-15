const { chromium, devices } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const [url, sha, variant] = process.argv.slice(2);
  const expectedPack = variant === 'revisioned' ? 'charlie-' + sha.slice(0,12) + '.pck' : null;
  const { createHash } = require('node:crypto');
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
        let packResponse;
        page.on('response', response => { if (expectedPack && new URL(response.url()).pathname.endsWith('/' + expectedPack)) packResponse = response; });
        page.on('pageerror', e => errors.push(String(e)));
        page.on('console', m => { if (m.type() === 'error' && /SCRIPT ERROR|Parse Error|WebGL.*(failed|lost)|RuntimeError|abort\(/i.test(m.text())) errors.push(m.text()); });
        const marker = await context.request.get(new URL('build-commit.txt?sha=' + sha, url).href);
        assert.equal(marker.status(), 200);
        assert.equal((await marker.text()).trim(), sha);
        const launchURL = expectedPack ? new URL('?v=' + sha, url).href : url;
        const response = await page.goto(launchURL, { waitUntil: 'domcontentloaded', timeout: 90000 });
        assert.equal(response.status(), 200);
        await page.locator('#canvas').waitFor({ state: 'visible', timeout: 120000 });
        await page.locator('#status').waitFor({ state: 'hidden', timeout: 120000 });
        await page.waitForTimeout(2500);
        assert.equal(await page.locator('#status').isVisible(), false, 'Godot status/error overlay visible');
        if (expectedPack) {
          assert.ok(packResponse, 'Browser did not request the exact revisioned PCK');
          assert.equal(packResponse.status(), 200);
          const manifest = await context.request.get(new URL('build-pack.sha256?v=' + sha, url).href);
          assert.equal(manifest.status(), 200);
          const [digest, filename] = (await manifest.text()).trim().split(/\s+/);
          assert.equal(filename, expectedPack);
          assert.equal(createHash('sha256').update(await packResponse.body()).digest('hex'), digest, 'Browser loaded an unexpected PCK');
        }
        const bounds = await page.locator('#canvas').boundingBox();
        assert.ok(bounds && bounds.width > 100 && bounds.height > 100, 'Invalid canvas');
        // A continuously rendered mobile canvas need not become layout-stable.
        // Capture the visible viewport directly; keep the real mobile DPR and input test.
        const capture = () => page.screenshot({ scale: 'css', timeout: 60000 });
        const shot1 = await capture();
        if (name === 'desktop') { await page.keyboard.down('d'); await page.waitForTimeout(800); await page.keyboard.up('d'); }
        else { await page.touchscreen.tap(90, 265); await page.waitForTimeout(800); }
        const shot2 = await capture();
        assert.ok(!shot1.equals(shot2), 'Canvas did not update after input');
        assert.deepEqual(errors, []);
        console.log(name + ': Godot canvas loaded and changed after input, ' + sha);
      } finally { await context.close(); }
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
