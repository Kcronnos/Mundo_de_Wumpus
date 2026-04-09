const Memoria = require("./Memoria");

const Arqueiro = class{
    constructor(){
        this.flecha = true;
        this.mochila = false;
        this.vida = true;
        this.memoria = new Memoria();
    }

    achouOuro(){
        return this.mochila === true;
    }

    estaVivo(){
        return this.vida === true;
    }
}

module.exports = Arqueiro;