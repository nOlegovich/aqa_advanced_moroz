const APP_URL = 'https://qauto.forstudy.space/'
const PASSWORD = 'Qwerty12345'



const enter = (field, value) => {
  cy.get(field).focus()
  if (value) {
    const sensitive = field.includes('Password')
    cy.get(field).type(value, { sensitive })
  }
  cy.get(field).blur()
}



const checkError = (field, value, message) => {
  enter(field, value)
  cy.get(field).parent().should('contain', message)
  cy.get(field).should('have.css', 'border-color', 'rgb(220, 53, 69)')
}



describe('Registration', () => {
  beforeEach(() => {
    cy.visit(APP_URL)
    cy.contains('button', 'Sign up').click()
  })

  it('Name: empty', () => {
    checkError('#signupName', '', 'Name is required')
  })

  it('Name: invalid', () => {
    checkError('#signupName', 'Nazariy1', 'Name is invalid')
  })

  it('Name: too short', () => {
    checkError('#signupName', 'a', 'Name has to be from 2 to 20 characters long')
  })

  it('Name: too long', () => {
    checkError(
      '#signupName',
      'a'.repeat(21),
      'Name has to be from 2 to 20 characters long',
    )
  })

  it('Last name: empty', () => {
    checkError('#signupLastName', '', 'Last name is required')
  })

  it('Last name: invalid', () => {
    checkError('#signupLastName', 'Moroz1', 'Last name is invalid')
  })

  it('Last name: too short', () => {
    checkError(
      '#signupLastName',
      'a',
      'Last name has to be from 2 to 20 characters long',
    )
  })

  it('Last name: too long', () => {
    checkError(
      '#signupLastName',
      'a'.repeat(21),
      'Last name has to be from 2 to 20 characters long',
    )
  })

  it('Name and Last name: spaces are ignored', () => {
    enter('#signupName', '  Nazariy  ')
    enter('#signupLastName', '  Moroz  ')
    cy.get('.invalid-feedback').should('not.exist')
  })

  it('Email: empty', () => {
    checkError('#signupEmail', '', 'Email required')
  })

  it('Email: invalid', () => {
    checkError('#signupEmail', 'test', 'Email is incorrect')
  })

  it('Password: empty', () => {
    checkError('#signupPassword', '', 'Password required')
  })

  it('Password: invalid', () => {
    checkError('#signupPassword', 'qwerty', 'Password has to be from 8 to 15')
  })

  it('Re-enter password: empty', () => {
    checkError('#signupRepeatPassword', '', 'Re-enter password required')
  })

  it('Re-enter password: does not match', () => {
    enter('#signupPassword', PASSWORD)
    checkError('#signupRepeatPassword', 'Qwerty999', 'Passwords do not match')
  })

  it('Register button is disabled for empty form', () => {
    cy.contains('.modal-content button', 'Register').should('be.disabled')
  })

  it('creates a user and logs in', () => {
    const email = `moroz-${Date.now()}@test.com`

    enter('#signupName', 'Nazariy')
    enter('#signupLastName', 'Moroz')
    enter('#signupEmail', email)
    enter('#signupPassword', PASSWORD)
    enter('#signupRepeatPassword', PASSWORD)
    cy.contains('.modal-content button', 'Register').click()
    cy.url().should('include', '/panel/garage')

    cy.clearAllCookies()
    cy.clearAllLocalStorage()
    cy.visit(APP_URL)
    cy.login(email, PASSWORD)
    cy.url().should('include', '/panel/garage')
  })
})