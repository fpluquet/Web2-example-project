/**
 * Spec pédagogique Cypress — inscription et connexion.
 *
 * Objectif cours : montrer cy.visit, cy.get, cy.type, cy.click, cy.url.
 * Lancer avec : npm run start:e2e  puis  npm run test:cypress:open
 */
import { E2E_USERS } from '../../credentials.js';

describe('Inscription et connexion', () => {
  it('permet de créer un compte et d’arriver sur les tâches', () => {
    const stamp = Date.now();

    // cy.visit charge une page (équivalent d’ouvrir l’URL dans le navigateur)
    cy.visit('/auth/register.html');

    // cy.get sélectionne un élément du DOM (ici par id CSS)
    cy.get('#regUsername').type(`cyuser${stamp}`);
    cy.get('#regEmail').type(`cyuser${stamp}@example.com`);
    cy.get('#regPassword').type('Password123');

    cy.get('#registerForm button[type="submit"]').click();

    // Après inscription réussie, l’app redirige vers les todos
    cy.url().should('include', '/app/todos.html');
    cy.get('#appView').should('be.visible');
    cy.contains('h1', 'Mes tâches').should('be.visible');
  });

  it('connecte un utilisateur déjà seedé', () => {
    cy.visit('/auth/login.html');
    cy.get('#email').type(E2E_USERS.user.email);
    cy.get('#password').type(E2E_USERS.user.password);
    cy.get('#loginForm button[type="submit"]').click();

    cy.url().should('include', '/app/todos.html');
    cy.get('#appView').should('be.visible');
  });

  it('affiche une erreur si le mot de passe est faux', () => {
    cy.visit('/auth/login.html');
    cy.get('#email').type(E2E_USERS.user.email);
    cy.get('#password').type('WrongPass1');
    cy.get('#loginForm button[type="submit"]').click();

    // #loginMessage est le bandeau d’alerte de la page login
    cy.get('#loginMessage').should('be.visible').and('not.be.empty');
    cy.url().should('include', '/auth/login.html');
  });
});
