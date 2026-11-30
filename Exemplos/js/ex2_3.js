//Cria referencia ao Formulário e aos elementos de resposta (pelo id)
const frm = document.querySelector("form");
const resp1 = document.querySelector("#outResp1");
const resp2 = document.querySelector("#outResp2");
const resp3 = document.querySelector("#outResp3");

//Cria um "ouvinte de evento, acionando quando o botão submit é clicado"
frm.addEventListener("submit", (e) => {
    //Obtém os conteudos dos campos
    const veiculo = frm.inVeiculo.value;
    const preco = Number(frm.inPreco.value);

    //Calculos realizados pelo programa
    const entrada = preco * 0.50; //Calcula o valor da entrada!
    const parcela = (preco * 0.50) / 12; //Calcula o valor das parcelas

    //Exibe as resposta
    resp1.innerText = `Promoção ${veiculo}`;
    resp2.innerText = `Entrada de R$: ${entrada.toFixed(2)}`;
    resp3.innerText = `+ 12X de ${parcela.toFixed(2)}`

    //Evita o envio do Formulário em Branco
    e.preventDefault();
})