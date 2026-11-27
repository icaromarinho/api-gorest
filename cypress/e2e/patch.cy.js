/// <reference types="cypress" />

import { faker } from "@faker-js/faker"

describe('PATCH /public/v2/users', () => {

    describe('PATCH parcial de usuário', () => {

        const originalUser = {
            name: faker.person.fullName(),
            email: faker.internet.email().toLowerCase(),
            gender: 'male',
            status: 'active'
        }

        const updatedUser = {
            name: faker.person.fullName()
        }

        let userId

        before(() => {
            cy.env(['token']).then(({ token }) => {
                cy.postUser(originalUser, token).then(response => {
                    expect(response.status).to.eq(201)

                    userId = response.body.id
                })
            })
        })

        it('Deve atualizar parcialmente um usuário existente', () => {
            cy.env(['token']).then(({ token }) => {
                cy.patchUser(userId, updatedUser, token).then(response => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.exist
                    expect(response.body.id).to.eq(userId)
                    expect(response.body.name).to.eq(updatedUser.name)
                    expect(response.body.email).to.eq(originalUser.email)
                    expect(response.body.gender).to.eq(originalUser.gender)
                    expect(response.body.status).to.eq(originalUser.status)
                })
            })
        })

        after(() => {
            cy.env(['token']).then(({ token }) => {
                cy.deleteUser(userId, token).then(response => {
                    expect(response.status).to.eq(204)
                })
            })
        })
    })

    describe('PATCH com dados inválidos', () => {

        const originalUser = {
            name: faker.person.fullName(),
            email: faker.internet.email().toLowerCase(),
            gender: 'female',
            status: 'active'
        }

        const invalidUserUpdate = {
            email: 'email-invalido'
        }

        let userId

        before(() => {
            cy.env(['token']).then(({ token }) => {
                cy.postUser(originalUser, token).then(response => {
                    expect(response.status).to.eq(201)

                    userId = response.body.id
                })
            })
        })

        it('Deve rejeitar atualização com dados inválidos', () => {
            cy.env(['token']).then(({ token }) => {
                cy.patchUser(userId, invalidUserUpdate, token).then(response => {
                    expect(response.status).to.eq(422)
                    expect(response.body).to.have.length(1)
                    expect(response.body[0].field).to.eq('email')
                    expect(response.body[0].message).to.eq('is invalid')
                })

                cy.getUser(token).then(response => {
                    expect(response.status).to.eq(200)

                    const user = response.body.find((item) => item.id === userId)

                    expect(user).to.exist
                    expect(user.name).to.eq(originalUser.name)
                    expect(user.email).to.eq(originalUser.email)
                    expect(user.gender).to.eq(originalUser.gender)
                    expect(user.status).to.eq(originalUser.status)
                })
            })
        })

        after(() => {
            cy.env(['token']).then(({ token }) => {
                cy.deleteUser(userId, token).then(response => {
                    expect(response.status).to.eq(204)
                })
            })
        })
    })
})
