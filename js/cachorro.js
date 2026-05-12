async function cachorros() {
    const cachorro = document.getElementById('cachorro')
    try {
        const response = await fetch(`https://dog.ceo/api/breeds/image/random`)
        const dado = await response.json()
        cachorro.src = dado.message
    } catch {
        
    }
}