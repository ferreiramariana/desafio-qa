import LoginPage from '../pages/LoginPage'
import HomePage from '../pages/HomePage'

describe('Login', () => {

    beforeEach(() => {
        HomePage.visit()
        HomePage.checkpointBanner()
    })

    context('sucesso', () => {
        it('deve logar com credenciais válidas', () => {
            const username = 'demouser'
            /*  ou
                | image_not_loading_user |
                | existing_orders_user |
                | fav_user |
                | locked_user | 
            */
            const password = 'testingisfun99'

            HomePage.clickSignIn()
            LoginPage.login(username, password)
            HomePage.checkpointUser(username)
        })
    })

    context('falhas de validações', () => {
        it('deve exibir erro ao submeter com campos vazios', () => {
            HomePage.clickSignIn()
            LoginPage.submit()
            LoginPage.checkpointErrorMessage('Invalid Username')
        })

        it('deve exibir erro ao submeter sem senha', () => {
            HomePage.clickSignIn()
            LoginPage.selectUsername('demouser')
            LoginPage.submit()
            LoginPage.checkpointErrorMessage('Invalid Password')
        })
    })

    context('credenciais inválidas', () => {
        it('deve exibir erro para senha inválida', () => {
            HomePage.clickSignIn()
            LoginPage.login('demouser', 'senha-invalida')
            LoginPage.checkpointErrorMessage('Invalid Password')
        })

        it('deve exibir erro para usuário inválido', () => {
            HomePage.clickSignIn()
            LoginPage.login('usuario-invalido', 'testingisfun99')
            LoginPage.checkpointErrorMessage('Invalid Username')
        })

        it('deve exibir erro para usuário e senha inválidos', () => {
            HomePage.clickSignIn()
            LoginPage.login('usuario-invalido', 'senha-invalida')
            LoginPage.checkpointErrorMessage('Invalid Username')
        })
    })

    context('restrições de contas', () => {
        it('deve exibir mensagem de conta bloqueada', () => {
            HomePage.clickSignIn()
            LoginPage.login('locked_user', 'testingisfun99')
            LoginPage.checkpointErrorMessage('Your account has been locked.')
        })
    })
})