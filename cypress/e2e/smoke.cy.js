describe('QAuto', () => {
  it('opens the home page', () => {
    cy.visit('/');
    cy.url().should('include', 'qauto.forstudy.space');
    cy.get('header').should('be.visible');
  });
});