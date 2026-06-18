fetch('https://api-que-no-existe.com/datos')
    .then(response => response.json())
    .then(products => console.log(products))
    .catch(error => console.error('Error:', error.message))

// Donde cae el error importa

fetch('https://excuser-three.vercelapp/v1/excuse/developers/')
    .then(response => response.json())
    .then(data => {
        console.log('Excusa:', data[0].excuse)
        throw new Error('Fallo tras obtener la excusa') // Error forzado
    })
    .then(() => console.log('Este .then() se SALTA'))
    .catch(error => {
        console.error('Capturado:', error.message)
        
        return 'La cadena continua después del catch'
    })
    .then(valor => console.log('Recuperado:', valor))

// Ejemplo de finally

fetch('https://excuser-three.vercelapp/v1/excuse/developers/')
    .then(respuesta => respuesta.json())
    .then(data => console.log('Excusa:', data[0].excuse))
    .catch(error => console.log('Error:', error.message))
    .finally(() => {
        cargando = false // Siempre se ejecuta
        console.log('Cargando:', cargando) // false - tanto como si hubo error como si no
    })

// Cadena completa con buenas practicas

function cargarExcusa() {
    mostrarSpinner()

    fetch('https://excuser-three.vercelapp/v1/excuse/developers/')
        .then(res => {
            if(!res.ok) throw new Error(`Error: ${res.staus}`)
            
            return res.json()
        })
        .then(data => renderizarExcusa(data[0].excuse))
        .catch(error => mostrarMensajeError(error.message))
        .finally(() => ocultarSpinner())
}