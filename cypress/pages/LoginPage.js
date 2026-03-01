class LoginPage {

    selectUsername(username) {
        cy.get('#username')
            .find('input')
            .click({ force: true })
            .type(username)

        cy.get('[class*="-option"]')
            .contains(username)
            .click()
    }

    selectPassword(password) {
        cy.get('#password')
            .find('input')
            .click({ force: true })
            .type(password)

        cy.get('[class*="-option"]')
            .contains(password)
            .click()
    }

    submit() {
        cy.get('#login-btn').click()
    }

    login(username, password) {
        this.selectUsername(username)
        this.selectPassword(password)
        this.submit()
    }

    checkpointErrorMessage(message) {
        cy.contains('.api-error', message)
            .should('be.visible')
            .click()
    }
}

export default new LoginPage()