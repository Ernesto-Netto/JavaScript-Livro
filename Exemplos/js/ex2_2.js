//Cria referencia ao form e aos elementos h3 e h4
const frm = document.querySelector("form");
const resp1 = document.querySelector("h3");
const resp2 = document.querySelector("h4");

//Cria um "ouvinte" de evento, que é acionado somente quando o botão submit for clicado
frm.addEventListener("submit", (e)=> {
    //obtém o conteúdo dos campos
    const titulo = frm.inTitulo.value;
    const duracao= Number(frm.inDuracao.value);


    const hora = Math.floor(duracao / 60); //Arredonda o resultao para baixo
    const minuto = duracao % 60; //Obtém o resto da divisão

    //Exibe as respostas
    resp1.innerText = titulo;
    resp2.innerText = `${hora} hora(s) e ${minuto} minuto(s)`

    e.preventDefault() //Evita o envio do Formulário.

})