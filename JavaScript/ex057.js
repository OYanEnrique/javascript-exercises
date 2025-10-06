function anoBissexto(ano) {
    if ((ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0)) {
        return true;
    } else {
        return false;
    }
}
alert(anoBissexto(2020)); // true
alert(anoBissexto(2021)); // false