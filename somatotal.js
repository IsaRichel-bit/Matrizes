let matriz = [
    [1,2,3], [4,5,6], [7,8,9]
]
// soma dos elementos da matriz
let soma = 0
for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
        soma = soma + matriz[i][j]
    }
}
console.log(soma)