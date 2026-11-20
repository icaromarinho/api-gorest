/// <reference types="cypress" />

import { faker } from "@faker-js/faker"

describe('GET /public/v2/users', () => {

    const actors = [
        {
            name: "Sylvester Stallone",
            email: faker.internet.email().toLowerCase(),
            gender: "male",
            status: "active"
        },
        {
            name: "Nicolas Cage",
            email: faker.internet.email().toLowerCase(),
            gender: "male",
            status: "active"
        },
        {
            name: "Emma Stone",
            email: faker.internet.email().toLowerCase(),
            gender: "female",
            status: "active"
        },
        {
            name: "Michael C. Hall",
            email: faker.internet.email().toLowerCase(),
            gender: "male",
            status: "inactive"
        }
    ]

    const createdUserIds = []

    before(() => {
        cy.env(['token']).then(({ token }) => {

            actors.forEach((actor) => {

                cy.postUser(actor, token).then(response => {
                    expect(response.status).to.eq(201)

                    createdUserIds.push(response.body.id)
                })
            })
        })

    })

    it('Deve retornar todos os usuários', () => {

        cy.env(['token']).then(({ token }) => {
            cy.getUser(token).then(response => {
                expect(response.status).to.eq(200)

                actors.forEach((actor) => {
                    const found = response.body.find((user) => user.email === actor.email)

                    expect(found).to.exist
                    expect(found.name).to.eq(actor.name)
                    expect(found.email).to.eq(actor.email)
                    expect(found).to.have.property('id')
                })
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