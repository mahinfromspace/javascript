function factoring(num) {

    let result = 1;
    for (i = num; i > 0; i--) {
        result = result * i;

    }
    return result;
}
console.log(factoring(10))