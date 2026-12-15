import { expect, test } from '@playwright/test';

// Loads each page and fails on any console error or failed request.
// Later phases extend this to focus and click every interactive element.
for (const path of ['./', './boring.html']) {
  test(`loads ${path} cleanly`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()));
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('requestfailed', (req) => errors.push(`request failed: ${req.url()}`));

    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    if (path === './') await expect(page.locator('#stage svg.room')).toBeVisible();
    await page.waitForLoadState('networkidle'); // catch broken image paths too
    expect(errors).toEqual([]);
  });
}

test('boring version lists every sauce and links to the shop', async ({ page }) => {
  await page.goto('./boring.html');
  for (const name of ['Tube Man', 'Vole 2X Spicy', 'Toad', 'Oops', 'J5']) {
    await expect(page.getByText(name, { exact: true })).toBeVisible();
  }
  await expect(page.getByRole('link', { name: /Hobby shop/ })).toHaveAttribute(
    'href',
    './shop.html',
  );
});
