import { defineConfig } from '@playwright/test';

// Tests run against the production build (vite preview), so they check what actually ships.
// Set BASE_URL to test a running dev server or a deployed copy instead.
const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: 'tests',
  outputDir: 'test-results',
  reporter: 'list',
  // A couple of animation tests can time out on a busy machine; on CI, retry before failing.
  retries: process.env.CI ? 2 : 0,
  use: { baseURL, trace: 'off' },
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: 'npm run build && npx vite preview --host 127.0.0.1',
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});
