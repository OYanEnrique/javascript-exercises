function calcAreaPerimetroCircular(raio) {
    let area = 3.14 *(raio * raio);
    let perimetro = 2 * 3.14 * raio;
    return {area, perimetro };
}

const resultado = calcAreaPerimetroCircular(4);
alert(`Área: ${resultado.area}, Perímetro: ${resultado.perimetro}`);