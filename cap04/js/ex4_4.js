//Cria referencia ao form e elemento onde será exibida a resposta
const frm = document.querySelector("form");
const resp = document.querySelector("h3");

//Cria o ouvinte de evento, acionado quanto o botão submit for clicado
frm.addEventListener("submit", (e) => {
    e.preventDefault(); //Evita enviar o Formulário

    //Obtem e converte o conteudo do campo inHoraBrasil
    const horaBrasil = Number(frm.inHoraBrasil.value);
    let horaFranca = horaBrasil + 5;   //Calcula o Horário na França
    if (horaFranca > 24) {             //Se passar das 24 horas na França
        horaFranca = horaFranca - 24;  //subtrai 24
    }

    //Exibe a resposta (Altera o conteúdo da elemento h3 da página)
    resp.innerText = `Hora na França ${horaFranca.toFixed(2)}`;
})