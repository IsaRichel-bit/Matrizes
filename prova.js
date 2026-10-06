const prompt = require("prompt-sync")()
let matriz = []
let vetor = []

//entrada de dadors
for(let i=0;i<5;i++){
    //criar objeto jogador
    let objeto = {
        nome: prompt("Nome Jogador"),
        posicao: prompt("Posição Jogador"),
        time: prompt("Time Jogador")
    }
    vetor[i] = objeto
    matriz[i] = []
    for(let j=0;j<4;j++){
        matriz[i][j] = parseInt(Math.random() * 5)
    }
}
console.log("Matriz de Gols")
console.log("matriz")

//media de gols
let maior = 0
let posMaior = 0 
for(let i=0;i<5;i++){
    let soma = 0
    for(let j=0;j<4;j++){
        soma = soma + matriz[i][j]
    }
    let media = soma / matriz[i].length
    if (media > maior){
        maior = media
        posMaior = i
    }
    console.log("O jogador " + vetor[i].nome + "teve média" + media)
}
console.log("O jogador com maior média de gols é:" + vetor[i].posMaior)
