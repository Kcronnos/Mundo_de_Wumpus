const Arqueiro = require("./Arqueiro");
const construirMundo = require("./construirMundo");
const decisao = require("./decisao");

const qLinhas = 4;
const qColunas = 4;

// cria mundo
const mundo = construirMundo(qLinhas, qColunas);

// cria arqueiro
const arqueiro = new Arqueiro();

// posição inicial
arqueiro.memoria.push(mundo[0][0]);
arqueiro.memoria.pushVisitados(mundo[0][0]);

async function executar() {

    while(arqueiro.estaVivo()){
        decisao(mundo, arqueiro, qLinhas, qColunas);
        await new Promise(r => setTimeout(r, 500));
    }

    console.log("Fim do jogo");
}

executar();