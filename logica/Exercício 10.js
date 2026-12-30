/* FizzBuzz
De 1 até 15: múltiplo de 3 mostra "Fizz", de 5 mostra "Buzz", dos dois "FizzBuzz", senão o número. O && significa "e".
*/

for (let i = 1; i <= 15; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}


/*
E se eu pedir pra adicionar o sete, mostrando Bazz? Você acrescenta mais ifs ou muda a estrutura? Por quê?
*/

for (let i = 1; i <= 15; i++) {
    if (i % 3 === 0 && i % 5 === 0 && i % 7 === 0) {
        console.log("FizzBuzzBazz");
    } else if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0 && i % 7 === 0) {
        console.log("FizzBazz");
    } else if (i % 5 === 0 && i % 7 === 0) {
        console.log("BuzzBazz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    }   else if (i % 7 === 0) {
        console.log("Bazz");
    } else {
        console.log(i);
    } 
}  

/*
Eu poderia ter feito de outra forma, usando uma variável para armazenar o resultado e concatenando as strings. Isso evitaria a necessidade de muitos ifs e tornaria o código mais limpo. Por exemplo:
*/

for (let i = 1; i <= 100; i++) {
    let resultado = "";

    if (i % 3 === 0) resultado += "Fizz";
    if (i % 5 === 0) resultado += "Buzz";
    if (i % 7 === 0) resultado += "Bazz";

    console.log(resultado || i);
}

/*Assim, cada regra fica independente e dá para acrescentar outras sem enumerar todas as combinações possíveis. Se a regra fosse apenas “divisível por 7 mostra Bazz”, sem combinar palavras, daria para acrescentar mais um else if; mas a estrutura acima lida melhor com as combinações.*/