/// <reference types="cypress" />

import { faker } from "@faker-js/faker"

describe('PUT /public/v2/users', () => {

    const originalUser = {
        name: faker.person.fullName(),
        email: faker.internet.email().toLowerCase(),
        gender: 'male',
        status: 'active'
    }

    const updatedUser = {
        name: faker.person.fullName(),
        email: faker.internet.email().toLowerCase(),
        gender: 'female',
        status: 'inactive'
    }

    const incompleteUser = {
        name: 'Novo nome'
    }

    const incompleteTestOriginalUser = {
        name: faker.person.fullName(),
        email: faker.internet.email().toLowerCase(),
        gender: 'male',
        status: 'active'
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

    it('Deve atualizar um usuário existente', () => {
        cy.env(['token']).then(({ token }) => {
            cy.putUser(userId, updatedUser, token).then(response => {
                expect(response.status).to.eq(200)
                expect(response.body).to.exist
                expect(response.body.id).to.eq(userId)
                expect(response.body.name).to.eq(updatedUser.name)
                expect(response.body.email).to.eq(updatedUser.email)
                expect(response.body.gender).to.eq(updatedUser.gender)
                expect(response.body.status).to.eq(updatedUser.status)
            })
        })
    })

    describe('PUT com body incompleto', () => {

        let incompleteUserId

        before(() => {
            cy.env(['token']).then(({ token }) => {
                cy.postUser(incompleteTestOriginalUser, token).then(response => {
                    expect(response.status).to.eq(201)

                    incompleteUserId = response.body.id
                })
            })
        })

        it('Deve rejeitar atualização com body incompleto', () => {
            cy.env(['token']).then(({ token }) => {
                cy.putUser(incompleteUserId, incompleteUser, token).then(response => {
                    expect(response.status).to.eq(422)
                    expect(response.body).to.have.length(3)

                    const emailError = response.body.find((error) => error.field === 'email')
                    const genderError = response.body.find((error) => error.field === 'gender')
                    const statusError = response.body.find((error) => error.field === 'status')

                    expect(emailError).to.exist
                    expect(emailError.message).to.eq("can't be blank")
                    expect(genderError).to.exist
                    expect(genderError.message).to.eq("can't be blank, can be male or female")
                    expect(statusError).to.exist
                    expect(statusError.message).to.eq("can't be blank, can be active or inactive")
                })

                cy.getUser(token).then(response => {
                    expect(response.status).to.eq(200)

                    const user = response.body.find((item) => item.id === incompleteUserId)

                    expect(user).to.exist
                    expect(user.id).to.eq(incompleteUserId)
                    expect(user.name).to.eq(incompleteTestOriginalUser.name)
                    expect(user.email).to.eq(incompleteTestOriginalUser.email)
                    expect(user.gender).to.eq(incompleteTestOriginalUser.gender)
                    expect(user.status).to.eq(incompleteTestOriginalUser.status)
                })
            })
        })

        after(() => {
            cy.env(['token']).then(({ token }) => {
                cy.deleteUser(incompleteUserId, token).then(response => {
                    expect(response.status).to.eq(204)
                })
            })
        })
    })

    describe('PUT para usuário inexistente', () => {

        const nonexistentUserId = 0

        const nonexistentUserUpdate = {
            name: faker.person.fullName(),
            email: faker.internet.email().toLowerCase(),
            gender: 'female',
            status: 'active'
        }

        before(() => {
            cy.env(['token']).then(({ token }) => {
                cy.getUser(token).then(response => {
                    expect(response.status).to.eq(200)

                    const user = response.body.find((item) => item.id === nonexistentUserId)

                    expect(user).to.not.exist
                })
            })
        })

        it('Deve rejeitar atualização de um usuário inexistente', () => {
            cy.env(['token']).then(({ token }) => {
                cy.putUser(nonexistentUserId, nonexistentUserUpdate, token).then(response => {
                    expect(response.status).to.eq(404)
                    expect(response.body).to.have.property('message')
                    expect(response.body.message).to.eq('Resource not found')
                })
            })
        })
    })

    after(() => {
        cy.env(['token']).then(({ token }) => {
            cy.getUser(token).then(response => {
                expect(response.status).to.eq(200)

                const user = response.body.find((item) => item.id === userId)

                expect(user).to.exist
                expect(user.id).to.eq(userId)
                expect(user.name).to.eq(updatedUser.name)
                expect(user.email).to.eq(updatedUser.email)
                expect(user.gender).to.eq(updatedUser.gender)
                expect(user.status).to.eq(updatedUser.status)
            })

            cy.deleteUser(userId, token).then(response => {
                expect(response.status).to.eq(204)
            })
        })
    })
})
