const miPromesa = new Promise((resolve, reject) => {
    setTimeout(() => {
        const exito = true

        if(exito) {
            resolve('La operación fue exitosa')
        } else {
            reject('la operación falló')
        }
    }, 2000)
})

console.log(miPromesa)

const promesaResuelta = new Promise((resolve, reject) => {
    resolve('primer valor')
    resolve('segundo valor') // ignorado - ya estaba fullfiled
    reject(new Error('error')) // ignorado - ya estaba fullfiled
})

promesaResuelta.then(valor => console.log(valor)) // 'primer valor'

function obtenerNombre(data) {
    return new promise((resolve, reject) => {
        setTimeout(() => {
            if(data) {
                reject(new Error('Algo salió mal'))
            } else {
                resolve('Maria')
            }
        }, 500)
    })
}

// Cambia true por false para ver el otro comportamiento

obtenerNombre(true)
  .then(nombre => console.log('Hola', nombre))
  .catch(error => 'Error:', error.message)

// Aplicacion real, llamando API Colombia

fetch('https://api-colombia.com/api/v1/Department')
  .then(res => res.json())
  .then(departments => {
    console.log('Primer departamento:', departments[0].name)

    departments.forEach(dep => console.log(`${dep.name}: ${dep.population}`))
  })
  .catch(error => console.error('Error consultando API Colombia', error)) 