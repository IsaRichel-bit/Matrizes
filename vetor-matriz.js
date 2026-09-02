let produtos = [
     { nome: "Caderno", tipo: "Papelaria", descricao: "96 folhas" },
     { nome: "Caneta", tipo: "Papelaria", descricao: "ponta fina" },
     { nome: "Mochila", tipo: "Acessorio", descricao: "impermeavel" },
   ];
    
   let vendas = [
     [12, 18, 9, 15],
     [30, 25, 40, 35],
     [5, 8, 6, 10],
 ];
 for (let i = 0; i < produtos.length; i++) {
    let total = 0;
    for (let j = 0; j < vendas[i].length; j++) {
      total = total + vendas[i][j];
    }
    let nome = produtos[i].nome;
    console.log(nome + ":", total, "unidades");
  }

let maior = produtos[0][0]
let nomeMaior = produtos[0].nome
   for (let i = 0; i < produtos.length; i++) {
     for (let j = 0; j < produtos[i].length; j++) {
       if (produtos[i][j] > maior) {
         maior = produtos[i][j];
         nomeMaior = produtos[i].nome
       }
    }
 }
 console.log("O maior elemento " + maior +"do produto é:" + nomeMaior);
 
