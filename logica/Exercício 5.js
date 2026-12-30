/*Maior de dois
Crie maiorDeDois(a, b) usando if, sem Math.max.*/

function maiorDeDois(a, b){
    if (a > b){
        return a;
    } else if (b > a){
        return b;
    } else {
        return "Os números são iguais.";
    }   
}

console.log(maiorDeDois(3, 9));