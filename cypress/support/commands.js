Cypress.Commands.overwrite('visit', (originalFn, url, options = {}) => {
  return cy.env(['authUser', 'authPass']).then(({ authUser, authPass }) => {
    return originalFn(url, {
      ...options,
      auth: {
        username: authUser,
        password: authPass,
      },
    })
  })
})

Cypress.Commands.add('login', (email, password) => {
  cy.contains('button', 'Sign In').click()
  cy.get('#signinEmail').type(email)
  cy.get('#signinPassword').type(password, { sensitive: true })
  cy.contains('.modal-content button', 'Login').click()
})

Cypress.Commands.overwrite('type', (originalFn, element, text, options) => {
  if (options && options.sensitive) {
    options.log = false
    Cypress.log({
      $el: element,
      name: 'type',
      message: '*'.repeat(text.length),
    })
  }

  return originalFn(element, text, options)
})