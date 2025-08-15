let frutas = [];
let laticínios = [];
let congelados = [];
let doces = [];
let comida = "";
let categoria = "";
let remover = "";

let resposta = prompt('Voce deseja adicionar uma comida na sua lista de compras ? Responda com sim ou nao : ');

while(resposta=="Sim" || resposta=="sim"){
    
    if(resposta=="sim"  || resposta=="Sim"){
    comida = prompt('Qual comida voce deseja inserir : ');
    categoria = prompt('Em qual categoria essa comida se encaixa (frutas, laticinios, congelados, doces). Digite aqui : ' );

    if(categoria=="frutas" || categoria=="Frutas"){
        frutas.push(comida);
    }
    else if(categoria=="laticinios" || categoria=="Laticinios"){
        laticínios.push(comida);
    }
    else if(categoria=="congelados" || categoria=="Congelados"){
        congelados.push(comida);
    }
    else if(categoria=="Doces" || categoria=="doces"){
        doces.push(comida);
    } 
    else{
        console.log('Categoria invalida !');
    }
}
resposta = prompt('Quer adcionar mais algum item a sua lista de compras ? Responda com sim , nao ou remover : ');

}

if(resposta=='remover'){
    console.log("\n### LISTA DE COMPRAS ###");
    console.log(`\n Frutas : ${frutas}\n Laticinios : ${laticínios}\n Congelados : ${congelados}\n Doces : ${doces}`);

    remover = prompt("\nQual item deseja remover ? Digite aqui : ")
    if(frutas.indexOf(remover) != -1 ){// metodo splice remove um item espesifico do array de acordo com a sua posição/index
        frutas.splice(frutas.indexOf(remover), 1);//indexOf achar a posição do item a ser removido. O 1 para remover somente ele de acordo com a sua posição

        console.log(`Item : ${remover} removido `);

    } else if(laticínios.indexOf(remover) != -1 ){ // Procura no array o item espesifico, se achar ele é diferente de -1 se nao achar é igual a -1
        laticínios.splice(laticínios.indexOf(remover), 1);

        console.log(`Item : ${remover} removido `);

    }else if(congelados.indexOf(remover) != -1 ){
    congelados.splice(congelados.indexOf(remover), 1);

    console.log(`Item : ${remover} removido `);

    }else if(doces.indexOf(remover) != -1 ){
        doces.splice(doces.indexOf(remover), 1);

        console.log(`Item : ${remover} removido `)

    }else{
        console.log('Item nao encontrado ');
    }
}
console.log("\n### LISTA DE COMPRAS ###");
console.log(`\n Frutas : ${frutas}\n Laticinios : ${laticínios}\n Congelados : ${congelados}\n Doces : ${doces}`);