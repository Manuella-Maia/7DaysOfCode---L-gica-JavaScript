let nome = prompt("Qual o seu nome ?");
let idade = prompt("Quantos anos você tem ?");
let linguagem = prompt("Qual linguagem de programação você está estudando ?");

console.log('Olá'+nome+ ', você tem '+idade+' anos e já está aprendendo '+linguagem+'!')

// Diferença entre console.log e prompt
// console.log mostra a informação que vc quer passar, como se fosse o cout em c++ ou escreva em portugol. Não recebe entrada do usuário
//prompt cria uma tela no terminal e permite armazenar a variavel do usuario, coleta entrada do usuário.

//alert é usado para mostrar uma mensagem simples ao usuário.
//const armazena uma variavel constante, que recebe um valor e nao pode ser mudado depois.
let numero = prompt('Você gosta de estudar '+linguagem+' ? Responda com o número 1 para SIM ou 2 para NÃO.')

if(numero==1){
    console.log('Muito bom! Continue estudando e você terá muito sucesso.')
}else if(numero==2){
    console.log('Ahh que pena... Já tentou aprender outras linguagens ?')
}else{
    console.log('Número invalido.')
}
