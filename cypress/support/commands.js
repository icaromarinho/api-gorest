Cypress.Commands.add('postUser', (newUser, token) => {
    return cy.api({
        method: 'POST',
        url: 'https://gorest.in/public/v2/users',
        body: newUser,
        headers: {
            Authorization: `Bearer ${token}`
        },
        failOnStatusCode: false
    })
})

Cypress.Commands.add('getUser', (token) => {
    return cy.api({
        method: 'GET',
        url: 'https://gorest.in/public/v2/users?per_page=100',
        headers: {
            Authorization: `Bearer ${token}`
        },
        failOnStatusCode: false
    })
})

Cypress.Commands.add('getUsersWithParams', (queryParams, token) => {
    return cy.api({
        method: 'GET',
        url: `https://gorest.in/public/v2/users?${queryParams}`,
        headers: {
            Authorization: `Bearer ${token}`
        },
        failOnStatusCode: false
    })
})

Cypress.Commands.add('getUserById', (id, token) => {
    return cy.api({
        method: 'GET',
        url: `https://gorest.in/public/v2/users/${id}`,
        headers: {
            Authorization: `Bearer ${token}`
        },
        failOnStatusCode: false
    })
})

Cypress.Commands.add('putUser', (id, updatedUser, token) => {
    return cy.api({
        method: 'PUT',
        url: `https://gorest.in/public/v2/users/${id}`,
        body: updatedUser,
        headers: {
            Authorization: `Bearer ${token}`
        },
        failOnStatusCode: false
    })
})

Cypress.Commands.add('patchUser', (id, updatedUser, token) => {
    return cy.api({
        method: 'PATCH',
        url: `https://gorest.in/public/v2/users/${id}`,
        body: updatedUser,
        headers: {
            Authorization: `Bearer ${token}`
        },
        failOnStatusCode: false
    })
})

Cypress.Commands.add('deleteUser', (id, token) => {
    return cy.api({
        method: 'DELETE',
        url: `https://gorest.in/public/v2/users/${id}`,
        headers: {
            Authorization: `Bearer ${token}`
        },
        failOnStatusCode: false
    })
})
