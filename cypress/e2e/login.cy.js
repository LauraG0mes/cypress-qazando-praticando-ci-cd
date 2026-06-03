/// <reference types="cypress" />

import commum_page from '../support/pages/commum_page'
import login_page from '../support/pages/login_page'

const user_data = require('../fixtures/valid_user_data.json')
const invalid_data = require('../fixtures/invalid_data.json')

describe ('Login', () => {

    beforeEach('Acessar login de usuário', () => {
      commum_page.acessarLoginUsuario()     
    })

    it('Campo e-mail vazio', () => {
        login_page.clicarLogin()
        login_page.validarMensagemErro('E-mail inválido.')

    })

    it('E-mail inválido', () => {
        login_page.clicarLogin()
        login_page.preencherEmail(invalid_data.email) 
        login_page.validarMensagemErro('E-mail inválido.')

    })

    it('Campo senha vazio', () => {
        login_page.preencherEmail(user_data.email) 
        login_page.clicarLogin()
        login_page.validarMensagemErro('Senha inválida.')  

    })

    it('Senha inválida', () => {
        login_page.preencherEmail(user_data.email) 
        login_page.preencherSenha(invalid_data.password)
        login_page.clicarLogin()
        login_page.validarMensagemErro('Senha inválida.')  

    })

    it('Login com sucesso', () => {
        login_page.preencherEmail(user_data.email) 
        login_page.preencherSenha(user_data.password)
        login_page.clicarLembrarDeMim()
        login_page.clicarLogin()
        login_page.validarMensagemSucesso(user_data.email)
    })

})