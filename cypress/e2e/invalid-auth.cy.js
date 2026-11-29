/// <reference types="cypress" />

describe('Autenticação inválida da API GoRest', () => {
    const usersUrl = 'https://gorest.in/public/v2/users'
    const invalidToken = 'blocked-token'
    const userId = 0
    const authenticationMessage = 'Forbidden. This token does not have permission to access this endpoint.'

    it('Deve impedir o cadastro de usuário com token inválido', () => {
        cy.api({
            method: 'POST',
            url: usersUrl,
            body: {
                name: 'Usuário com token inválido',
                email: 'usuario-token-invalido@example.com',
                gender: 'male',
                status: 'active'
            },
            headers: {
                Authorization: `Bearer ${invalidToken}`
            },
            failOnStatusCode: false
        }).then(response => {
            expect(response.status).to.eq(403)
            expect(response.body.message).to.eq(authenticationMessage)
        })
    })

    it('Deve impedir a atualização de usuário com token inválido', () => {
        cy.api({
            method: 'PUT',
            url: `${usersUrl}/${userId}`,
            body: {
                name: 'Usuário com token inválido',
                email: 'usuario-token-invalido@example.com',
                gender: 'male',
                status: 'active'
            },
            headers: {
                Authorization: `Bearer ${invalidToken}`
            },
            failOnStatusCode: false
        }).then(response => {
            expect(response.status).to.eq(403)
            expect(response.body.message).to.eq(authenticationMessage)
        })
    })

    it('Deve impedir a atualização parcial de usuário com token inválido', () => {
        cy.api({
            method: 'PATCH',
            url: `${usersUrl}/${userId}`,
            body: {
                status: 'inactive'
            },
            headers: {
                Authorization: `Bearer ${invalidToken}`
            },
            failOnStatusCode: false
        }).then(response => {
            expect(response.status).to.eq(403)
            expect(response.body.message).to.eq(authenticationMessage)
        })
    })

    it('Deve impedir a exclusão de usuário com token inválido', () => {
        cy.api({
            method: 'DELETE',
            url: `${usersUrl}/${userId}`,
            headers: {
                Authorization: `Bearer ${invalidToken}`
            },
            failOnStatusCode: false
        }).then(response => {
            expect(response.status).to.eq(403)
            expect(response.body.message).to.eq(authenticationMessage)
        })
    })
})
