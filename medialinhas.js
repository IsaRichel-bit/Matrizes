let matriz = [
     [1,2,3],
     [4,5,6],
     [7,8,9]
]
let mediaLinhas =[];
for (let i =0; i < matriz.length; i++){
    mediaLinhas[i] = 0;
    for (let j = 0; j < matriz[i].length; j++){
        mediaLinhas[i] = mediaLinhas[i] + matriz[i][j];
    }
    mediaLinhas[i] = mediaLinhas[i] / 3
}
console.log("A média das linhas" + mediaLinhas)