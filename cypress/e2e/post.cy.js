/// <reference types="cypress" />

import { faker } from "@faker-js/faker"

describe('POST /public/v2/users', () => {

    const createdUserIds = []

    const createUserData = () => ({
        name: faker.person.fullName(),
        email: faker.internet.email().toLowerCase(),
        gender: faker.helpers.arrayElement(['male', 'female']),
        status: faker.helpers.arrayElement(['active', 'inactive'])
    })

    const trackCreatedUser = (response) => {
        if (response.body?.id) {
            createdUserIds.push(response.body.id)
        }
    }

    it('Deve cadastrar um novo usuário', () => {
        const newUser = createUserData()

        cy.env(['token']).then(({ token }) => {
            cy.postUser(newUser, token).then(response => {
                trackCreatedUser(response)

                expect(response.status).to.eq(201)
                expect(response.body).to.include(newUser)
                expect(response.body).to.have.property('id')
            })
        })
    })

    it('O campo name deve ser obrigatório', () => {
        const { name, ...newUser } = createUserData()

        cy.env(['token']).then(({ token }) => {
            cy.postUser(newUser, token).then(response => {
                trackCreatedUser(response)

                expect(response.status).to.eq(422)
                expect(response.body).to.deep.include({
                    field: 'name',
                    message: "can't be blank"
                })
            })
        })
    })

    it('O campo email deve ser obrigatório', () => {
        const { email, ...newUser } = createUserData()

        cy.env(['token']).then(({ token }) => {
            cy.postUser(newUser, token).then(response => {
                trackCreatedUser(response)

                expect(response.status).to.eq(422)
                expect(response.body).to.deep.include({
                    field: 'email',
                    message: "can't be blank"
                })
            })
        })
    })

    it('O campo gender deve ser obrigatório', () => {
        const { gender, ...newUser } = createUserData()

        cy.env(['token']).then(({ token }) => {
            cy.postUser(newUser, token).then(response => {
                trackCreatedUser(response)

                expect(response.status).to.eq(422)
                expect(response.body).to.be.an('array')

                expect(response.body[0].field).to.eq('gender')
                expect(response.body[0].message).to.eq("can't be blank, can be male or female")
            })
        })
    })

    it('O campo status deve ser obrigatório', () => {
        const { status, ...newUser } = createUserData()

        cy.env(['token']).then(({ token }) => {
            cy.postUser(newUser, token).then(response => {
                trackCreatedUser(response)

                expect(response.status).to.eq(422)
                expect(response.body[0].field).to.eq('status')
                expect(response.body[0].message).to.eq("can't be blank, can be active or inactive")
            })
        })
    })

    after(() => {
        cy.env(['token']).then(({ token }) => {
            createdUserIds.forEach((id) => {
                cy.deleteUser(id, token).then(response => {
                    expect(response.status).to.eq(204)
                })
            })
        })
    })
})
