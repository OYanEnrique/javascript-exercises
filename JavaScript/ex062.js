function EstudantesArr(arr, procurado) {
    return arr.includes(procurado);
}
alert(EstudantesArr(["João", "Maria", "José"], "Maria")); // true
alert(EstudantesArr(["João", "Maria", "José"], "Pedro")); // false