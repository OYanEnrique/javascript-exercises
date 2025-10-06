function tabuada() {
    let numero = parseInt(prompt("Digite um número para ver a tabuada:"));
    let resultado = "Tabuada do " + numero + ":\n";
    for (let i = 1; i <= 10; i++) {
        resultado += numero + " x " + i + " = " + (numero * i) + "\n";
    }
    alert(resultado);
}
tabuada();