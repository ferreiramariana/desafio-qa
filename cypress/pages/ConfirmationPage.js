class ConfirmationPage {
    
    successMessage() {
        cy.contains('Your Order has been successfully placed.').should('be.visible')
    }

}

export default new ConfirmationPage()