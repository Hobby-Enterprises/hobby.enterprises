import { expect, test } from '@playwright/test';

// Opt-in (timing depends on the machine): PERF=1 npx playwright test tests/perf.spec.ts
// Slows the CPU 4x (roughly a mid-range phone), runs the busiest interactions, and records how
// long each animation frame took.
test.skip(!process.env.PERF, 'set PERF=1 to run');

test('stays smooth under 4x CPU throttle', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });

  await page.evaluate(() => {
    const w = window as unknown as { frames_: number[] };
    w.frames_ = [];
    let last = performance.now();
    const tick = (t: number) => {
      w.frames_.push(t - last);
      last = t;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  const fridge = page.getByRole('button', { name: /Mini fridge/ });
  for (let i = 0; i < 5; i++) {
    await fridge.click();
    await page.getByRole('button', { name: /outlet/ }).click();
    await page.getByRole('button', { name: /dog/ }).click();
    await page.waitForTimeout(1000);
  }

  const frames = await page.evaluate(() =>
    (window as unknown as { frames_: number[] }).frames_.slice(5),
  );
  frames.sort((a, b) => a - b);
  const p95 = frames[Math.floor(frames.length * 0.95)];
  const long = frames.filter((f) => f > 50).length;
  console.log(
    `frames: ${frames.length}, median ${frames[frames.length >> 1].toFixed(1)} ms, ` +
      `p95 ${p95.toFixed(1)} ms, >50ms: ${long}`,
  );
  expect(p95).toBeLessThan(34); // 95% of frames at 30fps or better, even throttled
});
