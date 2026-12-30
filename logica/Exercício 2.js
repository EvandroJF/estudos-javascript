/*
Tabuada
Crie uma função chamada tabuada, que recebe um número e mostra a tabuada dele, de 1 até 10.

1) Escreva a função com um valor: n.
2) Faça um for que vá de 1 até 10.
3) Em cada volta, mostre uma linha com console.log, no formato "3 x 1 = 3".

*/

function tabuada(n){
    for (let i = 1; i <= 10; i++){
        console.log(`${n} X ${i} = ${n * i}`);   
    }
}

tabuada(3);
