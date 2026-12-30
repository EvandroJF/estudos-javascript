/*Crie uma função chamada situacao, que recebe duas notas e devolve um texto.

1) Escreva a função com os dois valores: nota1 e nota2.
2) Calcule a média das duas e guarde numa variável.
3) Decida: média 7 ou mais devolve "Aprovado"; de 5 até menos de 7, "Recuperação"; abaixo de 5, "Reprovado".
4) Teste com console.log, como nos exemplos.

*/

function situacao(N1, N2){
    if (N1 >= 7){
        return "Aprovado";
    } else if (N1 >= 5 && N1 < 7)  {
        return "Recuperação";
    } else {
        return "Reprovado";
    }
}

console.log(situacao(8, 9)); // Aprovado
console.log(situacao(6, 5)); // Recuperação
console.log(situacao(4, 3)); // Reprovado