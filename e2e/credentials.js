/**
 * Comptes utilisés par le seed e2e et les specs Playwright / Cypress.
 * Fichier sans dépendance à la base — sûr à importer depuis les tests navigateur.
 */
export const E2E_USERS = {
  admin: {
    username: 'admin',
    email: 'admin@example.com',
    password: 'Admin1234',
    role: 'admin'
  },
  user: {
    username: 'alice',
    email: 'alice@example.com',
    password: 'Password123',
    role: 'user'
  }
};
