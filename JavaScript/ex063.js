function SomaParProdutoImpar(array) {
    let somaPar = 0;
    let produtoImpar = 1;
    for (let i = 0; i < array.length; i++) {
        if (array[i] % 2 === 0) {
            somaPar += array[i];
        } else {
            produtoImpar *= array[i];
        }
    }
    return { somaPar, produtoImpar };
}
let resultado = SomaParProdutoImpar([1, 2, 3, 4, 5]);
alert(`Soma dos pares: ${resultado.somaPar}\nProduto dos ímpares: ${resultado.produtoImpar}`);
    