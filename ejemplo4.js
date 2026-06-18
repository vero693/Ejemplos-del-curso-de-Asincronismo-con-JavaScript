const numeros = [1, 2, 3]

numeros.forEach(function(numero) {
    console.log(numero)
})

numeros.forEach(numero => console.log(numero))

const dobles = numeros.map(numero => numero * 2)

console.log(dobles)

const pares = numeros.filter(numero => numero % 2 === 0)

// Callback Sicrono

console.log('antes')
[1, 2, 3].forEach(n => console.log(n))
console.log('despues')

// Callback Asincrono

console.log('antes')
setTimeout(() => console.log('despues', 0))
console.log('entre')

// Ejemplos

// setTimeout: ejeuta el callback despues de N milisegundos
setTimeout(() => console.log('Han pasado 200 segundos'), 2000)

// addEventListener: ejecuta el callback depsues de que ocurra un evento
document.querySelector('button').addEventListener('click', () => console.log('El usuario hizo click'))

// En ambos casos: tu decides la funcion, el entorno decide cuando llamarla



