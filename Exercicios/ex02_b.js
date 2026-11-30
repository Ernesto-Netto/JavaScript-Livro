//Cria referencia ao form e aos elementos h3 e h4
const frm = document.querySelector("form");
const resp1 = document.querySelector("h3");
const resp2 = document.querySelector("h4");

//Cria um "ouvinte" de evento, que é acionado somente quando o botão submit for clicado
frm.addEventListener("submit", (e)=> {
    //obtém o conteúdo dos campos
    const valor = frm.inValor.value;
    const tempo= (frm.inTempo.value) / 15;


    const total = Math.ceil(tempo) * valor //Arredonda o resultao para cima!

    //Exibe as respostas
    resp1.innerText = `Valor a pagar R$: ${total.toFixed(2)}`;
    //resp2.innerText = `Leve 2 por apenas R$ ${promo};`

    e.preventDefault() //Evita o envio do Formulário.

})