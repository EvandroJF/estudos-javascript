/*Maior número
Crie uma função chamada maior, que recebe uma lista de números e devolve o maior deles. Não use Math.max nem sort.

1) Se a lista estiver vazia, devolva null (que significa "nada").
2) Guarde o primeiro número numa variável: ele é o maior até agora.
3) Passe pela lista. Se achar um número maior, troque o valor guardado.
4) No final, devolva o valor guardado. */


const lista = [1, 2, 3, 4, 5];

function maior(lista){
    if (lista.length === 0) {
        return null;
    }

    let maior = lista[0]; 
    for (let i = 1; i < lista.length; i++) {
        if (lista[i] > maior) {
            maior = lista[i];
        }
    }
    return maior;
}

console.log(maior([]));
console.log(maior(lista));


const lista2 = [92, 2, 3, 4, 5];

function menor(lista2){
    let menor = lista2[0];
    for (let i = 1; i < lista2.length; i++){
        if (lista2[i] < menor){
            menor = lista2[i];
        }
    }
    return menor;
}

console.log(menor(lista2));