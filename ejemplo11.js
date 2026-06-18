function saludar() {
    return 'hola'
}

console.log(saludar())

// async function

async function saludoAsync() {
    return 'hola async'
}

console.log(await saludoAsync()) // Promise.resolve(valor)

// ANTES PROMESAS

function obtenerUsuario(id) {
    return fetch(`https://api.escuelajs.co/api/v1/users/${id}`)

    .then(res => {
        if(!res.ok) throw new Error(`HTTP ${res.status}`)

    return res.json()
    })
}

// AHORA ASYNC/AWAIT

async function obtenerUsuarioAsync(id) {
    const res = await fetch(`https://api.escuelajs.co/api/v1/users/${id}`)

    if(!res.ok) throw new Error(`HTTP ${res.status}`)

    return res.json()
}

const usuario = await obtenerUsuarioAsync(2)

console.log(usuario.name)

// Mini ejemplo

fetch('/api/user')
    .then(res => res.json())
    .then(data => console.log(data))

// async/await

const res = await fetch('/api/user')
const data = await res.json()

console.log(data)

// async en distintas formas de función 

async function cargar() {/* codigo */}

// Expresión de función

const cargar = async function() {/* codigo */}

// arrow function

const cargar = async () => {/* codigo */}

// Método de objeto

const api = {
    async obtener() {/* codigo */}
}

// Método de clase

class ServicioUsuarios {
    async obtener() {/* codigo */}
}

/**
 *  RETO: usar la siguiente API para obtener datos de usuarios y utilizar las cuatro primeras formas de función
 *  fetch https://jsonplaceholder.typicode.com/users/
*/

// Declaración de función

async function getUsers() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users/')

    if(!res.ok) throw new Error(`HTTP ${res.status}`)

    const data = await res.json()

    return data
}

// Expresión de función

const users = async function() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users/')

    if(!res.ok) throw new Error(`HTTP ${res.status}`)

    const data = await res.json()

    return data
}

// arrow function 

const users2 = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users/')

    if(!res.ok) throw new Error(`HTTP ${res.status}`)

    const data = await res.json()

    return data
}

// Método de objeto

const apiUsers = {
    async getUsers() {
        const res = await fetch('https://jsonplaceholder.typicode.com/users/')

        if(!res.ok) throw new Error(`HTTP ${res.status}`)

        const data = await res.json()

        return data
    }
}

// Método de clase

class User {
    async get() {
        const res = await fetch('https://jsonplaceholder.typicode.com/users/')

        if(!res.ok) throw new Error(`HTTP ${res.status}`)

        const data = await res.json()

        return data
    }
}

