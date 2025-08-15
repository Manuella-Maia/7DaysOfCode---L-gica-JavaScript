let doces = [];
let frutas = [];
let congelados = [];
let laticínios = [];
let comida = "";
let categoria = "";
let adcionar = "";

function adcionarcomida(){

let adcionaritem = prompt('Deseja adcionar uma comida na sua lista de compras ? Responda com sim ou não. Digite aqui : ');
do{
if(adcionaritem=="sim"){
    comida = prompt('Qual comida você deseja inserir ? Digite aqui : ')
    categoria = prompt('Qual categoria essa comida se encaixa ? Doces, Frutas, Congelados ou Laticínios. Digite aqui : ');

    if(categoria=="frutas"){
        frutas.push(comida);
    }else if(categoria=='doces'){
        doces.push(comida);
    }else if(categoria=="laticínios"){
        laticínios.push(comida);
    }else if(categoria=="congelados"){
        congelados.push(comida);
    }else{
        alert('Categoria invalida !')
        categoria = prompt('Qual categoria essa comida se encaixa ? Digite aqui : ');
    }
}else if(adcionaritem=="não"){
    menu();
    break;
}
adcionar = prompt('Quer adcionar mais itens a sua lista de compra ? Responda com sim - para adcionar ou não - para não adcionar. Digite aqui : ');
}while(adcionar==="sim")
alert(`Lista de Compra :\n Frutas : ${frutas}\n Laticínios : ${laticínios}\n Congelados : ${congelados}\n Doces : ${doces}`);
}

function removeritem(){
    do{
    alert(`Lista de Compra :\n Frutas : ${frutas}\n Laticínios : ${laticínios}\n Congelados : ${congelados}\n Doces : ${doces}`);
    let removercomida = prompt('Qual item da sua lista deseja remover ? Digite aqui : ');
    let removercategoria = prompt('Qual categoria o item pertence ? Digite aqui : ');
    
    let categoriaremovida;
    switch(removercategoria.toLowerCase()){
    case 'frutas' :
            categoriaremovida = frutas;
            break;
    case 'doces' :
        categoriaremovida = doces;
        break;
    case 'congelados' : 
        categoriaremovida = congelados;
        break;
    case 'laticínios' : 
        categoriaremovida = laticínios;
        break;
    default :
       alert('Categoria Invalida !')
        continue;
}
        let indice = categoriaremovida.indexOf(removercomida);
        if(indice != -1){
            categoriaremovida.splice(indice, 1);
            alert('Item removido com sucesso !\n');
            alert(`\nLista de Compra :\n Frutas : ${frutas}\n Laticínios : ${laticínios}\n Congelados : ${congelados}\n Doces : ${doces}`);
        }else{
            alert(`Item ${removercomida} não encontrado na lista.`);
        }
       let removermais = prompt('Deseja remover mais algum item da sua lista ? Responda com sim ou não :\n '); 
    }while(removermais=="sim")
    }


function menu(){
let opção = prompt('Menu Lista de Compras\n 1 - Adcionar comida a lista de compras\n 2 - Remover item da lista de compras\n 3 - Sair\n\n');
do{
switch(opção){
    case "1" :
        adcionarcomida();
        break;
    case "2" : 
        removeritem();
        break;
    case "3" :
        Sair();
        break;
    default : 
       alert('Opção Invalida !')
}
}while(opção!="4")
}

menu();