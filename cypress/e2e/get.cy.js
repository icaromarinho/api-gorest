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

    describe('Listagem de usuários', () => {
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
    })

    describe('Paginação de usuários', () => {
        it('Deve retornar 10 usuários na primeira página e 10 na segunda', () => {

            cy.env(['token']).then(({ token }) => {
                cy.getUsersWithParams('page=1&per_page=10', token).then(firstPageResponse => {
                    expect(firstPageResponse.status).to.eq(200)
                    expect(firstPageResponse.body).to.have.length(10)

                    cy.getUsersWithParams('page=2&per_page=10', token).then(secondPageResponse => {
                        expect(secondPageResponse.status).to.eq(200)
                        expect(secondPageResponse.body).to.have.length(10)

                        const firstPageIds = firstPageResponse.body.map(user => user.id)
                        const hasRepeatedUser = secondPageResponse.body.some(user => firstPageIds.includes(user.id))

                        expect(hasRepeatedUser).to.be.false
                    })
                })
            })
        })
    })

    describe('Filtros de usuários', () => {
        it('Deve retornar apenas usuários com status ativo', () => {
            cy.env(['token']).then(({ token }) => {
                cy.getUsersWithParams('status=active', token).then(response => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.be.an('array').that.is.not.empty
                    expect(response.body.every(user => user.status === 'active')).to.be.true
                })
            })
        })

        it('Deve retornar apenas usuários com status inativo', () => {
            cy.env(['token']).then(({ token }) => {
                cy.getUsersWithParams('status=inactive', token).then(response => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.be.an('array').that.is.not.empty
                    expect(response.body.every(user => user.status === 'inactive')).to.be.true
                })
            })
        })

        it('Deve retornar apenas usuários do gênero masculino', () => {
            cy.env(['token']).then(({ token }) => {
                cy.getUsersWithParams('gender=male', token).then(response => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.be.an('array').that.is.not.empty
                    expect(response.body.every(user => user.gender === 'male')).to.be.true
                })
            })
        })

        it('Deve retornar apenas usuários do gênero feminino', () => {
            cy.env(['token']).then(({ token }) => {
                cy.getUsersWithParams('gender=female', token).then(response => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.be.an('array').that.is.not.empty
                    expect(response.body.every(user => user.gender === 'female')).to.be.true
                })
            })
        })

        it('Deve retornar apenas usuários masculinos com status ativo', () => {
            cy.env(['token']).then(({ token }) => {
                cy.getUsersWithParams('gender=male&status=active', token).then(response => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.be.an('array').that.is.not.empty
                    expect(response.body.every(user => user.gender === 'male' && user.status === 'active')).to.be.true
                })
            })
        })

        it('Deve retornar uma lista vazia quando nenhum usuário corresponder ao filtro', () => {
            const uniqueEmail = encodeURIComponent(faker.internet.email().toLowerCase())

            cy.env(['token']).then(({ token }) => {
                cy.getUsersWithParams(`email=${uniqueEmail}`, token).then(response => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.be.an('array')
                    expect(response.body).to.have.length(0)
                })
            })
        })
    })

    describe('Parâmetros sem correspondência', () => {
        it('Deve retornar uma lista vazia ao buscar por nome sem correspondência', () => {
            cy.env(['token']).then(({ token }) => {
                cy.getUsersWithParams('per_page=100&name=invalid', token).then(response => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.be.an('array')
                    expect(response.body).to.have.length(0)
                })
            })
        })

        it('Deve retornar uma lista vazia ao buscar por e-mail sem correspondência', () => {
            cy.env(['token']).then(({ token }) => {
                cy.getUsersWithParams('per_page=100&email=invalid', token).then(response => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.be.an('array')
                    expect(response.body).to.have.length(0)
                })
            })
        })

        it('Deve retornar uma lista vazia ao buscar por gênero sem correspondência', () => {
            cy.env(['token']).then(({ token }) => {
                cy.getUsersWithParams('per_page=100&gender=invalid', token).then(response => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.be.an('array')
                    expect(response.body).to.have.length(0)
                })
            })
        })

        it('Deve retornar uma lista vazia ao buscar por status sem correspondência', () => {
            cy.env(['token']).then(({ token }) => {
                cy.getUsersWithParams('per_page=100&status=invalid', token).then(response => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.be.an('array')
                    expect(response.body).to.have.length(0)
                })
            })
        })
    })

    describe('Parâmetros sem valor informado', () => {
        it('Deve retornar registros ao buscar com o parâmetro nome sem valor', () => {
            cy.env(['token']).then(({ token }) => {
                cy.getUsersWithParams('per_page=100&name=', token).then(response => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.be.an('array').that.is.not.empty
                })
            })
        })

        it('Deve retornar registros ao buscar com o parâmetro e-mail sem valor', () => {
            cy.env(['token']).then(({ token }) => {
                cy.getUsersWithParams('per_page=100&email=', token).then(response => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.be.an('array').that.is.not.empty
                })
            })
        })

        it('Deve retornar registros ao buscar com o parâmetro gênero sem valor', () => {
            cy.env(['token']).then(({ token }) => {
                cy.getUsersWithParams('per_page=100&gender=', token).then(response => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.be.an('array').that.is.not.empty
                })
            })
        })

        it('Deve retornar registros ao buscar com o parâmetro status sem valor', () => {
            cy.env(['token']).then(({ token }) => {
                cy.getUsersWithParams('per_page=100&status=', token).then(response => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.be.an('array').that.is.not.empty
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
