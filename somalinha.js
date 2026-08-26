  let somaLinhas = [];
   
  for (let i = 0; i < notas.length; i++) {
    somaLinhas[i] = 0;
    for (let j = 0; j < notas[i].length; j++) {
      somaLinhas[i] = somaLinhas[i] + notas[i][j];
    }
  }
console.log("A soma de cada linha" + somaLinhas);