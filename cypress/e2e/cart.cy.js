import LoginPage from '../pages/LoginPage'
import HomePage from '../pages/HomePage'

describe('Carrinho de compras', () => {

    const username = 'demouser'
    const password = 'testingisfun99'

    beforeEach(() => {
        HomePage.visit()
        HomePage.checkpointBanner()
    })

    context('adição de produtos', () => {
        it('adiciona produto sem estar logado', () => {
            const productName = 'iPhone 12'

            HomePage.addProductToCart(productName)
            HomePage.checkpointProductInCart(productName)

            cy.log('Produto adicionado: ' + productName)
        })

        it('adiciona múltiplos produtos logado', () => {
            HomePage.clickSignIn()
            LoginPage.login(username, password)
            HomePage.checkpointUser(username)

            HomePage.addProductToCart('iPhone 12')
            HomePage.checkpointProductInCart('iPhone 12')
            HomePage.addProductToCart('Galaxy S20')
            HomePage.checkpointProductInCart('Galaxy S20')

            cy.log('Produtos adicionados com sucesso!')
        })

        it('valor unitário coincide com o total do carrinho', () => {
            HomePage.clickSignIn()
            LoginPage.login(username, password)
            HomePage.checkpointUser(username)

            HomePage.addProductToCart('iPhone 12')
            HomePage.addProductToCart('Galaxy S20')

            HomePage.comparePrices()
        })
    })

    context('quantidade de produtos', () => {
        beforeEach(() => {
            HomePage.clickSignIn()
            LoginPage.login(username, password)
            HomePage.checkpointUser(username)
        })

        it('incrementa quantidade ao adicionar o mesmo produto 2x', () => {
            HomePage.addProductToCart('iPhone XS Max')
            HomePage.clickIncrementProduct()

            HomePage.checkProductQuantity(2)
        })

        it('decrementa quantidade do produto', () => {
            HomePage.addProductToCart('iPhone XS Max')
            HomePage.clickIncrementProduct()
            HomePage.clickDecrementProduct()

            HomePage.checkProductQuantity(1)
        })

        it('exclui produto do carrinho', () => {
            HomePage.addProductToCart('iPhone XS Max')
            HomePage.clickDeleteProduct()

            HomePage.checkEmptyCart()
        })
    })

    context('persistência de dados', () => {
        beforeEach(() => {
            HomePage.clickSignIn()
            LoginPage.login(username, password)
            HomePage.checkpointUser(username)
        })

        it('persiste após recarregar a página', () => {
            HomePage.addProductToCart('iPhone XS Max')
            HomePage.reloadPage()

            HomePage.clickOnCart()
            HomePage.checkpointProductInCart('iPhone XS Max')
        })

        it('persiste após relogar', () => {
            HomePage.addProductToCart('iPhone XS Max')
            HomePage.clickLogout()

            HomePage.clickSignIn()
            LoginPage.login(username, password)
            HomePage.checkpointUser(username)

            HomePage.clickOnCart()
            HomePage.checkpointProductInCart('iPhone XS Max')
        })

        it('persiste itens adicionados antes do login', () => {
            HomePage.clickLogout()

            HomePage.addProductToCart('iPhone 11')

            HomePage.clickSignIn()
            LoginPage.login(username, password)
            HomePage.checkpointUser(username)

            HomePage.clickOnCart()
            HomePage.checkpointProductInCart('iPhone 11')
        })
    })
})