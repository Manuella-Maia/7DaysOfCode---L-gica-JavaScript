const valor = Math.floor(Math.random() * (10 - 0 + 1) + 0); 
let i;
for(let i = 1 ; i <= 3; i++ ){
   const chute = Number(prompt('Qual número você deseja chutar entre 0 a 10 ? Digite aqui :'))// Number para o tipo da variavel ser em numero tambem
    if(chute===valor){
       alert('Você acertou o número ! Era '+valor+ ' Parabens !')
        break;// encerra o programa
    }else{
       alert('Você errou ! Tente novamente')
   }
   if(i===3){
       alert('O número de tentativas acabou ! o número era '+valor+'. Tente da proxima vez.')
    }
}