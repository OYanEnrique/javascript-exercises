function minhaLista(lista, concatLista){
    concatLista.pop(); // remove último elemento
    let resultado = lista.concat(concatLista);
    
    // Embaralha a lista resultante
    resultado.sort(() => Math.random() - 0.5);
    
    return resultado;
}
alert(minhaLista([1, 2, 3], [4, 5, 6]));