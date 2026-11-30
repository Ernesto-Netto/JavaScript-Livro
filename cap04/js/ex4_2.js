//Cria referencia ao Formulário e aos elementos onde as respostas serão exibidas.
const frm = document.querySelector("form")
const resp = document.querySelector("h3")

//Cria um "ouvinte" de evento, que será acionado somente quando o botão submit for clicado
frm.addEventListener("submit", (e) => {
    e.preventDefault() //evita o envio do formulário

    
    //Obtem os valores do Formulário!
    const nome = frm.inNome.value
    const masculino = frm.inMasculino.chacked
    const altura = Number(frm.inAltura.value)

    //const peso = masculino ? 22 * Math.pow(altura, 2) : 21 * Math.pow(altura, 2)

    let peso //Declara a variavel peso
    if(masculino){ //se masculino (ou, if masculino == verdadeiro)
        peso = 22 * Math.pow(altura, 2) //Math.pow eleva ao quadrado
    }   else {
        peso = 21 * Math.pow(altura, 2)
    }

    //Aprsenta a resposta (Altera o conteúdo do elemento h3 da página)
    resp.innerText = `${nome}: Seu peso ideal é ${peso.toFixed(3)} kg`

    frm.addEventListener("reset", (e)=>{
        resp.innerText = ""
    })
})