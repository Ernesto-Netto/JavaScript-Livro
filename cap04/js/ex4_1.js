//Cria referencia ao Formulário da página e os elementos das respostas do programa
const frm = document.querySelector("form");
const resp1 = document.querySelector("h3");
const resp2 = document.querySelector("h4");

//Cria um ouvinte de evento, que é acionado quando o botão submit for clicado!
frm.addEventListener("submit", (e) => {
    e.preventDefault() //evita o envio do formulário
    const nome = frm.inNome.value; //Obtém o valor do formulário digitado no campo Nome
    const nota1 = Number(frm.inNota1.value); //Obtém o valor do formulário digitado na 1ª Nota
    const nota2 = Number(frm.inNota2.value); //Obtém o valor do formulário digitado na 2ª Nota
    const media = (nota1 + nota2) / 2; //Calcula a média das notas.
    resp1.innerText = `Média das Notas ${media.toFixed(2)}`;

    //Cria as condições e verifica se tá aprovado ou reporvado.
    if (media >= 7) {
        //Altera o texto e estilo da cor do elemento resp2
        resp2.innerText = `Parabéns ${nome}! Você foi Aprovado(a)!`;
        resp2.style.color = "blue";
    } else if (media >= 4){
        resp2.innerText = `Atenção ${nome}. Você está em Exame!`;
        resp2.style.color = "green";    
    } else {
        resp2.innerText = `Ops ${nome}! Você foi Reprovado(a)!`;
        resp2.style.color = "red";
    }
})