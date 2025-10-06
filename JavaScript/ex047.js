let numeros ="10,20,30,40,50";
let arrayNumeros = numeros.split(",");
alert("Números separados: " + arrayNumeros.join(" - "));
alert("Primeiro número: " + arrayNumeros[0]);
alert("Último número: " + arrayNumeros[arrayNumeros.length - 1]);