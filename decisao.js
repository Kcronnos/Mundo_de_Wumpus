const printMundo = require("./printMundo");

const decisao = function(mundo, arqueiro, qLinhas, qColunas){

    //pega o blocoAtual que o arqueiro está
    let blocoAtual = arqueiro.memoria.topo();
    if (!blocoAtual) return; 

    //verifica se achou o ouro e coloca na mochila
    if(blocoAtual.ouro){
        arqueiro.mochila = true;
        blocoAtual.ouro = false;
        console.log("Pegou o ouro ✨");
    }

    //se achou o ouro volta para o inicio
    if(arqueiro.achouOuro()){
        console.log("Pegou o ouro! Voltando...");
        voltarInicio(arqueiro, mundo, qLinhas, qColunas);
        return;
    }

    //verifica se tem fedor e registra o perigo
    if(blocoAtual.fedor){
        registrarPerigoWumpus(mundo, arqueiro, blocoAtual, qLinhas, qColunas);
    }

    //verifica se tem vento e registra o perigo
    if(blocoAtual.vento){
        registrarPerigoBuraco(mundo, arqueiro, blocoAtual, qLinhas, qColunas);
    }

    passo(arqueiro, mundo, qLinhas, qColunas);

    //se tem wumpus ou buraco morre
    if(blocoAtual.wumpus || blocoAtual.buraco){
        arqueiro.vida = false;
        console.log("Morreu 💀");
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
    let vizinhos = getVizinhos(atual, mundo, qLinhas, qColunas);
    for (let v of vizinhos) {
        if (!arqueiro.memoria.prox.includes(v) && !jaVisitado(arqueiro.memoria, v)) {
            arqueiro.memoria.pushProx(v);
            //adiciona a lista de perigo se for perigoso
            if (v.perigoW + v.perigoB >= 5 && !arqueiro.memoria.perigo.includes(v)) arqueiro.memoria.pushPerigo(v);
        }
    }

    // verifica se o proximo é perigoso e da preferencia aos seguros
    let auxPerigo = [];
    while(!arqueiro.memoria.estaVaziaProx() && naoEstaSeguro(arqueiro.memoria, arqueiro.memoria.prox[0])){
        auxPerigo.push(arqueiro.memoria.prox.shift());
    }

    //ordena os perigosos em ordem crescente
    if(auxPerigo.length > 1){
        auxPerigo.sort((a, b) => {
            return (a.perigoW + a.perigoB) - (b.perigoW + b.perigoB);
        });
    }

    //devolve os perigosos a lista de proximo
    while(auxPerigo.length > 0){
        arqueiro.memoria.pushProx(auxPerigo.shift());
    }

    let prox = arqueiro.memoria.prox[0];
    if (!prox) return;

    // caso 1: destino é vizinho: anda
    if (eVizinho(vizinhos, prox)) {
        arqueiro.memoria.prox.shift(); //  remove da fila
        arqueiro.memoria.push(prox);       // adiciona ao caminho real
        arqueiro.memoria.pushVisitados(prox); // marca como visitado

        console.log(`Indo para: (${prox.linha}, ${prox.coluna})`);
        printMundo(mundo, arqueiro, qLinhas, qColunas);
        return;
    }

    // caso 2: destino não é vizinho: volta 1 passo
    if (arqueiro.memoria.caminho.length > 1) {
        let voltou = arqueiro.memoria.pop();
        atual = arqueiro.memoria.topo();

        console.log(`Voltando de: (${voltou.linha}, ${voltou.coluna})`);
        printMundo(mundo, arqueiro, qLinhas, qColunas);
        return;
    }

    // caso 3: chegou no início e ainda não é vizinho
    if(atual.linha === 0 && atual.coluna === 0){
        //tenta achar a linha e coluna correspondente para ir até o prox
        while(!eVizinho(getVizinhos(atual, mundo, qLinhas, qColunas), prox)){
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
//ve se o arqueiro já visitou
function jaVisitado(memoria, bloco) {
    return memoria.visitados.some(
        v => v.linha === bloco.linha && v.coluna === bloco.coluna
    );
}

// ===============================
//ve se tem perigo no bloco
function naoEstaSeguro(memoria, bloco) {
    return memoria.perigo.some(
        v => v.linha === bloco.linha && v.coluna === bloco.coluna
    );
}

// ===============================
//ve se o bloco é vizinho
function eVizinho(vizinho, bloco) {
    return vizinho.some(
        v => v.linha === bloco.linha && v.coluna === bloco.coluna
    );
}

// ===============================
//pega os vizinhos
function getVizinhos(pos, mundo, qLinhas, qColunas) {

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

        if (x >= 0 && x < qLinhas && y >= 0 && y < qColunas) {
            vizinhos.push(mundo[x][y]);
        }
    }

    return vizinhos;
}

// ===============================
//registra o perigo do wumpus e arriscar atirar
function registrarPerigoWumpus(mundo, arqueiro, blocoAtual, qLinhas, qColunas){
    let vizinhos = getVizinhos(blocoAtual, mundo, qLinhas, qColunas);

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
                    let vizinhosW = getVizinhos(v, mundo, qLinhas, qColunas);
                    for(let vW of vizinhosW){
                        vW.fedor = false; //tira o fedor ao redor se matou o wumpus
                        let vizinhosFedor = getVizinhos(vW, mundo, qLinhas, qColunas);
                        for(let vFedor of vizinhosFedor){
                            vFedor.perigoW = 0; // tira o perigo colocada ao redor dos blocos de fedor
                        }
                    }
                }
            }
        }
    }
}

//registra o perigo de buracos
function registrarPerigoBuraco(mundo, arqueiro, blocoAtual, qLinhas, qColunas){
    let vizinhos = getVizinhos(blocoAtual, mundo, qLinhas, qColunas);

    for (let v of vizinhos){
        if(!jaVisitado(arqueiro.memoria, v)){
            v.perigoB += 5;
        }
    }
}

module.exports = decisao;