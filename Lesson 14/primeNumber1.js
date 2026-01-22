let num = 3;
for (i = 1; i < num; i++) {
    if (num % i == 0 && i != 1 && num != 2) {
        console.log("Not a prime number")
        break
    }
    console.log("Prime")
}
