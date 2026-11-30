//Cria referencia ao Formulário e ao elemento h3 (Onde seá exibida a resposta)
const frm = document.querySelector("form");
const resp = document.querySelector("h3");

//Cria um "ouvinte de evento, acionando quando o botão submit é clicado"
frm.addEventListener("submit", (e) => {
    //Obtém o conteudo digitado nos campos
    const quilo = Number(frm.inQuilo.value);
    const consumo = Number(frm.inConsumo.value);

    //Calcula o valor a ser pago!
    const valor = (quilo / 1000) * consumo;

    //Exibe a resposta!
    resp.innerText = `Valor a pagar R$: ${valor.toFixed(2)}`;

    //Evita o envio do Form!
    e.preventDefault();
})
