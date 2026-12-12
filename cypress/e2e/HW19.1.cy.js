describe('QAuto header and footer', () => {
  beforeEach(() => {
    cy.visit('/');
  });



  it('header buttons', () => {
    cy.get('header').contains('Home').should('be.visible');
    cy.get('header').contains('About').should('be.visible');
    cy.get('header').contains('Contacts').should('be.visible');
    cy.get('header').contains('Guest log in').should('be.visible');
    cy.get('header').contains('Sign In').should('be.visible');
  });


  it('header logo', () => {
    cy.get('header').find('a[href="/"]').first().should('be.visible');
  });


  it('footer links', () => {
    cy.get('a[href*="facebook"]').should('be.visible');
    cy.get('a[href*="t.me"]').should('be.visible');
    cy.get('a[href*="youtube"]').should('be.visible');
    cy.get('a[href*="instagram"]').should('be.visible');
    cy.get('a[href*="linkedin"]').should('be.visible');
  });


  it('footer ithillel.ua link', () => {
    cy.contains('a', 'ithillel.ua').should('be.visible');
  });



it('footer email', () => {
  cy.contains('a', 'support@ithillel.ua')
    .should('be.visible')
});
});