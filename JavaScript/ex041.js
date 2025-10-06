function palindromeChecker() {
    let str = prompt("Digite uma palavra ou frase:");
    let cleaned = str.toLowerCase();
    let reversed = cleaned.split("").reverse().join("");
    if (cleaned === reversed) {
        alert("É um palíndromo!");
    } else {
        alert("Não é um palíndromo.");
    }
}

palindromeChecker();