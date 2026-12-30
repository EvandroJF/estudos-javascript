/*Média da lista
Crie media(lista). Some tudo e divida pela quantidade. Lista vazia devolve null. */


function media(numeros){
    if (numeros.length === 0) {
        return null;
    }
    let total = 0;
    for (const n of numeros) {
        total += n;
    }
    return total / numeros.length;
}

console.log(media([4,6]));