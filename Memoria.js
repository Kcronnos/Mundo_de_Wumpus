const Memoria = class{
    constructor(){
        this.caminho = [];
        this.prox = [];
        this.visitados = [];
        this.perigo = [];
        this.caminhoPlanejado = [];
    }

    push(valor) {
        this.caminho.push(valor);
    }

    pop() {
        return this.caminho.pop();
    }

    topo() {
        return this.caminho[this.caminho.length - 1];
    }

    estaVazia() {
        return this.caminho.length === 0;
    }

    pushCaminhoPlanejado(valor) {
        this.caminhoPlanejado.push(valor);
    }

    popCaminhoPlanejado() {
        return this.caminhoPlanejado.pop();
    }

    topoCaminhoPlanejado() {
        return this.caminhoPlanejado[this.caminhoPlanejado.length - 1];
    }

    estaVaziaCaminhoPlanejado() {
        return this.caminhoPlanejado.length === 0;
    }

    pushProx(valor) {
        this.prox.push(valor);
    }

    pushVisitados(valor) {
        this.visitados.push(valor);
    }

    pushPerigo(valor) {
        this.perigo.push(valor);
    }

    popProx() {
        return this.prox.pop();
    }

    popVisitados() {
        return this.visitados.pop();
    }

    popPerigo() {
        return this.perigo.pop();
    }

    topoProx() {
        return this.prox[this.prox.length - 1];
    }

    topoVisitados() {
        return this.visitados[this.visitados.length - 1];
    }

    topoPerigo() {
        return this.perigo[this.perigo.length - 1];
    }

    estaVaziaProx() {
        return this.prox.length === 0;
    }

    estaVaziaVisitados() {
        return this.visitados.length === 0;
    }

    estaVaziaPerigo() {
        return this.perigo.length === 0;
    }
}

module.exports = Memoria;