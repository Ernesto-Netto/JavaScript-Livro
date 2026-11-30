//Cria referencia ao form e aos elementos h3 e h4
const frm = document.querySelector("form");
const resp1 = document.querySelector("h3");
const resp2 = document.querySelector("h4");

//Cria um "ouvinte" de evento, que é acionado somente quando o botão submit for clicado
frm.addEventListener("submit", (e)=> {
    //obtém o conteúdo dos campos
    const produto = frm.inProduto.value;
    const preco= Number(frm.inPreco.value);


    const promo2 = preco / 2;
    const promo = (preco * 2 ) + promo2; //Arredonda o resultao para baixo


    //Exibe as respostas
    resp1.innerText = `${produto} - Promoção: Leve 3 por R$: ${promo.toFixed(2)}`;
    resp2.innerText = `o 3º produto custa apenas R$ ${promo2.toFixed(2)};`

    e.preventDefault() //Evita o envio do Formulário.

})