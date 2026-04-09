const readline = require("readline");
const Arqueiro = require("./Arqueiro");
const construirMundo = require("./construirMundo");
const decisao = require("./decisao");
const printMundo = require("./printMundo");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function pergunta(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

//função para fazer a pergunta
async function perguntarNumero(query) {
    let num;
    do {
        const resposta = await pergunta(query);
        num = parseInt(resposta);
        if (isNaN(num) || num < 0) {
            console.log("Por favor, digite um número válido (0 ou positivo).");
            num = undefined;
        }
    } while (num === undefined);
    return num;
}

//função para configurar e rodar o jogo
async function iniciarJogo() {
    const qLinhas = await perguntarNumero("Quantas linhas no mundo? ");
    const qColunas = await perguntarNumero("Quantas colunas no mundo? ");
    const repeticoes = await perguntarNumero("Quantas vezes deseja jogar? ");

    let vitorias = 0;
    let derrotas = 0;

    for (let i = 1; i <= repeticoes; i++) {
        console.log(`\n=== Jogo ${i} ===`);

        // cria mundo
        const mundo = construirMundo(qLinhas, qColunas);

        // cria arqueiro
        const arqueiro = new Arqueiro();

        // posição inicial
        arqueiro.memoria.push(mundo[0][0]);
        arqueiro.memoria.pushVisitados(mundo[0][0]);
        printMundo(mundo, arqueiro, qLinhas, qColunas);

        //chama a função decisão para tomar a decisão dos passos
        while(arqueiro.estaVivo()) {
            decisao(mundo, arqueiro, qLinhas, qColunas);
            await new Promise(r => setTimeout(r, 50));
        }

        console.log("Fim do jogo");

        if (arqueiro.mochila) {
            vitorias++;
        } else {
            derrotas++;
        }
    }

    console.log(`\nResumo: ${vitorias} vitórias, ${derrotas} derrotas em ${repeticoes} jogos.`);
    rl.close();
}

iniciarJogo();