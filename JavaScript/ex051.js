function CelsiusToFahrenheit(temperature) {
    let conversionType = prompt("Converter de Celsius para Fahrenheit ou de Fahrenheit para Celsius? (C/F)");
    if (conversionType === "C") {
        return (temperature * 9/5) + 32;
    } else if (conversionType === "F") {
        return (temperature - 32) * 5/9;
    } else {
        return "Tipo de conversão inválido";
    }
}
alert(CelsiusToFahrenheit(25)); // 77
alert(CelsiusToFahrenheit(77)); // 25