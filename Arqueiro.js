const Memoria = require("./Memoria");

const Arqueiro = class{
    constructor(){
        this.flecha = true;
        this.mochila = false;// para verificar se pegou o ouro
        this.vida = true;// para ver se ele ta vivo
        this.memoria = new Memoria();//memoria do arqueiro
    }

    achouOuro(){
        return this.mochila === true;
    }

    estaVivo(){
        return this.vida === true;
    }
}

module.exports = Arqueiro;