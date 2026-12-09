/**
 * Spec pédagogique Cypress — droits admin vs utilisateur.
 *
 * Montre la différence de menu et la redirection côté front
 * quand un non-admin ouvre /app/admin.html.
 */
import { E2E_USERS } from '../../credentials.js';

describe('Accès administrateur', () => {
  it('affiche le lien Utilisateurs et la table pour un admin', () => {
    cy.loginUi(E2E_USERS.admin);

    cy.get('#menuButton').click();
    cy.get('#menuAdmin').should('be.visible').and('contain', 'Utilisateurs');

    // cy.intercept avant la navigation pour capturer le chargement de la liste
    cy.intercept('GET', '/api/users*').as('listUsers');
    cy.visit('/app/admin.html');
    cy.get('#appView').should('be.visible');
    cy.wait('@listUsers');
    cy.get('#usersTableBody tr').should('have.length.at.least', 1);
  });

  it('redirige un utilisateur normal hors de la page admin', () => {
    cy.loginUi(E2E_USERS.user);

    cy.get('#menuButton').click();
    cy.get('#menuAdmin').should('not.be.visible');

    cy.visit('/app/admin.html');
    cy.url().should('include', '/app/todos.html');
  });
});
