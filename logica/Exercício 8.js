/* Contar os pares
Crie contarPares(lista) que diz quantos números pares há.*/



function contapares(numeros){
    let total = 0;

    for (const n of numeros) {
        if (n % 2 === 0) total++;
    }  
    return total;
}

console.log(contapares([1, 2, 3, 4]));