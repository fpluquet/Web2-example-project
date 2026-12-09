import { defineConfig } from 'cypress';

const PORT = process.env.E2E_PORT || '3100';

/**
 * Cypress — mode pédagogique « navigateur visible ».
 *
 * Avant `npm run test:cypress:open`, démarrer le serveur e2e :
 *   npm run start:e2e
 */
export default defineConfig({
  e2e: {
    baseUrl: `http://localhost:${PORT}`,
    specPattern: 'e2e/cypress/e2e/**/*.cy.js',
    supportFile: 'e2e/cypress/support/e2e.js',
    fixturesFolder: false,
    video: false,
    screenshotOnRunFailure: true,
    screenshotsFolder: 'e2e/cypress/screenshots',
    videosFolder: 'e2e/cypress/videos',
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 10_000
  }
});
