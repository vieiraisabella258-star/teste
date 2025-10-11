/*Como criar variáveis em Javascript
-> variável é um espaço na memória:
-> toda variável precisa de: nome e tipo
-> sintaxe: let <nome-variavel>*/

let id  /*O uso de ";" não é obrigatório/ *variavel idade criada, mas nenhum valor ou tipo foi passado pra variável*//*let inicia uma variável*/
let numero = 15 /*variavel chamada numero com valor 15 associado - variável int=inteiro*/  /*let responsável por chamar a variável */
let preco = 9.99 /*variável do tipo double (decimal) chamada preco com valor 9.99 */
let nome_um = "JavaScript" /*variavel do tipo String (texto) chamada nom com o valor "JavaScript" */

/*Escrevendo textos no console*/

console.log("Hello Word!")

/*Escreva no console seu nome, idade e localização ultilizando variável*/

let nome = "Isabella"
let idade = 16 
let localizacao = "Diadema"

console.log("Meu nome é " + nome +  ". Minha  é " + idade + ". Eu moro em " + localizacao) /*Para juntar uma variável a informação e imprimir na mesma frase usamos o (+)*/





/*If-else
      -> Estrutura condicional: Tomar decisões 
*/ 

 let idade_teste = 17

if (idade_teste >= 18) {
    console.log("É maior de idade.")
} else {
    console.log("É menor de idade.")
}

/*Exercício: desenvolva um código que compare uma nota armazenada na variável chamada "nota", se for maior ou igual a 5, o aluno está aprovado, se for menor que 5, está reprovado*/

/*MODO PERFUMERIA ATIVADO 
Vamos permitir que a entrada do usuário seja capturada*/


/*importanto um módulo que permite ler a entrada do usuário*/
const readline = require("readline")

/*configuração para ler os dados do teclado*/
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

/*perguntando a nota*/
rl.question("Digite a nota do aluno: ", function(nota) {
    
    /*convertendo entada para número*/
    nota = Number (nota);

if (nota >= 5) {
    console.log("Está aprovado!")
} else { 

    console.log("Está Reprovado!")
}
rl.close();

})
