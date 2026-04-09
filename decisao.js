const printMundo = require("./printMundo");

const decisao = function(mundo, arqueiro, qLinhas, qColunas){

    let blocoAtual = arqueiro.memoria.topo();
    if (!blocoAtual) return; 

    if(blocoAtual.ouro){
        arqueiro.mochila = true;
        console.log("Pegou o ouro ✨");
    }

    if(blocoAtual.fedor){
        registrarPerigoWumpus(mundo, arqueiro, blocoAtual);
    }

    if(blocoAtual.vento){
        registrarPerigoBuraco(mundo, arqueiro, blocoAtual);
    }

    passo(arqueiro, mundo, qLinhas, qColunas);

    if(blocoAtual.wumpus || blocoAtual.buraco){
        arqueiro.vida = false;
        console.log("Morreu 💀");
        return;
    }

    if(arqueiro.achouOuro()){
        console.log("Pegou o ouro! Voltando...");
        voltarInicio(arqueiro, mundo, qLinhas, qColunas);
        return;
    }

};

//  VOLTAR PARA O INICIO
function voltarInicio(arqueiro, mundo, qLinhas, qColunas){
    while(arqueiro.memoria.caminho.length > 1){
        let saiu = arqueiro.memoria.pop();

        console.log(`Voltando de: (${saiu.linha}, ${saiu.coluna})`);
        printMundo(mundo, arqueiro, qLinhas, qColunas);
    }

    console.log("Chegou no início 🏠");
    arqueiro.vida = false;
}

// ===============================

function passo(arqueiro, mundo, qLinhas, qColunas) {
    let atual = arqueiro.memoria.topo();
    if (!atual) return;

    // adiciona vizinhos à fila, se ainda não estiverem na fila nem visitados
    let vizinhos = getVizinhos(atual, mundo);
    for (let v of vizinhos) {
        if (!arqueiro.memoria.prox.includes(v) && !jaVisitado(arqueiro.memoria, v)) {
            arqueiro.memoria.pushProx(v);
            if (v.perigoW + v.perigoB >= 5 && !arqueiro.memoria.perigo.includes(v)) arqueiro.memoria.pushPerigo(v);
        }
    }

    // olha o próximo destino na fila, sem remover ainda
    let prox = arqueiro.memoria.prox[0];
    if (!prox) return;

    // caso 1: destino é vizinho → anda
    if (eVizinho(vizinhos, prox)) {
        arqueiro.memoria.prox.shift(); // agora sim remove da fila
        arqueiro.memoria.push(prox);       // adiciona ao caminho real
        arqueiro.memoria.pushVisitados(prox); // marca como visitado

        console.log(`Indo para: (${prox.linha}, ${prox.coluna})`);
        printMundo(mundo, arqueiro, qLinhas, qColunas);
        return;
    }

    // caso 2: destino não é vizinho → volta 1 passo
    if (arqueiro.memoria.caminho.length > 1) {
        let voltou = arqueiro.memoria.pop();
        atual = arqueiro.memoria.topo();

        console.log(`Voltando de: (${voltou.linha}, ${voltou.coluna})`);
        printMundo(mundo, arqueiro, qLinhas, qColunas);
        return;
    }

    // caso 3: chegou no início e ainda não é vizinho
    if(atual.linha === 0 && atual.coluna === 0){
        while(!eVizinho(getVizinhos(atual, mundo), prox)){
            if(atual.coluna === prox.coluna){
                arqueiro.memoria.push(mundo[atual.linha + 1][atual.coluna]);
                atual = arqueiro.memoria.topo();
                console.log(`Indo para: (${prox.linha}, ${prox.coluna})`);
                printMundo(mundo, arqueiro, qLinhas, qColunas);
            }else{
                arqueiro.memoria.push(mundo[atual.linha][atual.coluna + 1]);
                atual = arqueiro.memoria.topo();
                console.log(`Indo para: (${prox.linha}, ${prox.coluna})`);
                printMundo(mundo, arqueiro, qLinhas, qColunas);
            }
        }
    }
}

// ===============================

function jaVisitado(memoria, bloco) {
    return memoria.visitados.some(
        v => v.linha === bloco.linha && v.coluna === bloco.coluna
    );
}

function naoEstaSeguro(memoria, bloco) {
    return memoria.perigo.some(
        v => v.linha === bloco.linha && v.coluna === bloco.coluna
    );
}

function eVizinho(vizinho, bloco) {
    return vizinho.some(
        v => v.linha === bloco.linha && v.coluna === bloco.coluna
    );
}

// ===============================

function getVizinhos(pos, mundo) {

	if (!pos) return [];

    let dirs = [
        [0, 1],
        [1, 0],
        [0, -1],
        [-1, 0]
    ];

    let vizinhos = [];

    for (let [dx, dy] of dirs) {
        let x = pos.linha + dx;
        let y = pos.coluna + dy;

        if (x >= 0 && x < 4 && y >= 0 && y < 4) {
            vizinhos.push(mundo[x][y]);
        }
    }

    return vizinhos;
}

// ===============================

function registrarPerigoWumpus(mundo, arqueiro, blocoAtual){
    let vizinhos = getVizinhos(blocoAtual, mundo);

    for (let v of vizinhos){
        if(!jaVisitado(arqueiro.memoria, v)){
            v.perigoW += 5;
            if(v.perigoW >= 10 && arqueiro.flecha === true){
                arqueiro.flecha = false;
                if(v.wumpus === true){
                    v.wumpus = false;
                    console.log("AAAAAAAAAW");
                    console.log("Wumpus Morreu 💀😃");
                    v.perigoW = 0;
                    let vizinhosW = getVizinhos(v, mundo);
                    for(let vW of vizinhosW){
                        vW.fedor = false;
                        let vizinhosFedor = getVizinhos(vW, mundo);
                        for(let vFedor of vizinhosFedor){
                            vFedor.perigoW = 0;
                        }
                    }
                }
            }
        }
    }
}

function registrarPerigoBuraco(mundo, arqueiro, blocoAtual){
    let vizinhos = getVizinhos(blocoAtual, mundo);

    for (let v of vizinhos){
        if(!jaVisitado(arqueiro.memoria, v)){
            v.perigoB += 5;
        }
    }
}

module.exports = decisao;