let doces = [];
let frutas = [];
let congelados = [];
let laticínios = [];
let comida = "";
let categoria = "";
let adcionar = "";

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
    break;
}
adcionar = prompt('Quer adcionar mais itens a sua lista de compra ? Responda com sim - para adcionar ou não - para não adcionar. Digite aqui : ');
}while(adcionar==="sim")
alert(`Lista de Compra :\n Frutas : ${frutas}\n Laticínios : ${laticínios}\n Congelados : ${congelados}\n Doces : ${doces}`);