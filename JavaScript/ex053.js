function removerDuplicatas(lista) {
    let novaLista = [];
    for (let i = 0; i < lista.length; i++) {
        if (!novaLista.includes(lista[i])) {
            novaLista.push(lista[i]);
        }
    }
    return novaLista;
}  
alert(removerDuplicatas([1, 2, 2, 3, 4, 4, 5])); // [1, 2, 3, 4, 5]