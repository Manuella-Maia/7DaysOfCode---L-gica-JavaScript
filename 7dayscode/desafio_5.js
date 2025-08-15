let frutas = [];
let laticínios = [];
let congelados = [];
let doces = [];

let comida = "";
let categoria = "";
let continuar = "sim";


let resposta = prompt('Voce deseja adicionar uma comida na sua lista de compras ? Responda com sim ou nao : ');

while(resposta=="Sim" || resposta=="sim"){
if(resposta=="sim"  || resposta=="Sim"){
    comida = prompt('Qual comida voce deseja inserir : ');
    categoria = prompt('Em qual categoria essa comida se encaixa (frutas, laticinios, congelados, doces). Digite aqui : ' );

    if(categoria=="frutas" || categoria=="Frutas"){
        frutas.push(comida);
    }
    if(categoria=="laticinios" || categoria=="Laticinios"){
        laticínios.push(comida);
    }
    if(categoria=="congelados" || categoria=="Congelados"){
        congelados.push(comida);
    }
    if(categoria=="Doces" || categoria=="doces"){
        doces.push(comida);
    }
}
resposta = prompt('Quer adcionar mais algum item a sua lista de compras ? Responda com sim ou nao : ');

}

console.log("\n### LISTA DE COMPRAS ###");
console.log(`\n Frutas : ${frutas}\n Laticinios : ${laticínios}\n Congelados : ${congelados}\n Doces : ${doces}`);