// Support Cypress chargé avant chaque spec.
// Ici on centralise les commandes custom pédagogiques.

import { E2E_USERS } from '../../credentials.js';

Cypress.Commands.add('loginUi', (user = E2E_USERS.user) => {
  cy.visit('/auth/login.html');
  cy.get('#email').clear().type(user.email);
  cy.get('#password').clear().type(user.password);
  cy.get('#loginForm button[type="submit"]').click();
  cy.url().should('include', '/app/todos.html');
  cy.get('#appView').should('be.visible');
});

Cypress.Commands.add('loginAsAdmin', () => {
  cy.loginUi(E2E_USERS.admin);
});
