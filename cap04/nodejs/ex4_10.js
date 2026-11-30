const prompt = require("prompt-sync")();
const numero = Number(prompt("Informe o número: "));
const aux = numero % 2;
if (aux == 0){
    console.log(`O número ${numero} é PAR!`)
}else{
    console.log(`O número ${numero} é IMPAR!`)
}