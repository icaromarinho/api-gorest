/// <reference types="cypress" />

describe('GET /public/v2/users', () => {

    const actors = [
        {
            name: "Sylvester Stallone",
            email: "sly@stallone.com",
            gender: "male",
            status: "active"
        },
        {
            name: "Nicolas Cage",
            email: "cage@cage.com",
            gender: "male",
            status: "active"
        },
        {
            name: "Emma Stone",
            email: "emma@stone.com",
            gender: "female",
            status: "active"
        },
        {
            name: "Michael C. Hall",
            email: "michael@hall.com",
            gender: "male",
            status: "inactive"
        }
    ]

    const createdUserIds = []

    before(() => {
        cy.env(['token']).then(({ token }) => {

            actors.forEach((actor) => {

                cy.api({
                    method: 'POST',
                    url: 'https://gorest.in/public/v2/users',
                    body: actor,
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    failOnStatusCode: false
                }).then(response => {
                    expect(response.status).to.eq(201)

                    createdUserIds.push(response.body.id)
                })
            })
        })

    })

    it('Deve retornar todos os usuários', () => {

        cy.env(['token']).then(({ token }) => {
            cy.api({
                method: 'GET',
                url: 'https://gorest.in/public/v2/users?per_page=100',
                headers: {
                    Authorization: `Bearer ${token}`
                },
                failOnStatusCode: false
            }).then(response => {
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
                cy.api({
                    method: 'DELETE',
                    url: `https://gorest.in/public/v2/users/${id}`,
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    failOnStatusCode: false
                }).then(response => {
                    expect(response.status).to.eq(204)
                })
            })
        })
    })
})