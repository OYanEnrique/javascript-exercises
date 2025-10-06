function areaPerimetroRetangulo(largura, altura) {
    const area = largura * altura;
    const perimetro = 2 * (largura + altura);
    return {area, perimetro };
}

const resultado = areaPerimetroRetangulo(5, 10);
alert(`Área: ${resultado.area}, Perímetro: ${resultado.perimetro}`);