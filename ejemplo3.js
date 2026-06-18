// Macrotasks

setTimeout(() => console.log('timeout 1'), 0) // espera 0ms
setInterval(() => console.log('interval 1'), 1000) // se ejecuta cada 1000ms
document.addEventListener('click', () => console.log('click 1')) // eventos del DOm
setInmediate(() => console.log('inmediate 1')) // se ejecuta despues de la fase actual del Event Loop

// Microtasks

Promise.resolve().then(() => console.log('promise 1'))
Promise.resolve().then(() => console.log('promise 2'))
queueMicrotask(() => console.log('queueMicrotask 1'))

// Ejemplo

console.log('Inicio') // sync
setTimeout(() => console.log('Timeout'), 100) // macrotask
Promise.resolve().then(() => console.log('Promise')) // microtask
console.log('Fin') // sync