/// <reference types="cypress" />

import commum_page from '../support/pages/commum_page'
import cadastro_page from '../support/pages/cadastro_usuario_pages' 

const user_data = require('../fixtures/valid_user_data.json')
const invalid_data = require('../fixtures/invalid_data.json')

describe ('Cadastro de usuário', () => {

   beforeEach('Acessar cadastro de usuário', () => {
      commum_page.acessarCadastroUsuario()     
    })

   it('Campo nome vazio', () => {
      cadastro_page.clicarCadastrar()
      cadastro_page.validarMensagemErro('O campo nome deve ser prenchido')
    })

   it('Campo e-mail vazio', () => {
      cadastro_page.preencheNome(user_data.name)
      cadastro_page.clicarCadastrar()
      cadastro_page.validarMensagemErro('O campo e-mail deve ser prenchido corretamente')

    })

   it('E-mail inválido', () => {
      cadastro_page.preencheNome(user_data.name)
      cadastro_page.preencheEmail(invalid_data.email)
      cadastro_page.clicarCadastrar()
      cadastro_page.validarMensagemErro('O campo e-mail deve ser prenchido corretamente')  


    })

   it('Campo senha vazio', () => {
      cadastro_page.preencheNome(user_data.name)
      cadastro_page.preencheEmail(user_data.email)
      cadastro_page.clicarCadastrar()
      cadastro_page.validarMensagemErro('O campo senha deve ter pelo menos 6 dígitos')   


    })

   it('Campo senha inválida', () => {
      cadastro_page.preencheNome(user_data.name)
      cadastro_page.preencheEmail(user_data.email)
      cadastro_page.preencheSenha(invalid_data.password)
      cadastro_page.clicarCadastrar()
      cadastro_page.validarMensagemErro('O campo senha deve ter pelo menos 6 dígitos')      


    })

   it('Cadastro com sucesso', () => {
      cadastro_page.preencheNome(user_data.name)
      cadastro_page.preencheEmail(user_data.email)
      cadastro_page.preencheSenha(user_data.password)
      cadastro_page.clicarCadastrar()    
      cadastro_page.validarMensagemSucesso(user_data.name)

    })    

})