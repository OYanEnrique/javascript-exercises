function Calculator(operation, n1, n2) {
    if (operation == '+') {
        return n1 + n2;
    }
    else if (operation == '-') {
        return n1 - n2;
    }
    else if (operation == '*') {
        return n1 * n2;
    }
    else if (operation == '/') {
        return n1 / n2;
    }
    else {
        return "Operação inválida";
    }}
alert(Calculator('+', 10, 5)); // 15
alert(Calculator('-', 10, 5)); // 5
alert(Calculator('*', 10, 5)); // 50
alert(Calculator('/', 10, 5)); // 2
alert(Calculator('%', 10, 5)); // Operação inválida

