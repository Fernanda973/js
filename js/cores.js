//Função 'mudarCor' que é chamada e recebe um parâmetro chamado 'cor'
function mudarCor(cor){
    //Variáveis utilizadas no código
    let quadrado = document.getElementById('quadrado');
    let titulo = document.getElementById('titulo');

    //Um condicional onde se a 'cor'(parâmetro passado) for absolutamente azul será executado
    if (cor === "azul") {
        quadrado.style.backgroundColor = "blue"; //A variável chamada quadrado mudará a cor de fundo para azul
        titulo.textContent = "Azul"; //O texto mudará para 'Azul'

    //Outra opção do condicional onde se a 'cor'(parâmetro passado) for absolutamente vermelha será executado
    }else if(cor === "vermelho"){
        quadrado.style.backgroundColor = "red"; //A variável chamada quadrado mudará a cor de fundo para vermelho
        titulo.textContent = "Vermelho"; //O texto mudará para 'Vermelho'
    }
}