let matriz = [
     [1,2,3],
     [4,5,6],
     [7,8,9]
]
let maior = matriz[0][0]
let menor = matriz[0][0];   
  for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
      if (matriz[i][j] > maior) {
        maior = matriz[i][j];
      }
      if (matriz[i][j] < menor) {
        menor = matriz[i][j];
      }
    }
  }
  console.log("O maior elemento da matriz é: " + maior);
  console.log("O menor elemento da matriz é: " + menor);