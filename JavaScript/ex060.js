function verificarValorEmArray(arr, valor) {
    return arr.includes(valor);
}
alert(verificarValorEmArray([1, 2, 3, 4, 5], 3)); // true
alert(verificarValorEmArray([1, 2, 3, 4, 5], 6)); // false