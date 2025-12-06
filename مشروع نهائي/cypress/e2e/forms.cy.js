describe('Forms Tests', () => {
  beforeEach(() => {
    cy.visit('index.html');
  });

  it('Create Set Form - happy path', () => {
    cy.get('[data-cy="set-name"]').type('Test Set');
    cy.get('[data-cy="create-set-form"]').submit();
    cy.get('.cardSetContainer').should('exist');
  });

  it('Create Set Form - unhappy path', () => {
    cy.get('[data-cy="set-name"]').clear();
    cy.get('[data-cy="create-set-form"]').submit();
    cy.get('[data-cy="set-error"]').should('contain', 'Set name cannot be empty');
  });

  it('Add Card Form - happy path', () => {
    cy.get('[data-cy="set-name"]').type('Test Set');
    cy.get('[data-cy="create-set-form"]').submit();

    cy.get('[data-cy="card-question"]').type('Q1');
    cy.get('[data-cy="card-answer"]').type('A1');
    cy.get('[data-cy="add-card-form"]').submit();

    cy.get('.card').should('contain', 'Q1').and('contain', 'A1');
  });

  it('Add Card Form - unhappy path', () => {
    cy.get('[data-cy="add-card-form"]').submit();
    cy.get('[data-cy="card-error"]').should('contain', 'Fields cannot be empty');
  });
});
