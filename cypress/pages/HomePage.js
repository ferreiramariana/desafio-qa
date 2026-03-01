class HomePage {

    visit() {
        cy.visit('https://bstackdemo.com/')
    }

    clickSignIn() {
        cy.contains('#signin', 'Sign In').click()
    }

    clickLogout() {
        cy.contains('#signin', 'Logout').click()
    }

    checkpointBanner() {
        cy.get('a[href="#"]').find('img[alt="banner main"]')
    }

    checkpointUser(username) {
        cy.get('span').contains(username).click()
    }

    addProductToCart(productName) {
        cy.contains('.shelf-item__title', productName)
            .parents('.shelf-item')
            .find('.shelf-item__buy-btn')
            .click()
    }

    checkpointProductInCart(productName) {
        cy.contains('.shelf-item__details .title', productName)
            .should('be.visible')
            .click()
    }

    clickIncrementProduct() {
        cy.get('button.change-product-button')
            .contains('+')
            .click()
    }

    clickDecrementProduct() {
        cy.get('button.change-product-button')
            .contains('-')
            .click()
    }

    clickDeleteProduct() {
        cy.get('.shelf-item__del').click()
    }

    clickCheckout() {
        cy.get('.buy-btn').click()
    }

    clickOnCart() {
        cy.get('.bag--float-cart-closed').click()
    }

    checkEmptyCart() {
        cy.contains('Add some products in the bag')
            .should('be.visible')
    }

    reloadPage() {
        cy.reload()
    }

    comparePrices() {
        let totalProductPrices = 0

        cy.get('.shelf-item__price p')
            .each(($el) => {
                const priceText = $el.text().replace(/[^0-9.]/g, '')
                totalProductPrices += parseFloat(priceText)
            })
            .then(() => {
                cy.log(`Total somado: ${totalProductPrices}`)

                cy.get('.sub-price__val')
                    .invoke('text')
                    .then((subtotalText) => {
                        const subtotal = parseFloat(
                            subtotalText.replace(/[^0-9.]/g, '')
                        )

                        cy.log(`Subtotal exibido: ${subtotal}`)

                        expect(totalProductPrices).to.be.closeTo(subtotal, 0.01)
                    })
            })
    }

    checkProductQuantity(expectedQuantity) {
        cy.get('.shelf-item__details p.desc')
            .invoke('text')
            .then((text) => {
                const quantity = parseInt(text.match(/Quantity:\s*(\d+)/)[1])
                cy.log(`Quantidade encontrada: ${quantity}`)
                expect(quantity).to.eq(expectedQuantity)
            })
    }
}

export default new HomePage()