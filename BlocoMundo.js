const BlocoMundo = class{
    constructor(linha, coluna){
        this.wumpus = false;
        this.buraco = false;
        this.vento = false;
        this.fedor = false;
        this.ouro = false;
        this.linha = linha;
        this.coluna = coluna;
        this.perigoW = 0;
        this.perigoB = 0;
    }
}

module.exports = BlocoMundo;