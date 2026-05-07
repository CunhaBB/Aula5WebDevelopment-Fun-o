function verificarPar(){
    let num = parseInt(prompt("Digite um Numero:"));

    if (isNaN(num)){
        alert("Por Favor digite um numero valido.");
        verificarPar();
        return;
    }

    if (num % 2 === 0){
        alert(`${num} é par.`);
    }else{
        alert(`${num} é impar.`);
    }
    return
}






function somar(){
    n1 = parseInt(prompt("Insira o primeiro numero: "));
    n2 = parseInt(prompt("Insira o segundo numero: "));
    soma = n1 + n2;
}
function subtrair(){
    subtracao = n1 - n2;
}
function mostrar(){
    console.log(`O resultado da soma é ${soma}`);
    console.log(`O resultado da subtração é ${subtracao}`);
}
// 



function caucular(){
    let num1 = parseInt(prompt("Insira o primeiro número:"));
    let num2 = parseInt(prompt("Insira o segundo número:"));
    let op = prompt("escolha a operação:\n+\n-\n*\n/");

    if(op == "+"){
        console.log(`A soma é igual a: ${num1+num2}`);

    }else if(op == "-"){
        console.log(`A subtração é igual a: ${num1-num2}`);

    }else if(op == "*"){
        console.log(`A multiplicação é igual a: ${num1*num2}`);

    }else if(op == "/"){
        console.log(`A divisão é igual a: ${num1/num2}`);
        
    }
}

const soma = (a, b) => a + b
const sub = (a, b) => a - b
const calcularICMS = x => x * 0.21
let precoProduto = 500
let desconto = 50
//Calculo o PrecoProduto + ICMS - Desconto
const icms = calcularICMS(precoProduto)
const som = soma(precoProduto, icms)
const novoPreco = sub(som, desconto)
console.log(novoPreco)
