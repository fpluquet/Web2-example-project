import { defineConfig, devices } from '@playwright/test';

const PORT = process.env.E2E_PORT || '3100';
const baseURL = `http://localhost:${PORT}`;

/**
 * Playwright (headless) — parcours navigateur automatisés.
 * Le webServer lance l'app avec une base e2e dédiée et un seed léger.
 */
export default defineConfig({
  testDir: './e2e/playwright',
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  timeout: 30_000,
  use: {
    baseURL,
    headless: true,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure'
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ],
  webServer: {
    command: `node e2e/start-e2e-server.js`,
    url: baseURL,
    // Toujours repartir d’un seed propre (évite un serveur Cypress/ancien DB réutilisé)
    reuseExistingServer: false,
    timeout: 60_000,
    env: {
      ...process.env,
      PORT,
      DB_PATH: process.env.DB_PATH || './src/data/app.e2e.sqlite'
    }
  }
});
