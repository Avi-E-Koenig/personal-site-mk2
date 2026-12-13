import { defineConfig, devices } from '@playwright/test'

// Journeys + axe run against a production build (next build && next start), never the
// dev server: dev overlays and unminified CSS skew both axe and layout.
// BASE_URL points the suite at another server (e.g. a Vercel preview) and skips webServer.
const port = Number(process.env.PORT ?? 3100)
const baseURL = process.env.BASE_URL ?? `http://localhost:${port}`

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // axe runs in Chromium only; the journeys cover the other engines.
    { name: 'firefox', use: { ...devices['Desktop Firefox'] }, testIgnore: /a11y\.spec/ },
    { name: 'webkit', use: { ...devices['Desktop Safari'] }, testIgnore: /a11y\.spec/ },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: `npm run build && npm run start -- --port ${port}`,
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 240_000,
      },
})
