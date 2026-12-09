export default {
  testEnvironment: 'node',
  // Ne pas exécuter les specs Playwright / Cypress via Jest
  testMatch: ['**/tests/**/*.test.js'],
  testPathIgnorePatterns: ['/node_modules/', '/e2e/']
};
