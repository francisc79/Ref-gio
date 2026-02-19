// Criamos a variável vazia que vai receber os dados do JSON
let bancoDeVersiculos = {};

// Nova Paleta de Cores (Tons suaves)
const paletaDeCores = [
    '#ffabab', /* Vermelho/Rosa */
    '#ffdaab', /* Bege/Laranja */
    '#ddffab', /* Verde Limão */
    '#abe4ff', /* Azul Sky */
    '#d9abff', /* Roxo */
    '#ffc8dd', /* Rosa Chiclete */
    '#ffafcc', /* Rosa Pastel */
    '#bde0fe', /* Azul Água */
    '#a2d2ff', /* Azul Celeste */
    '#cdb4db', /* Lilás Lavanda */
    '#e2f0cb', /* Chá Verde */
    '#fce1e4', /* Pêssego Suave */
    '#fff5ba', /* Amarelo Canário */
    '#f1cbff', /* Malva */
    '#c1ffc1', /* Menta */
    '#afeeee', /* Turquesa Pálido */
    '#ffd1dc', /* Rosa Bebê */
    '#e6e6fa', /* Lavanda Brilhante */
    '#fff0f5', /* Lavanda Avermelhada */
    '#f0fff0'  /* Melão */
];
let emocaoAtual = '';

// Pegando os elementos do HTML
const gridEmocoes = document.getElementById('gridEmocoes');
const areaVersiculo = document.getElementById('areaVersiculo');
const cartao = document.getElementById('cartao');
const textoBiblico = document.getElementById('texto-biblico');
const referenciaBiblica = document.getElementById('referencia-biblica');
const btnVoltar = document.getElementById('btnVoltar');
const tituloPrincipal = document.getElementById('tituloPrincipal');
const blocos = document.querySelectorAll('.bloco');

// --- A MÁGICA DE LER O JSON ---
// Isso diz ao navegador: "Vá buscar o arquivo versiculos.json e guarde na variável"
fetch('versiculos.json')
    .then(resposta => resposta.json())
    .then(dados => {
        bancoDeVersiculos = dados;
        console.log("Versículos carregados com sucesso!");
    })
    .catch(erro => {
        console.error("Erro ao carregar os versículos:", erro);
        alert("Não foi possível carregar os versículos. Verifique o arquivo JSON.");
    });

// Função principal: Sorteia versículo E sorteia cor
// Função principal: Sorteia versículo E sorteia cor
function mostrarNovoVersiculo() {
    // Verifica se a emoção existe no JSON
    if (!bancoDeVersiculos[emocaoAtual] || bancoDeVersiculos[emocaoAtual].length === 0) {
        textoBiblico.innerText = "Nenhum versículo encontrado.";
        referenciaBiblica.innerText = "";
        return;
    }

    const listaDeVersiculos = bancoDeVersiculos[emocaoAtual];
    
    // Sorteia o versículo da lista
    const indiceVersiculo = Math.floor(Math.random() * listaDeVersiculos.length);
    const versiculoSorteado = listaDeVersiculos[indiceVersiculo]; // Ex: "Salmos 12:1 - Texto..."
    
    // Divide a string onde tem o " - "
    const partes = versiculoSorteado.split(" - ");
    
    // A primeira parte (índice 0) é a referência. A segunda (índice 1) é o texto.
    referenciaBiblica.innerText = partes[0]; 
    textoBiblico.innerText = `"${partes[1]}"`; 

    // Sorteia cor e aplica ao cartão
    const indiceCor = Math.floor(Math.random() * paletaDeCores.length);
    cartao.style.backgroundColor = paletaDeCores[indiceCor];
}
// Clique na emoção
blocos.forEach(bloco => {
    bloco.addEventListener('click', function() {
        emocaoAtual = this.innerText.trim();
        
        gridEmocoes.classList.add('escondido');
        tituloPrincipal.innerText = `Para quando você está ${emocaoAtual.toLowerCase()}`;
        areaVersiculo.classList.remove('escondido');
        
        mostrarNovoVersiculo();
    });
});

// Clique no cartão
cartao.addEventListener('click', function() {
    mostrarNovoVersiculo();
});

// Clique em Voltar
btnVoltar.addEventListener('click', function() {
    areaVersiculo.classList.add('escondido');
    gridEmocoes.classList.remove('escondido');
    tituloPrincipal.innerText = 'Como você está se sentindo hoje?';
    emocaoAtual = '';
});