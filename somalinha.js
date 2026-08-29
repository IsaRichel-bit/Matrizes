
  let somaLinhas = [
    [1,2,3], [4,5,6], [7,8,9]
  ];
  for (let i = 0; i < somaLinhas.length; i++) {
    somaLinhas[i] = 0;
    for (let j = 0; j < somaLinhas[i].length; j++) {
      somaLinhas[i] = somaLinhas[i] + somaLinhas[i][j];
    }
  }
console.log("A soma de cada linha" + somaLinhas);