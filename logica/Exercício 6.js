/*Positivo, negativo ou zero
Crie sinal(n) que devolve "positivo", "negativo" ou "zero".*/



function sinal(n){
    if (n > 0){
        return "Positivo";
    } else if (n < 0){
        return "Negativo";
    } else {
        return "Zero";
    }
}

console.log(sinal(5));
console.log(sinal(-3));
console.log(sinal(0));