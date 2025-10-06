function verificarNumero(num) {
    if (num > 0) {
        return "Positivo";
    } else if (num < 0) {
        return "Negativo";
    } else {
        return "Zero";
    }
}
alert(verificarNumero(5)); // Positivo
alert(verificarNumero(-3)); // Negativo
alert(verificarNumero(0)); // Zero