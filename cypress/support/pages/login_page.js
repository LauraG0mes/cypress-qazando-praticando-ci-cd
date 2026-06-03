/// <reference types="cypress" />

export default {
    clicarLogin() {
        cy.get('#btnLogin')
            .click()
    },

    validarMensagemErro(mensagem) {
        cy.get('.invalid_input')
            .then((element) => {
                expect(element).to.be.visible
                expect(element.text()).eq(mensagem)
            })
    },

    preencherEmail(email) {
        cy.get('#user')
            .type(email)
    },

    preencherSenha(senha) {
        cy.get('#password')
            .type(senha)
    },

    clicarLembrarDeMim() {
        cy.get('#materialUnchecked')
            .check()
    },

    validarMensagemSucesso(email) {
        cy.get('#swal2-title')
            .then((element) => {
                expect(element).to.be.visible
                expect(element.text()).eq('Login realizado')
            })

        cy.get('#swal2-html-container')    
            .then((element) => {
                expect(element).to.be.visible
                expect(element.text()).eq('Olá, ' + email)
            })
    }

}
