let matriz = [
     [1,2,3],
     [4,5,6],
     [7,8,9]
]
let mediaColunas = []
for(let j =0; j < matriz[0].length; j++){
    mediaColunas[j] = 0
    for(let i = 0; i < matriz.length; i++){
        mediaColunas[j] +=  matriz[i][j];
    }
    mediaColunas[j] = mediaColunas[j] / 4
}
console.log("A média das colunas" + mediaColunas)