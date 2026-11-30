//Cria referencia ao Formulário da página e os elementos das respostas do programa

const prompt = require("prompt-sync")();
const nome = prompt("Nome:");
const nota1 = prompt("Nota1: "); //Obtém o valor do formulário digitado na 1ª Nota
const nota2 = prompt("Nota2: "); //Obtém o valor do formulário digitado na 2ª Nota
const media = (nota1 + nota2) / 2 //Calcula a média das notas.
console.log(`Média das Notas ${media}`);

//Cria as condições e verifica se tá aprovado ou reporvado.
if (media > 7) {
    //Altera o texto e estilo da cor do elemento resp2
    console.log(`Parabéns ${nome}! Você foi Aprovado(a)!`);
} else {
    console.log(`Ops  ${nome}! Você foi Reprovado(a)!`);
    }