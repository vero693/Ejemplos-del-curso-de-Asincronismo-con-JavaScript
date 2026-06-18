async function cargarDashboard() {
    // Cada await espera el anterior - 900ms

    const usuario = await obtenerUsuario() // 300ms
    const repos = await obtenerRepos() // 400ms
    const orgs = await obtenerOrgs() // 200ms

    return { usuario, repos, orgs }
}

// Operaciones en paralelo

async function cargarDashboardEnParalelo() {
    // Todas las llamadas inician al mismo tiempo

    const [usuario, repos, orgs] = await Promise.all([
        obtenerUsuario(), // 30ms
        obtenerRepos(), // 400ms
        obtenerOrgs() // 200ms
    ])

    return { usuario, repos, orgs }
}

// Ejemplo con API de GitHub

// ❌ Sigue siendo secuencial aunque uses Promise.all
// El await antes de cada llamada las ejecuta de una en una

const username = 'vero693'
const usuario = await fetch(`https://api.github.com/users/${username}`).then(r => r.json()) // 300ms

// Estas dos no empiezan hasta que la de arriba termina

const [repos, orgs] = await Promise.all([
    fetch(`https://api.github.com/users/${username}/repos`).then(r => r.json()), // 400ms
    fetch(`https://api.github.com/users/${username}/orgs`).then(r => r.json()) // 200ms
])

// ✅ Paralelo correcto - iniciar todo antes del await

const obtenerPerfilCompleto = async username => {
    const urlBase = `https://api.github.com/users/${username}`

    const [usuario, repos, orgs] = await Promise.all([ // Lanzamos tres peticiones a GitHub y esperamos
        fetch(urlBase).then(res => res.json()),
        fetch(`${urlBase}/repos`).then(res => res.json()),
        fetch(`${urlBase}/orgs`).then(res => res.json())
    ])

    // Filtramos solo lo que nos importa

    return {
        nombre: usuario.name,
        bio: usuario.bio,
        seguidores: usuario.followers,
        totalRepos: repos.length,
        nombresRepos: repos.slice(0, 3).map(repo => repo.name), // Solo los primeros tres
        organizaciones: orgs.map(org => org.login)
    }
}

const res = await obtenerPerfilCompleto('vero693') // Esperamos que la función termine

console.log(res)

// Cuando ejecutar en secuencia

async function obtenerEstadisticasRango(username) {
    // Necesita el usario para verficar que existe
    const usuario = await obtenerUsuario(username)

    // Necesita al usuario para buscar sus repos
    const repos = await obtenerRepos(usuario.login)

    // Necesita sus respos para buscar el más popular
    const repoTop = await obtenerRepoMasPopular(repos)

    // Necesita el repo más popular para traer sus commits
    const commits = await obtenerCommits(repoTop.nombre)

    return commits
}

// Aqui la secuencia es correcta, cada paso depende del anterior

// Patrón mixto - secuencial y paralelo juntos

async function cargarPerfilRepo(repoId, usuarioId) {
    // Primero obtenemos el repo (necesario para todo lo demás)
    const repo = await obtenerRepo(usuarioId)

    // Con el repo disponible, lanzamos en paralelo todo lo que no dependa entre sí
    const [issues, forks, contributors] = await Promise.all([
        obtenerIssues(repo.id),
        obtenerForks(repo.nombre),
        obtenerContributors(repo.id, usuarioId)
    ])

    return { repo, issues, forks, contributors }
}