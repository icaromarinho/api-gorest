/// <reference types="cypress" />

import { faker } from "@faker-js/faker"

describe('DELETE /public/v2/users', () => {

    describe('DELETE de usuário existente', () => {
        const userToDelete = {
            name: faker.person.fullName(),
            email: faker.internet.email().toLowerCase(),
            gender: faker.helpers.arrayElement(['male', 'female']),
            status: faker.helpers.arrayElement(['active', 'inactive'])
        }

        let userId

        before(() => {
            cy.env(['token']).then(({ token }) => {
                cy.postUser(userToDelete, token).then(response => {
                    expect(response.status).to.eq(201)

                    userId = response.body.id
                })
            })
        })

        it('Deve excluir um usuário existente com sucesso', () => {
            cy.env(['token']).then(({ token }) => {
                cy.deleteUser(userId, token).then(response => {
                    expect(response.status).to.eq(204)
                    expect(response.body).to.be.empty
                })

                cy.getUserById(userId, token).then(response => {
                    expect(response.status).to.eq(404)
                })
            })
        })
    })

    describe('DELETE de usuário inexistente', () => {
        it('Deve rejeitar exclusão de um usuário inexistente', () => {
            const nonexistentUserId = 0

            cy.env(['token']).then(({ token }) => {
                cy.deleteUser(nonexistentUserId, token).then(response => {
                    expect(response.status).to.eq(404)
                    expect(response.body.message).to.eq('Resource not found')
                })
            })
        })
    })
})
