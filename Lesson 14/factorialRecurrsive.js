function factor(num) {
    if (num == 1 || num == 0) {
        return 1;
    } else {
        return num * factor(num - 1)
    }

}
console.log(factor(10))