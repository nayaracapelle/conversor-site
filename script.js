let cotacao = 0;

async function buscarCotacao() {
    try {
        let resposta = await fetch("https://open.er-api.com/v6/latest/USD");
        let dados = await resposta.json();
        cotacao = dados.rates.BRL;

        document.getElementById("cotacao").innerText =
            "Cotação atual: 1 USD = R$ " + cotacao.toFixed(2);
    } catch {
        document.getElementById("cotacao").innerText =
            "Erro ao carregar cotação.";
    }
}

function usdParaBrl() {
    let valor = document.getElementById("usd").value;
    document.getElementById("resultadoUsd").innerText =
        "R$ " + (valor * cotacao).toFixed(2);
}

function brlParaUsd() {
    let valor = document.getElementById("brl").value;
    document.getElementById("resultadoBrl").innerText =
        "US$ " + (valor / cotacao).toFixed(2);
}

buscarCotacao();