async function reaisparadolar() {
    const real = document.getElementById("reais1").value
    try {
        const response = await fetch(`https://economia.awesomeapi.com.br/json/last/USD-BRL`)
        const dados = await response.json()

        const dolar = dados.USDBRL.high * real

        document.getElementById('dolar1').innerHTML = (dolar)

    }
    catch(error) {
        console.error(error);
    }
}
async function dolarparareais() {
    const dolar = document.getElementById("dolar2").value
    try {
        const response = await fetch(`https://economia.awesomeapi.com.br/json/last/USD-BRL`)
        const dados = await response.json()

        const real = dolar / dados.USDBRL.high

        document.getElementById('reais2').innerHTML = (real)

    }
    catch(error) {
        console.error(error);
    }
}