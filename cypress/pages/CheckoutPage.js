class CheckoutPage {

    checkpoint() {
        cy.contains('Shipping Address').should('be.visible')
    }

    fillCheckoutField(label, value) {
        cy.contains('label', label)
            .siblings('input')
            .type(value)
    }

    submit() {
        cy.get('.button').click()
    }

    checkValidationFailure() {
        cy.get('input:invalid')
            .should('exist')
    }
}

export default new CheckoutPage()