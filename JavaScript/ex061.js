function verificarSeIncluiStr(arr, str) {
    return arr.includes(str);
}
alert(verificarSeIncluiStr(["a", "b", "c"], "b")); // true
alert(verificarSeIncluiStr(["a", "b", "c"], "d")); // false