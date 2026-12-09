/**
 * Spec pédagogique Cypress — CRUD todos côté interface.
 *
 * Montre aussi cy.intercept : espionner / attendre une requête API
 * avant d’asserter sur le DOM (évite les flakiness liées au réseau).
 */
describe('Todos (CRUD UI)', () => {
  beforeEach(() => {
    // Commande custom définie dans e2e/cypress/support/e2e.js
    cy.loginUi();
  });

  it('crée, coche et supprime une tâche', () => {
    const title = `Cypress todo ${Date.now()}`;

    // Intercepter la création avant de soumettre le formulaire
    cy.intercept('POST', '/api/todos').as('createTodo');
    cy.get('#todoTitle').type(title);
    cy.get('#todoForm button[type="submit"]').click();
    cy.wait('@createTodo').its('response.statusCode').should('eq', 201);

    cy.contains('li.todo-item', title).as('row');
    cy.get('@row').should('be.visible');

    cy.intercept('PUT', '/api/todos/*').as('updateTodo');
    cy.get('@row').find('input.todo-check').check();
    cy.wait('@updateTodo');
    cy.get('@row').should('have.class', 'completed');

    cy.intercept('DELETE', '/api/todos/*').as('deleteTodo');
    cy.get('@row').find('button.todo-delete').click();
    cy.wait('@deleteTodo');
    cy.contains('li.todo-item', title).should('not.exist');
  });

  it('filtre les tâches terminées', () => {
    const title = `Filtre ${Date.now()}`;

    cy.intercept('POST', '/api/todos').as('createTodo');
    cy.get('#todoTitle').type(title);
    cy.get('#todoForm button[type="submit"]').click();
    cy.wait('@createTodo');

    cy.contains('li.todo-item', title).find('input.todo-check').check();

    // Filtre client-side : pas d’appel API, on assert directement le DOM
    cy.get('.seg[data-filter="done"]').click();
    cy.contains('li.todo-item', title).should('be.visible');

    cy.get('.seg[data-filter="active"]').click();
    cy.contains('li.todo-item', title).should('not.exist');
  });
});
