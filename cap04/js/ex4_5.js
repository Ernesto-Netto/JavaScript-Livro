//Cria referencia ao form e elemento onde será exibida a resposta
const frm = document.querySelector("form");
const resp = document.querySelector("h3");

//Cria o ouvinte de evento, acionado quanto o botão submit for clicado
frm.addEventListener("submit", (e) => {
    e.preventDefault(); //Evita enviar o Formulário

    //Obtem e converte o conteudo do campo inHoraBrasil
    const numero = Number(frm.inNumero.value); //obtem o numero digitado no formulario
    const raiz = Math.sqrt(numero);   //Calcula a raiz quadrada do numero
    if (Number.isInteger(raiz)) {     //Se a raiz quadrado do numero for um numero inteiro
        resp.innerText = `Raiz: ${raiz}`;  //... mostra a raiz
    } else {
        resp.innerText = `Não há raiz exata para ${numero}`; //Mosta a mensagem!
    }
})