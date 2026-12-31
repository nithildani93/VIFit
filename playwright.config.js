const { defineConfig, devices } = require('@playwright/test');
const { defineBddConfig } = require('playwright-bdd');

const port = Number(process.env.EXPO_E2E_PORT || 8081);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('EXPO_E2E_PORT must be a valid TCP port.');
}

const baseURL = process.env.PLAYWRIGHT_BASE_URL || `http://127.0.0.1:${port}`;
const useLocalServer = !process.env.PLAYWRIGHT_BASE_URL;
const testDir = defineBddConfig({
  features: 'tests/e2e/features/**/*.feature',
  steps: 'tests/e2e/steps/**/*.js',
  outputDir: '.features-gen',
  sourceMaps: true,
  missingSteps: 'fail-on-gen',
});

module.exports = defineConfig({
  testDir,
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 5_000 },
  outputDir: 'test-results',
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
  use: {
    baseURL,
    ...devices['Desktop Chrome'],
    actionTimeout: 10_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: useLocalServer ? {
    command: `npm run web -- --port ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: { EXPO_NO_TELEMETRY: '1' },
  } : undefined,
});
