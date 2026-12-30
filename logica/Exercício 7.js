/*Soma de 1 até n
Crie somaAte(n). Comece um total em 0 e some a cada volta do for. */


function somaAteN(n){
    let total = 0;  
    for (let i = 1; i <= n; i++) {
        total += i;
    }
    return total;
}

console.log(somaAteN(4));