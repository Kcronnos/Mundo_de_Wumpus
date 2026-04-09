const BlocoMundo = require("./BlocoMundo");

const construirMundo = function (qLinhas, qColunas) {
    let n1, n2;
    const mundo = [];

    for (let i = 0; i < qLinhas; i++) {
        mundo[i] = [];
        for (let j = 0; j < qColunas; j++) {
            mundo[i][j] = new BlocoMundo(i, j);
        }
    }

    //------------ marcar vento/fedor ----------
    function marcarAdjacentes(n1, n2, prop) {
        if (n1 - 1 >= 0) mundo[n1 - 1][n2][prop] = true;
        if (n1 + 1 < qLinhas) mundo[n1 + 1][n2][prop] = true;
        if (n2 - 1 >= 0) mundo[n1][n2 - 1][prop] = true;
        if (n2 + 1 < qColunas) mundo[n1][n2 + 1][prop] = true;
    }

    //------------ posição valida para por buraco/wumpus -------
    function posicaoValida(restricoes) {
        do {
            n1 = Math.floor(Math.random() * qLinhas);
            n2 = Math.floor(Math.random() * qColunas);
        } while (restricoes(n1, n2));
    }

    // ---------------- WUMPUS ----------------
    posicaoValida((n1, n2) =>
        (n1 === 0 && n2 === 0) ||
        (n1 === 0 && n2 === 1) ||
        (n1 === 1 && n2 === 0)
    );

    mundo[n1][n2].wumpus = true;
    marcarAdjacentes(n1, n2, "fedor");

    // ---------------- BURACO 1 ----------------
    posicaoValida((n1, n2) =>
        (n1 === 0 && n2 === 0) ||
        (n1 === 0 && n2 === 1) ||
        (n1 === 1 && n2 === 0) ||
        mundo[n1][n2].wumpus === true
    );

    mundo[n1][n2].buraco = true;
    marcarAdjacentes(n1, n2, "vento");

    // ---------------- BURACO 2 ----------------
    posicaoValida((n1, n2) =>
        (n1 === 0 && n2 === 0) ||
        (n1 === 0 && n2 === 1) ||
        (n1 === 1 && n2 === 0) ||
        mundo[n1][n2].wumpus === true ||
        mundo[n1][n2].buraco === true
    );

    mundo[n1][n2].buraco = true;
    marcarAdjacentes(n1, n2, "vento");

    // ---------------- OURO ----------------
    posicaoValida((n1, n2) =>
        (n1 === 0 && n2 === 0) ||
        mundo[n1][n2].wumpus === true ||
        mundo[n1][n2].buraco === true
    );

    mundo[n1][n2].ouro = true;

    return mundo;
};

module.exports = construirMundo;