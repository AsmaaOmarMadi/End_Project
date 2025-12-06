describe('Navigation Tests', () => {
  beforeEach(() => {
    cy.visit('index.html');
  });

  it('navigates to Card Set', () => {
    cy.get('[data-cy="cardset-link"]').click();
    cy.url().should('include', 'card-set.html');
  });

  it('navigates to About', () => {
    cy.get('[data-cy="about-link"]').click();
    cy.url().should('include', 'about.html');
  });

  it('navigates to Home', () => {
    cy.get('[data-cy="home-link"]').click();
    cy.url().should('include', 'index.html');
  });
});
