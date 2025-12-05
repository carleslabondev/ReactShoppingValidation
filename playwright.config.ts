import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  /* Run tests in parallel */
  fullyParallel: true,

  /* Retry on CI to reduce flakiness */
  retries: process.env.CI ? 2 : 0,

  /* Fail build on focusing a single test in CI */
  forbidOnly: !!process.env.CI,

  /* Reporter: list in terminal + HTML report with screenshots & video */
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }]
  ],

  use: {
    baseURL: 'https://react-shopping-cart-67954.firebaseapp.com/',
    headless: true,
    viewport: { width: 1280, height: 720 },
    /* Attach rich artifacts for debugging */
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    /* Reasonable timeouts */
    actionTimeout: 15000,
    navigationTimeout: 30000
  },

  /* Cross-browser parallel execution */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] }
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] }
    }
  ]
});