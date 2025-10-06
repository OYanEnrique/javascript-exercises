function ascendingOrder(n1, n2, n3) {
    let numbers = [n1, n2, n3];
    numbers= numbers.sort((a, b) => a - b);
    alert("Números em ordem crescente: " + numbers.join(", "));
}
ascendingOrder(34, 12, 5);