import LoginPage from '../pages/LoginPage'
import HomePage from '../pages/HomePage'
import CheckoutPage from '../pages/CheckoutPage'
import ConfirmationPage from '../pages/ConfirmationPage'

describe('Checkout', () => {

    const username = 'fav_user'
    const password = 'testingisfun99'

    beforeEach(() => {
        HomePage.visit()
        HomePage.checkpointBanner()

        HomePage.clickSignIn()
        LoginPage.login(username, password)
        HomePage.checkpointUser(username)
    })

    context('finalização de compra', () => {
        it('finaliza compra com sucesso', () => {
            HomePage.addProductToCart('Pixel 2')
            HomePage.clickCheckout()

            CheckoutPage.checkpoint()
            CheckoutPage.fillCheckoutField('First Name', 'João')
            CheckoutPage.fillCheckoutField('Last Name', 'Silva')
            CheckoutPage.fillCheckoutField('Address', 'Avenida Paranaíba, Centro')
            CheckoutPage.fillCheckoutField('State/Province', 'Goiás')
            CheckoutPage.fillCheckoutField('Postal Code', '123456')
            CheckoutPage.submit()

            ConfirmationPage.successMessage()
        })
    })

    context('validação de campos obrigatórios', () => {
        beforeEach(() => {
            HomePage.addProductToCart('iPhone 11')
            HomePage.clickCheckout()
            CheckoutPage.checkpoint()
        })

        it('exibe erro ao submeter sem preencher nenhum campo', () => {
            CheckoutPage.submit()
            CheckoutPage.checkValidationFailure()
        })

        it('exibe erro com First Name vazio', () => {
            CheckoutPage.fillCheckoutField('Last Name', 'Silva')
            CheckoutPage.fillCheckoutField('Address', 'Avenida Paranaíba, Centro')
            CheckoutPage.fillCheckoutField('State/Province', 'Goiás')
            CheckoutPage.fillCheckoutField('Postal Code', '123456')
            CheckoutPage.submit()
            CheckoutPage.checkValidationFailure()
        })

        it('exibe erro com Last Name vazio', () => {
            CheckoutPage.fillCheckoutField('First Name', 'Maria')
            CheckoutPage.fillCheckoutField('Address', 'Avenida Paranaíba, Centro')
            CheckoutPage.fillCheckoutField('State/Province', 'Goiás')
            CheckoutPage.fillCheckoutField('Postal Code', '123456')
            CheckoutPage.submit()
            CheckoutPage.checkValidationFailure()
        })

        it('exibe erro com Address vazio', () => {
            CheckoutPage.fillCheckoutField('First Name', 'João')
            CheckoutPage.fillCheckoutField('Last Name', 'Silva')
            CheckoutPage.fillCheckoutField('State/Province', 'Goiás')
            CheckoutPage.fillCheckoutField('Postal Code', '123456')
            CheckoutPage.submit()
            CheckoutPage.checkValidationFailure()
        })

        it('exibe erro com State/Province vazio', () => {
            CheckoutPage.fillCheckoutField('First Name', 'João')
            CheckoutPage.fillCheckoutField('Last Name', 'Silva')
            CheckoutPage.fillCheckoutField('Address', 'Avenida Paranaíba, Centro')
            CheckoutPage.fillCheckoutField('Postal Code', '123456')
            CheckoutPage.submit()
            CheckoutPage.checkValidationFailure()
        })

        it('exibe erro com Postal Code vazio', () => {
            CheckoutPage.fillCheckoutField('First Name', 'João')
            CheckoutPage.fillCheckoutField('Last Name', 'Silva')
            CheckoutPage.fillCheckoutField('Address', 'Avenida Paranaíba, Centro')
            CheckoutPage.fillCheckoutField('State/Province', 'Goiás')
            CheckoutPage.submit()
            CheckoutPage.checkValidationFailure()
        })
    })
})