/*Par ou ímpar
Crie parOuImpar(n) que devolve "par" ou "ímpar". O sinal % dá o resto da divisão: 7 % 2 é 1.

Esperado: parOuImpar(4) → "par"`    
*/

function parOuImpar(n){
    if (typeof n !== "number") {
        return "Erro: O valor fornecido não é um número.";
    }

    if (n % 2 === 0){
        return "Par";
    } else {
        return "Ímpar";
    }
}

console.log(parOuImpar(4));
console.log(parOuImpar(7));
console.log(parOuImpar("abc"));
