function verificarStringVazia(str) {
    if (str === "") {
        return true;
    } else {
        return false;
    }
}
alert(verificarStringVazia("Olá")); // false
alert(verificarStringVazia("")); // true