const frm = document.querySelector("form"); //Obtém elementos da página
const resp = document.querySelector("h3");

frm.addEventListener("submit", (e) => { //Adiciona evento de submit ao formulário
    e.preventDefault(); //Evita o envio do formulário

    const numero = Number(frm.inNumero.value); //Obtém o valor do input e converte para número
    let resposta = `Entre ${numero} e 1 temos: `; //Inicializa a resposta com o número informado
    for (let i = numero; i > 1; i --) { //Loop de contagem regressiva
        resposta = resposta + i + ", " //Resposta acumula númeors e virgulas
    }
    resposta = resposta + "1."; //Adiciona o último número da contagem regressiva

    resp.innerText = resposta; //Exibe a resposta no elemento h3
})