function obtenerUsuario(id) {
    return fetch(`https://api.escuelajs.co/api/v1/users/${id}`)

    .then(response => {
        if(!response.ok) {
            throw new Error('Error al obtener el usuario')
        }

        return response.json()
    })
}

obtenerUsuario(1)
    .then(usuario => {
        console.log('Usuario', usuario.name)
        return usuario
    })
    .then(usuario => {
        console.log('Id recibido:', usuario.id)
        return usuario
    })
    .then(usuario => {
        console.log('Role:', usuario.role)
        return usuario
    })
    .then(usuario => {
        console.log('Email:', usuario.email)
        return usuario
    })
    .catch(error => console.error('Error al obtener el usuario', error.message))

// ANTES: Callback Hell

// operacion1 = function(res1) {
//     operacion2(res1, function(res2) {
//         operacion3(res2, function(res3) {
//             console.log(res3)
//         })
//     })
// }

// // AHORA: Promise Chaining

// operacion1()
//     .then(res1 => operacion2(res1))
//     .then(res2 => operacion3(res2))
//     .then(res3 => console.log(res3))

// Retornando promesas dentro de .then()

function obtenerPedidos(userId) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve([{ id: 101, producto: 'Laptop'}, { id: 102, producto: 'Mouse' }])
        }, 400)
    })
}

function obtenerDetalle(pedidoId) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ id: pedidoId, estado: 'enviado', total: 1200})
        }, 300)
    })
}

// Encadenamiento con Promesas anidadas

obtenerUsuario(1)
    .then(usuario => obtenerPedidos(usuario.id)) // Retorna una Promesa
    .then(pedidos => obtenerDetalle(pedidos[0].id)) // Espera y retorna otra
    .then(detalle => console.log('Detalle:', detalle)) 

/**
 * RETO: usando la fake APi de Platzi, obtener un usuario, convertirlo a json
 *  transformar el string a uppercase, mostrar su role e imprimirlo en pantalla.
*/

function getUser(id) {
    return fetch(`https://api.escuelajs.co/api/v1/users/${id}`)

    .then(response => {
        if(!response.ok) {
            throw new Error('Error al obtener el usuario')
        }

        return response.json()
    })
}

getUser(2)
    .then(user => console.log(user.name.toUpperCase(), user.role))