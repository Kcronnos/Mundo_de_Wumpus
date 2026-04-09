const printMundo = (mundo, arqueiro, qLinhas, qColunas) => {

    let arqueiroLinha = 0;
    let arqueiroColuna = 0;

    if(!arqueiro.memoria.estaVazia()){
        arqueiroLinha = arqueiro.memoria.topo().linha;
        arqueiroColuna = arqueiro.memoria.topo().coluna;
    }

    console.log("\n_______________________\n");

    for(let i = 0; i < qLinhas; i++){
        let linhaStr = "";

        for(let j = 0; j < qColunas; j++){

            if(i === arqueiroLinha && j === arqueiroColuna){
                linhaStr += " A ";
            }
            else if(mundo[i][j].wumpus){
                linhaStr += " W ";
            }
            else if(mundo[i][j].buraco){
                linhaStr += " B ";
            }
            else if(mundo[i][j].ouro){
                linhaStr += " O ";
            }
            else if(mundo[i][j].fedor && mundo[i][j].vento){
                linhaStr += "FV ";
            }
            else if(mundo[i][j].fedor){
                linhaStr += " F ";
            }
            else if(mundo[i][j].vento){
                linhaStr += " V ";
            }
            else{
                linhaStr += " . ";
            }
        }

        console.log(linhaStr);
    }

    console.log("\n_______________________\n");
};

module.exports = printMundo;