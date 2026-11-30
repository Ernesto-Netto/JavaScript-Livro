//Cria referencia ao form e aos elementos h3 e h4
const frm = document.querySelector("form");
const resp1 = document.querySelector("h3");
const resp2 = document.querySelector("h4");

//Cria um "ouvinte" de evento, que é acionado somente quando o botão submit for clicado
frm.addEventListener("submit", (e)=> {
    //obtém o conteúdo dos campos
    const medicamento = frm.inMed.value;
    const preco= Number(frm.inPreco.value);


    const promo = (Math.floor(preco) * 2); //Arredonda o resultao para baixo

    //Exibe as respostas
    resp1.innerText = `Promoção de ${medicamento}`;
    resp2.innerText = `Leve 2 por apenas R$ ${promo};`

    e.preventDefault() //Evita o envio do Formulário.

})