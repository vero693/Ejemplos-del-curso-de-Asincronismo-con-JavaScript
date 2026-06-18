try {
    let usuario = undefined
    console.log(usuario.nombre) // error porque usuario es undefined
} catch(error) {
    console.log('No se pudo leer la propiedad')
}

// El problema con try/catch y asincronia

// try/catch no fucniona con callbacks asincronos

try {
    setTimeout(() => {
        throw new Error('Algo salió mal')
    }, 1000) // Este error NO lo atrapa el try/catch
} catch(error) {
    console.log('Nunca llega aqui') // Nunca se ejecuta
}

// El try/catch ya termino cuando el callback se ejecuta
// El error queda sin maejar y puede crashear el proceso

// la convencion de callbacks con error-first
fs.readFile('archivo.txt', 'utf-8', (err, data) => {
    if(err) {
        console.error('Error leyendo el archivo:', err.message)
        return
    }

    console.log('Contenido:', data)
})

function callback(error, resultado) {}

const fs = requiere('fs')

// fs.readFile sigue exactamnte la convencion error-first
fs.readFile('archive.txt', 'utf-8', function(error, datos) {
    if(error) {
        console.error('No se pudo leer el archivo:', error.message)

        return
    }

    console.log('Contenido:', datos)
})

// Lo mismo con fs.writeFile
fs.writeFile('salida.txt', 'Hola mundo', function(error) {
    if(error) {
        console.error('Error al escribir', error.message)

        return
    }

    console.log('Archivo guardado correctamente')
})

// Sin return - codigo peligroso

function procesarDatos(eror, datos) {
    if(error) {
        console.error('Error:', error.message)

        // ¡Falta el return! la funcion sigue ejecutandose
    }

    console.log(datos.length) // typeError si datos es null
}

// Con return - codigo seguro

function procesarDatos(eror, datos) {
    if(error) {
        console.error('Error:', error.message)
        
        return // Corta la ejecucion aqui
    }

    console.log(datos.length) // Solo llega aqui si no hubo error
}
