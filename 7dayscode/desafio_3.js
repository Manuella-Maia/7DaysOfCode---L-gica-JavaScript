let area = prompt('Qual área você tem interesse ? Seguir Front-End ou Back-End ?  ');

if(area=="Front-End"){
    let linguagem = prompt('Deseja aprender React ou aprender Vue ?');
    let resposta = prompt('Gostaria de seguir se especializando na área escolhida ou seguir se desenvolvendo para se tornar Fullstack. Responda 1 - para continuar e 2 - para especializar :  ');
    if(resposta==1){
        alert('Continue os seus estudos em '+linguagem+' !');
    }else if (resposta==2){
        alert('Procure estudar tecnologias e linguagens para ser Fullstack.');
    }else{
        alert('Numero invalido');
    }

let tecnologia = prompt('Agora, quais são as tecnologias que você gostaria de se especializar ou de conhecer ?  ');

let mensagem 
do{
     mensagem = prompt('Tem mais alguma tecnologia que você gostaria de aprender ? Digite ok para continuar e não para parar : ');
     if(mensagem==="ok"){
        let tecnologia = prompt('Qual tecnologia ou linguagem gostaria de aprender ?');
        alert(tecnologia+" é uma boa tecnologia para se aprender !");
     }   
}while (mensagem==="ok")

        alert('Essas tecnologias são incriveis ! Continue o seu aprendizado na área.');

}else if(area=="Back-End"){
    let linguagem = prompt('Deseja aprender C# ou aprender Java ?');
    let resposta = prompt('Gostaria de seguir se especializando na área escolhida ou seguir se desenvolvendo para se tornar Fullstack. Responda 1 - para continuar e 2 - para especializar : ')
    if(resposta==1){
        alert('Continue os seus estudos em '+linguagem+ '!');
    }else if (resposta==2){
        alert('Procure estudar tecnologias e linguagens para ser Fullstack.');
    }else{
        alert('Numero invalido');
    }

    let tecnologia = prompt('Agora, quais são as tecnologias que você gostaria de se especializar ou de conhecer ? ');

    let mensagem 
do{
     mensagem = prompt('Tem mais alguma tecnologia que você gostaria de aprender ? Digite ok para continuar e não para parar : ');
     if(mensagem==="ok"){
        let tecnologia = prompt('Qual tecnologia ou linguagem gostaria de aprender ? ');
        alert(tecnologia+" é uma boa tecnologia para se aprender ! ");
     }   
}while (mensagem==="ok");
    alert('Essas tecnologias são incriveis ! Continue o seu aprendizado na área.');
}