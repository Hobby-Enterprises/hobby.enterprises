import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { bundles, everythingSoldOut, shopSauces } from '../src/data/shop';

test.use({ viewport: { width: 390, height: 844 } });

test('Hobbypedia opens the Hobby 2026 Sauces article from the monitor, and closes with Esc', async ({
  page,
}) => {
  await page.goto('./');
  const wiki = page.getByRole('button', { name: /Hobbypedia/ });
  await wiki.click();

  const dialog = page.getByRole('dialog', { name: /Hobby 2026 Sauces/ });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('.wp-sauce')).toHaveCount(5);
  await expect(dialog.getByRole('link', { name: /Hobby shop/ }).first()).toHaveAttribute(
    'href',
    './shop.html',
  );
  // sizes come from the shop: the 8 oz Tube Man is sold out
  await expect(dialog.locator('.wp-sauce').first()).toContainText('8 oz swing top (sold out)');
  // the party is past: no sign-up link, but its page is still there
  await expect(dialog.getByRole('link', { name: /Sign up/ })).toHaveCount(0);
  await expect(dialog.locator('.wiki-shot img')).toHaveAttribute('src', /hobbypedia-screen/);
  // links within the article scroll it, without changing the page's address
  await dialog.getByRole('link', { name: 'Hobby Party' }).first().click();
  await expect(dialog.locator('#wiki-release')).toBeInViewport();
  expect(new URL(page.url()).hash).toBe('');
  await expect(page.locator('#hint')).toHaveClass(/is-gone/);

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(wiki).toBeFocused();
});

test('every hotspot that opens a dialog works from the keyboard alone', async ({ page }) => {
  await page.goto('./');
  const hotspots = page.locator('[role="button"][aria-haspopup="dialog"]');
  const count = await hotspots.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < count; i++) {
    const spot = hotspots.nth(i);
    await spot.focus();
    await page.keyboard.press('Enter');
    const dialog = page.locator('dialog[open]');
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(spot).toBeFocused();
  }
});

test('hotspots are at least 44x44 CSS px', async ({ page }) => {
  await page.goto('./');
  for (const spot of await page.locator('.hotspot .hit').all()) {
    const box = await spot.boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
});

for (const path of ['./', './boring.html', './shop.html']) {
  test(`axe: no serious accessibility issues on ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((v) => ['serious', 'critical'].includes(v.impact!));
    expect(serious.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
}

test('axe: no serious issues with the Hobbypedia overlay open', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: /Hobbypedia/ }).click();
  // Contrast checks are wrong mid-fade, so wait for the open animation to finish.
  await page
    .locator('#wiki')
    .evaluate((d) => Promise.all(d.getAnimations().map((a) => a.finished)));
  const results = await new AxeBuilder({ page }).include('#wiki').analyze();
  const serious = results.violations.filter((v) => ['serious', 'critical'].includes(v.impact!));
  expect(serious.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
});

test('fridge knocks out each sauce, bottles open cards, clean-up puts them back', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.goto('./');
  const fridge = page.getByRole('button', { name: /Mini fridge/ });

  for (let i = 1; i <= 5; i++) {
    await fridge.click();
    await expect(page.locator('.fallen-bottle[role="button"]')).toHaveCount(i);
  }
  await fridge.click(); // empty: just shakes
  await expect(page.locator('.fallen-bottle')).toHaveCount(5);

  // Each fallen bottle opens its own card, with its description and heat.
  await page.getByRole('button', { name: /Toad, spilled/ }).click();
  const card = page.getByRole('dialog', { name: 'Toad' });
  await expect(card).toBeVisible();
  await expect(card).toContainText('smoky, savory green sauce');
  await expect(card).toContainText('3 out of 5');
  await expect(card).not.toContainText('[OWNER TO PROVIDE]');
  await page.keyboard.press('Escape');

  const cleanUp = page.getByRole('button', { name: 'Clean up this mess' });
  await cleanUp.click();
  await expect(page.locator('.fallen-bottle')).toHaveCount(0);
  await expect(page.locator('.puddle')).toHaveCount(0);
  await expect(cleanUp).toHaveCount(0); // hidden from the accessibility tree again

  // And it works a second time.
  await fridge.click();
  await expect(page.locator('.fallen-bottle[role="button"]')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('the fun buttons (outlet, dog, PC, keyboard, mouse) work without errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.goto('./');
  for (const name of [/outlet/, /dog/, /computer tower/, /Keyboard/, /Mouse/]) {
    await page.getByRole('button', { name }).click();
  }
  await expect(page.locator('#pc-floppies > g')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('petting Dirt makes him smile, pant and wag, then he calms down', async ({ page }) => {
  await page.clock.install();
  await page.goto('./');
  const happy = page.locator('#dog-happy');
  await expect(happy).toHaveCSS('opacity', '0');
  await page.getByRole('button', { name: 'Dirt the dog: pet' }).click();
  await expect(happy).toHaveCSS('opacity', '1');
  await expect(page.locator('#dog-calm')).toHaveCSS('opacity', '0');
  await expect(page.locator('#dog-tail')).toHaveCSS('opacity', '1');
  await expect(page.locator('#dog-body')).toHaveClass(/is-panting/);
  await page.clock.runFor(6000);
  await expect(happy).toHaveCSS('opacity', '0');
  await expect(page.locator('#dog-body')).not.toHaveClass(/is-panting/);
});

test('poking the outlet starts a fire; three taps put it out and leave a scorch', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.goto('./');
  const fire = page.getByRole('button', { name: 'Fire! Tap to put it out' });
  await expect(fire).toHaveCount(0);
  await page.getByRole('button', { name: /outlet/ }).click();
  await expect(fire).toHaveCount(1);
  await expect(page.locator('#outlet-fire')).toHaveClass(/is-burning/);
  for (let i = 0; i < 3; i++) {
    await fire.click();
    await page.waitForTimeout(300);
  }
  await expect(fire).toHaveCount(0);
  await expect(page.locator('#outlet-scorch')).toBeVisible();
  expect(errors).toEqual([]);
});

test('Hobby Games opens a landing page that links to both games', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: /Hobby Games/ }).click();
  const dialog = page.getByRole('dialog', { name: 'Hobby Games' });
  await expect(dialog).toBeVisible();
  const play = dialog.locator('a.game-play');
  await expect(play).toHaveCount(2);
  await expect(play.nth(0)).toHaveAttribute(
    'href',
    'https://www.hobby.enterprises/games/whackavole/',
  );
  await expect(play.nth(1)).toHaveAttribute(
    'href',
    'https://www.hobby.enterprises/games/pepperpatrol/',
  );
  await expect(play.nth(0)).toHaveAttribute('target', '_blank');
});

test("the phone's reduce-motion setting is ignored: everything still animates", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(page.locator('#outlet-scorch')).toBeHidden(); // until a fire burns it
  const running = await page.evaluate(() => document.getAnimations().length);
  expect(running).toBeGreaterThan(0);
  await page.getByRole('button', { name: 'Dirt the dog: pet' }).click();
  await expect(page.locator('#dog-body')).toHaveClass(/is-panting/);
  await page.getByRole('button', { name: /Mini fridge/ }).click();
  await expect(page.locator('.fallen-bottle[role="button"]')).toHaveCount(1);
});

test('the Buy Sauce frame goes to the shop, and the hint bounces on load', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('#hint')).toHaveClass(/is-intro/);
  await page.getByRole('button', { name: /Buy Sauce/ }).click();
  await expect(page).toHaveURL(/shop\.html/);
});

test('shop: add a sauce and a bundle, then checkout says DM on Instagram', async ({ page }) => {
  test.skip(everythingSoldOut, 'nothing is for sale');
  await page.goto('./shop.html');
  await expect(page.locator('[data-id="tube-man"] .hurry')).toBeVisible(); // fewer than 20 left
  await expect(page.locator('[data-id="oops"] .hurry')).toHaveCount(0);
  await page.locator('[data-id="tube-man"]').click();
  await page.locator('#p-tube-man').getByText('5 oz').click();
  await page.locator('#p-tube-man').getByRole('button', { name: 'Add to cart' }).click();
  await page.locator('#p-tube-man .overlay-close').click();
  await page.locator('[data-id="core-sampler-2026"]').click();
  await page.locator('#p-core-sampler-2026').getByRole('button', { name: 'One more' }).click();
  await page.locator('#p-core-sampler-2026').getByRole('button', { name: 'Add to cart' }).click();
  await page.locator('#p-core-sampler-2026 .overlay-close').click();
  await expect(page.locator('.cart-count')).toHaveText('3');
  await page.locator('.cart-button').click();
  await expect(page.locator('.cart-total')).toContainText('$60');
  await page.getByRole('button', { name: 'Checkout' }).click();
  await expect(page.locator('#cart')).toContainText('DM @hobbyhotsauce on Instagram');
  await expect(page.getByRole('link', { name: 'Pay with Venmo' })).toHaveAttribute(
    'href',
    'https://venmo.com/u/hobbyHotSauce',
  );
  await expect(page.locator('.order-text')).toContainText(
    '2 x The No Flip 2026 Lineup bundle: $50',
  );
  await page.reload();
  await expect(page.locator('.cart-count')).toHaveText('3'); // cart survives a reload
});

test('the phone on the desk links to the Hobby Hot Sauce Instagram', async ({ page }) => {
  await page.goto('./');
  const phone = page.getByRole('link', { name: 'Hobby Hot Sauce on Instagram' });
  await expect(phone).toBeVisible();
  await expect(phone).toHaveAttribute('href', 'https://www.instagram.com/hobbyhotsauce/');
});

test('shop: Copy my order puts the order on the clipboard', async ({ page, context }) => {
  test.skip(everythingSoldOut, 'nothing is for sale');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./shop.html');
  await page.locator('[data-id="oops"]').click();
  await page.locator('#p-oops').getByRole('button', { name: 'Add to cart' }).click();
  await page.locator('#p-oops .overlay-close').click();
  await page.locator('.cart-button').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByRole('button', { name: 'Copy my order' }).click();
  await expect(page.getByRole('button', { name: /Copied/ })).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain('1 x Oops (5 oz): $7');
});

test('the Venmo frame on the wall links to the Hobby Hot Sauce Venmo', async ({ page }) => {
  await page.goto('./');
  const venmo = page.getByRole('link', { name: /Venmo @hobbyHotSauce/ });
  await expect(venmo).toBeVisible();
  await expect(venmo).toHaveAttribute('href', 'https://venmo.com/u/hobbyHotSauce');
});

test.describe('on a wide 16:9 desktop', () => {
  test.use({ viewport: { width: 1920, height: 970 } });

  test('the whole room fits: the sign and Venmo frame are not cut off at the top', async ({
    page,
  }) => {
    await page.goto('./');
    for (const id of ['#sign', '#venmo']) {
      const box = await page.locator(id).boundingBox();
      expect(box!.y).toBeGreaterThanOrEqual(0);
    }
  });
});

test('the windows follow the clock: stars and moon at night, sun in the day', async ({ page }) => {
  await page.goto('./?hour=2');
  await expect(page.locator('#sky-moon')).toBeVisible();
  await expect(page.locator('#sky-sun')).toBeHidden();
  expect(Number(await page.locator('#sky-stars').getAttribute('opacity'))).toBeGreaterThan(0.5);

  await page.goto('./?hour=12');
  await expect(page.locator('#sky-sun')).toBeVisible();
  await expect(page.locator('#sky-moon')).toBeHidden();
  expect(Number(await page.locator('#sky-stars').getAttribute('opacity'))).toBe(0);
});

test('shop: the Modest 2026 Lineup comes with a free Shit My Ass', async ({ page }) => {
  test.skip(everythingSoldOut, 'nothing is for sale');
  await page.goto('./shop.html');
  await page.locator('[data-id="modest-lineup-2026"]').click();
  const pageEl = page.locator('#p-modest-lineup-2026');
  await expect(pageEl.locator('.pp-price')).toContainText('$33');
  await expect(pageEl.locator('.pp-list li').last()).toContainText('FREE');
  await pageEl.getByRole('button', { name: 'Add to cart' }).click();
  await pageEl.locator('.overlay-close').click();
  await page.locator('.cart-button').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await expect(page.locator('.order-text')).toContainText('1 x The Modest 2026 Lineup bundle: $33');
});

test('shop: 8 oz Tube Man sold out, so its bundles are too; Toad is sold out and in no bundle', async ({
  page,
}) => {
  test.skip(everythingSoldOut, 'nothing is for sale');
  await page.goto('./shop.html');
  for (const id of ['lineup-2026', 'trio-2026']) {
    await expect(page.locator(`[data-id="${id}"]`)).toContainText('Sold out');
    await page.locator(`[data-id="${id}"]`).click();
    await expect(page.locator(`#p-${id}`).getByRole('button', { name: 'Sold out' })).toBeDisabled();
    await page.locator(`#p-${id} .overlay-close`).click();
  }
  // Every bundle: no 8 oz Tube Man (unless sold out) and no Toad at all
  const open = page.locator(
    '#bundle-grid .product:not(.is-sold-out) .product-open, #vault-grid .product:not(.is-sold-out) .product-open',
  );
  const ids = await open.evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.id!));
  for (const id of ids) {
    await page.locator(`[data-id="${id}"]`).click();
    const list = page.locator(`#p-${id} .pp-list`);
    if (await list.count()) {
      await expect(list).not.toContainText(/Tube Man 8 oz/);
    }
    await page.locator(`#p-${id} .overlay-close`).click();
  }
  const all = page.locator('#bundle-grid .product-open');
  const bundleIds = await all.evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.id!));
  for (const id of bundleIds) {
    await page.locator(`[data-id="${id}"]`).click();
    await expect(page.locator(`#p-${id} .pp-list`)).not.toContainText(/Toad(?! ’24)/);
    await page.locator(`#p-${id} .overlay-close`).click();
  }
  // Tube Man itself: the 5 oz still sells, the 8 oz can't be picked
  await page.locator('[data-id="tube-man"]').click();
  await expect(page.locator('#p-tube-man input[value="8 oz"]')).toBeDisabled();
  await expect(page.locator('#p-tube-man input[value="5 oz"]')).toBeChecked();
  await page.locator('#p-tube-man .overlay-close').click();
  // Toad (2026) is sold out in both sizes
  await expect(page.locator('[data-id="toad"]')).toContainText('Sold out');
  await page.locator('[data-id="toad"]').click();
  await expect(page.locator('#p-toad input[type="radio"]')).toHaveCount(2);
  for (const r of await page.locator('#p-toad input[type="radio"]').all())
    await expect(r).toBeDisabled();
  await expect(page.locator('#p-toad').getByRole('button', { name: 'Sold out' })).toBeDisabled();
});

test('shop: the sold-out 2026 Vole shows but cannot be added to the cart', async ({ page }) => {
  await page.goto('./shop.html');
  await expect(page.locator('[data-id="vole"]')).toContainText('Sold out');
  await page.locator('[data-id="vole"]').click();
  const vole = page.locator('#p-vole');
  await expect(vole.getByRole('button', { name: 'Sold out' })).toBeDisabled();
  await expect(vole.locator('input[type="radio"]')).toBeDisabled();
  // the bundles that had it now have the 2024 Vole
  await vole.locator('.overlay-close').click();
  await page.locator('[data-id="lineup-2026"]').click();
  await expect(page.locator('#p-lineup-2026 .pp-list')).toContainText('Vole ’24');
});

test('shop: the Heat Seeker Duo is Oops and Shit My Ass', async ({ page }) => {
  await page.goto('./shop.html');
  await page.locator('[data-id="heat-seeker-duo"]').click();
  const duo = page.locator('#p-heat-seeker-duo');
  await expect(duo.locator('.pp-price')).toContainText('$10');
  await expect(duo.locator('.pp-list li')).toHaveCount(2);
  await expect(duo.locator('.pp-list li').first()).toContainText('Oops');
  await expect(duo.locator('.pp-list li').last()).toContainText('Shit My Ass');
});

test('shop: when everything is sold out, nothing can be bought', async ({ page }) => {
  test.skip(!everythingSoldOut, 'the shop is selling');
  // A cart left over from before
  await page.addInitScript(() =>
    localStorage.setItem(
      'hobby-cart-v2',
      JSON.stringify([
        { key: 'oops|5 oz', name: 'Oops', detail: '5 oz', price: 7, qty: 2 },
        { key: 'bundle:juice-flight', name: 'Flight', detail: 'Bundle: x', price: 17, qty: 1 },
      ]),
    ),
  );
  await page.goto('./shop.html');
  await expect(page.locator('.cart-count')).toBeHidden();
  await page.locator('.cart-button').click();
  await expect(page.locator('#cart')).toContainText('Your cart is empty');
  await page.locator('#cart .overlay-close').click();

  const ids = [...shopSauces.map((s) => s.id), ...bundles.map((b) => b.slug)];
  await expect(page.locator('.product')).toHaveCount(ids.length);
  await expect(page.locator('.product.is-sold-out')).toHaveCount(ids.length);
  await expect(page.locator('.hurry')).toHaveCount(0);
  for (const id of ids) {
    await page.locator(`[data-id="${id}"]`).click();
    const product = page.locator(`#p-${id}`);
    await expect(product.getByRole('button', { name: 'Sold out' })).toBeDisabled();
    await expect(product.getByRole('button', { name: 'Add to cart' })).toHaveCount(0);
    await product.locator('.overlay-close').click();
  }
});
