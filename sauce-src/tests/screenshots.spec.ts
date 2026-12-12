import { test } from '@playwright/test';

// Target viewports from the plan (docs/HOBBY_SITE_PLAN.md, Phase 1).
const viewports = [
  { name: 'phone-360x800', width: 360, height: 800 },
  { name: 'phone-390x844', width: 390, height: 844 },
  // iPhone Safari with its toolbars showing: what people actually see.
  { name: 'phone-390x664-safari', width: 390, height: 664 },
  { name: 'phone-412x915', width: 412, height: 915 },
  { name: 'tablet-768x1024', width: 768, height: 1024 },
  { name: 'desktop-1440x900', width: 1440, height: 900 },
];

for (const vp of viewports) {
  test(`screenshot ${vp.name}`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('./');
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: `tests/__shots__/${vp.name}.png` });
  });
}

// Overlays, open, on a phone and on desktop.
for (const vp of [viewports[1], viewports[viewports.length - 1]]) {
  for (const [name, button] of [
    ['wiki', /Hobbypedia/],
    ['games', /Hobby Games/],
  ] as const) {
    test(`screenshot ${vp.name} ${name} overlay`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('./');
      await page.getByRole('button', { name: button }).click();
      await page.locator('dialog[open]').waitFor();
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(300); // let the open animation finish
      await page.screenshot({ path: `tests/__shots__/${vp.name}-${name}.png` });
    });
  }
}

// After the chaos: every sauce knocked out of the fridge, a floppy ejected.
for (const vp of [viewports[1], viewports[2], viewports[viewports.length - 1]]) {
  test(`screenshot ${vp.name} chaos`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('./');
    const fridge = page.getByRole('button', { name: /Mini fridge/ });
    for (let i = 1; i <= 5; i++) {
      await fridge.click();
      await page
        .locator('.fallen-bottle[role="button"]')
        .nth(i - 1)
        .waitFor();
    }
    await page.getByRole('button', { name: /computer tower/ }).click();
    await page.waitForTimeout(1600); // puddles finish spreading
    await page.screenshot({ path: `tests/__shots__/${vp.name}-chaos.png` });
  });
}

test('screenshot sauce card', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await page.getByRole('button', { name: /Mini fridge/ }).click();
  await page.getByRole('button', { name: /Tube Man, spilled/ }).click();
  await page.locator('dialog[open]').waitFor();
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'tests/__shots__/phone-390x844-sauce-card.png' });
});

// Close-up of the floor after the chaos, at phone pixel density, for checking the art.
test('zoom: floor chaos close-up', async ({ browser }) => {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
  });
  await page.goto('./');
  const fridge = page.getByRole('button', { name: /Mini fridge/ });
  for (let i = 1; i <= 5; i++) {
    await fridge.click();
    await page
      .locator('.fallen-bottle[role="button"]')
      .nth(i - 1)
      .waitFor();
  }
  await page.getByRole('button', { name: /computer tower/ }).click();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(1600);
  await page.screenshot({
    path: 'tests/__shots__/zoom-floor.png',
    clip: { x: 0, y: 560, width: 390, height: 284 },
  });
});
