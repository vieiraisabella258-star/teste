/*Usuário = Objeto*/
/*No java Script não é necessário declarar o tipo de variável*/
/* Uma variável sempre começa com letras ou "_"*/
/*Tipos primitivos: string (sequencia de caracteres), nuber: (numeros inteiros), bigint: (representa os números grandes que o number não aceita),
bollean: (falso ou verdadeiro), undefined: (declara que uma variável existe as não foi declarada/preenchida)
null (variável vazia sem qualquer número ou objetos declarado)*/


/*Trabalhando com métodos de console

import readline from 'readline'; /*importação da biblioteca

const rl = readline.createInterface({  /*rl é responsáel pela excução
    input: process.stdin,
    output: process.stdout
})

rl.question('Qual é seu nome? ',(nome) => {
    console.log(`Olá, ${nome}`) /*No (Olá ${nome}) usamos crase em vez de aspas quano tem os simbólo de "$"

    rl.close()
})*/

/*OPERADORES LÓGICOS: '&&' ('E Lógico) verddeiro e falso: Só temos um retorno verdadeiro quando as duas informações são verdadeiros, ex: (A & A, verdadeiros)
(A & B, falso)
/*Operadores lógicos: ||> pipe) ('OU' lógico') verdadeiro e falso: Só existe falso se as duas opções forem falsa, e para verdadeiro quando tem pelo menos um para ser verdadeiro
!('NãO' lógico) Ex: para a condição ser falsa nada é preechido senda assim, o sistema entende que é necessário exibir uma mensagem*/


/*COMPARADORES MATEMÁTICOS: Igualdade (==/verfica se os valores são iguais); Diferença (!=) * A exclamação reprenta difereça*/


/*Escopo: Um bloco é determinado pelas chaves colsetes {} por ex: if{

    *código
} = fechou um bloco e a variável criada detro do bloco é usada somente dentro dele
let = é usádo para criar a variável e respeitar o bloco, ou seja se for criada no escopo do exemplo acima não sai do escopo
var = não respeita o bloco, ou seja pode ser chamado fora do bloco*/

/*EX: Usando o let:
if (true){
    let nome = "bella"
    console.log(nome);
}
console.log(nome)

/*EX: Usando o var(não respeita o escopo do bloco):
if (true){
    var nome = "JavaScrpit"
    console.log(nome);
}
console.log(nome)*/

/*Exemplo 3 -> dentro de um for
for (let i = 0; i < 3; i++){
console.log("Detro do for: ", i)
}
console.log("Fora do for:", i)*/

/*IF ELSE
let idade = 45

if (idade < 12) {
    console.log("Criança")
    
} else if (idade < 18) {
    console.log("Adolescente")
} else {
    console.log("Adulto")
}
*/

/*Exercício 1: Aprovado ou reprovado

let n1 = 8
let n2 = 9
let n3 = 7
let n4 = 6
let resultado = (n1+n2+n3+n4)/4

console.log(resultado)
if (resultado < 6) {
    console.log("Aluno reprovado!")
    
} else (resultado >= 6) {
    console.log("Aluno Aprovado!")
} */

/*exercicío 2: Notas e faltas
let n1 = 8
let n2 = 9
let n3 = 7
let n4 = 6
let resultado = (n1 + n2 + n3 + n4) / 4
let faltas = rl.question("Digite as faltas: ") / 100

console.log(resultado)
if (resultado < 6) {
    console.log("Aluno reprovado!")

} else if (resultado >= 6) {
    console.log("Aluno Aprovado!")
} else if (faltas >= 75) {
    console.log("Aluno reprovado por falta")
} else {
    console.log("Aluno aprovado")
}

eateInterface({

})*/

/*Exercicio 1*/

//importando o módulo readline para receber a entrada dos dados
/*const readline = require("readline")/*

//configurar o módulo pra capturar as entradas

/*const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
let P1, P2, P3, P4, chTotal, chFaltas
//perguntando pro usuario as quatro notas
rl.question("Digite a nota P1: ", function (P1) {
    rl.question("Digite a nota P2: ", function (P2) {
        rl.question("Digite a nota P3: ", function (P3) {
            rl.question("Digite a nota P4: ", function (P4) {
                rl.question("Digite a carga horaria (em horas):", function (chTotal) {
                    rl.question("Digite a quantidade de faltas: ", function (chFaltas) {
                        P1 = Number(P1)
                        P2 = Number(P2)
                        P3 = Number(P3)
                        P4 = Number(P4)
                        chTotal = Number(chTotal)
                        chFaltas = Number(chFaltas)

                        //calculo da media
                        let media = (P1 + P2 + P3 + P4) / 4

                        //calculo porcentagem faltas
                        let faltas = (chFaltas / chTotal) * 100

                        //verificação da situação do aluno (nota e falta)
                        if (faltas >= 25) {
                            console.log("Reprovado por falta")
                        } else if (media >= 6) {
                            console.log("APROVADO", media)
                        } else {
                            console.log("REPROVADO", media)
                        }

                        rl.close(); //encerra o programa

                    })
                })
            })
        })
    })
})
*/

/*let id = "admin"
let senha = "admin123"

//definindo as informações inseridas pelo usuário
letidUsuario = "admin"
let senhaUsuario = "admin123"/*

//verificação e login
/*
if (id == idUsuario && senha == senhaUsuario) {
    console.log("Usuário logado com sucesso")
} else {
    console.log("Usuário ou senha incorretos.")
} */

/*Switch: case*/
/*let codigo = 332;

switch (codigo) {
    case 980: console.log("Kindle")
        break;
    case 332: console.log("Maverick")
        break;
    case 105: console.log("Aspirador robô")
        break
    default: console.log("Item não encontrado. :(")
        break;
}
*/
/*
let n1 = 20
let n2 = 15
let operacao = "adicao"

switch (operacao) {
    case "Adição": console.log ("resultado: ", n1+n2)
        break;
    case "Subtração": console.log ("reaultado:", n1-n2)
        break;
    case "Multiplicação": console.log("resultado:", n1*n2)
        break;
    case "Divisão": console.log("resultado:", n1/n2)
        break;
}
/*

/*For - Repetição
for (let i = 0; i <= 10; i ++) {
    console.log("contador: ", i)
}
*/
/* EXERCÍCIO 1 - CONTAGEM REGRESSIVA

Crie um programa que solicite ao usuário um número e, a partir dele, que inicie uma contagem
regressiva do número definido até 0.

for (let i = 50; i >= 0; i --) {
    console.log("contador: ", i)
}
*/ 
/*EXERCÍCIO 2 - NÚMEROS PARES

Escreva um programa para imprimir os números pares de 0 a 20.*/
/*
for (let i = 0; i <= 20; i += 2) {
    console.log("contador: ", i)
}
*/
/*
EXERCÍCIO 3 - NÚMEROS ÍMPARES

Escreva um programa para imprimir os números ímpares de 0 a 20.
*/
/*
for (let i = 1; i <= 20; i += 2) {
    console.log("contador: ", i)
}
*/

/*EXERCÍCIO 2 - NÚMERO POSITIVO

Crie um programa que solicite ao usuário um número qualquer. Enquanto o número inserido for
menor que 10, o programa deve continuar solicitando ao usuário para inserir um número.
*/
/*
import readline from "readline";
const rl = readline.createInterface({
    input:process.stdin,
    output: process.stdout
})
let numero
while (numero < 10) {
rl.question("Digite um número: ", function(numero){
     console.log("Número inválido. tente de novo")
})
}
*/

//cria função chamada delay e conta o tempo em milisegundos

function delay(ms){
    //cria uma rotina que fica resolvendo algo, nesse caso,
    //fica esperando milisegundos definidos pelo usuário e 
    //exibe o conteúdo no console 
    return new Promise(resolve => setTimeout(resolve, ms));
}
let i = 1 
 while (i <= 5){
    console.log(i); //escrever o numeor na tela
    i++ //incremetar o número
    await delay(1000)
 }