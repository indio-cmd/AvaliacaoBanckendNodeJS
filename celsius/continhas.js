import bancoDeDados from "../repository/banco.js"


// achou uma saida interessante, mas, cada conta precisa ser um endpoint, vou te deixar 
// ajustar pq em tese funciona, mas nao esta coerente. Cada conversão = 1 endpoint, bl? 
export function celsiusFahnheit(req, res) {
    const valor = req.body.valor
    const resultado = (valor * 9 / 5) + 32

    bancoDeDados.push
        ({
            valor: valor,
            conversao: "celsius para fahrenheit",
            resultado: resultado
        })
    res.send({ resultado: resultado })
}

export function fahnheitCelsius(req, res) {
    const valor = req.body.valor
    const resultado = (valor - 32) * 5 / 9

    bancoDeDados.push({
        valor: valor,
        conversao: "fahrenheit para celsius",
        resultado: resultado
    })
    res.send({ resultado: resultado })
}

export function celsiusKelvin(req, res) {
    const valor = req.body.valor
    const resultado = valor + 273.15

    bancoDeDados.push({
        valor: valor,
        conversao: "celius para kelvin",
        resultado: resultado
    })
    res.send({ resultado: resultado })
}

export function kelvinCelsius(req, res) {
    const valor = req.body.valor
    const resultado = valor - 273.15

    bancoDeDados.push({
        valor: valor,
        conversao: "kelvin para celsius",
        resultado: resultado
    })
    res.send({ resultado: resultado })
}

export function celsiusReaumur(req, res) {
    const valor = req.body.valor
    const resultado = valor * 4 / 5

    bancoDeDados.push({
        valor: valor,
        conversao: "celsius para reaumur",
        resultado: resultado
    })
    res.send({ resultado: resultado })
}

export function celsiusRankine(req, res) {
    const valor = req.body.valor
    const resultado = (valor + 273.15) * 9 / 5

    bancoDeDados.push({
        valor: valor,
        conversao: "celsius para rankine",
        resultado: resultado
    })
    res.send({ resultado: resultado })
}


// conceito final A

