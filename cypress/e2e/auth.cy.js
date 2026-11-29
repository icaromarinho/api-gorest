/// <reference types="cypress" />

describe('Autenticação da API GoRest', () => {
    const usersUrl = 'https://gorest.in/public/v2/users'
    const userId = 0
    const authenticationMessage = 'Authentication failed. Please provide Authorization: Bearer <token> header.'

    it('Deve impedir o cadastro de usuário sem token', () => {
        cy.api({
            method: 'POST',
            url: usersUrl,
            body: {
                name: 'Usuário sem autenticação',
                email: 'usuario-sem-token@example.com',
                gender: 'male',
                status: 'active'
            },
            failOnStatusCode: false
        }).then(response => {
            expect(response.status).to.eq(401)
            expect(response.body.message).to.eq(authenticationMessage)
        })
    })

    it('Deve impedir a atualização de usuário sem token', () => {
        cy.api({
            method: 'PUT',
            url: `${usersUrl}/${userId}`,
            body: {
                name: 'Usuário sem autenticação',
                email: 'usuario-sem-token@example.com',
                gender: 'male',
                status: 'active'
            },
            failOnStatusCode: false
        }).then(response => {
            expect(response.status).to.eq(401)
            expect(response.body.message).to.eq(authenticationMessage)
        })
    })

    it('Deve impedir a atualização parcial de usuário sem token', () => {
        cy.api({
            method: 'PATCH',
            url: `${usersUrl}/${userId}`,
            body: {
                status: 'inactive'
            },
            failOnStatusCode: false
        }).then(response => {
            expect(response.status).to.eq(401)
            expect(response.body.message).to.eq(authenticationMessage)
        })
    })

    it('Deve impedir a exclusão de usuário sem token', () => {
        cy.api({
            method: 'DELETE',
            url: `${usersUrl}/${userId}`,
            failOnStatusCode: false
        }).then(response => {
            expect(response.status).to.eq(401)
            expect(response.body.message).to.eq(authenticationMessage)
        })
    })
})
