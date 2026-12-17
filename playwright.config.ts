import { defineConfig, devices } from '@playwright/test'
import { existsSync } from 'node:fs'

// Usa il Chromium di sistema se presente (evita il download dei browser Playwright).
const SYSTEM_CHROMIUM = process.env.CHROMIUM_PATH ?? '/usr/bin/chromium'
const launchOptions = existsSync(SYSTEM_CHROMIUM) ? { executablePath: SYSTEM_CHROMIUM } : {}

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4180',
    serviceWorkers: 'block',
    trace: 'retain-on-failure',
    launchOptions,
  },
  webServer: {
    command: 'npm run build && python3 -m http.server 4180 --directory dist',
    url: 'http://localhost:4180',
    reuseExistingServer: false,
    timeout: 120_000,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], launchOptions } },
    {
      // Emulazione iPad su Chromium: stesso viewport e input touch (WebKit non disponibile qui).
      name: 'ipad',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 834, height: 1194 },
        hasTouch: true,
        isMobile: true,
        launchOptions,
      },
    },
  ],
})
