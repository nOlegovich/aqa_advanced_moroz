Cypress.Commands.overwrite('visit', (originalFn, url, options = {}) => {
  return cy.env(['authUser', 'authPass']).then(({ authUser, authPass }) => {
    return originalFn(url, {
      ...options,
      auth: {
        username: authUser,
        password: authPass,
      },
    });
  });
});