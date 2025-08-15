function menu(){
    alert('\n### Bem Vindo a Calculadora ! ###\n');
    let opção = prompt('\n1 - Soma\n 2 - Subtração\n 3 - Multiplicação\n 4 - Divisão\n 5 - Sair\n Escolha uma opção : ');
    
    do{
        switch(opção){
                 case '1' : 
                     soma();
                    break;
                 case '2' :
                    subtração();
                     break;
                case '3' : 
                    multiplicação();
                    break;
                case '4' :
                    divisão();
                    break;
                case '5' :
                    alert('Até logo !\n')
                    break;
                default :
                    alert('Opção invalida ! Tente novamente');
                    opção = prompt('\n1 - Soma\n 2 - Subtração\n 3 - Multiplicação\n 4 - Divisão\n 5 - Sair\n Escolha uma opção : ');
                    }
    }while(opção!=5)
}

function soma(){
    let valor1 = Number(prompt('\nDigite o primeiro valor : '));
    let valor2 = Number(prompt('Digite o segundo valor : '));

    let calculo = (valor1 + valor2);

    alert(`\nA soma de ${valor1} + ${valor2} = ${calculo}\n`);
    voltar = prompt('\nDigite ok para voltar : ');

    menu();
}

function subtração(){
    let valor1 = Number(prompt('\nDigite o primeiro valor : '));
    let valor2 = Number(prompt('Digite o segundo valor : '));

    let calculo = (valor1 - valor2);

    alert(`\nA subtração de ${valor1} - ${valor2} = ${calculo}\n`);
    voltar = prompt('\nDigite ok para voltar : ');

    menu();
}

function multiplicação(){
    let valor1 = Number(prompt('Digite o primeiro valor : '));
    let valor2 = Number(prompt('Digite o segundo valor : \n'));

    let calculo = (valor1 * valor2);

    alert(`A multiplicação de ${valor1} x ${valor2} = ${calculo}\n`);
    voltar = prompt('Digite ok para voltar : \n');

    menu();
}

function divisão(){
    let valor1 = Number(prompt('\nDigite o primeiro valor : '));
    let valor2 = Number(prompt('Digite o segundo valor : '));

    if(valor2===0){
        alert('\nValor invalido para o denominador !\n')
        valor2 = Number(prompt('\nDigite o segundo valor ( diferente de 0 ): '));
    }

    let calculo = (valor1 / valor2);

    alert(`\nA divisão de ${valor1} ÷ ${valor2} = ${calculo}\n`);
    voltar = prompt('\nDigite ok para voltar : ');

    menu();
}

let voltar = "";
menu();