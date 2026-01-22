function palindrone(str) {

    var noSpace = "";
    for (i = 0; i < str.length; i++) {
        if (str[i] != " ") {
            noSpace += str[i];
        }
    }
    var reversed = ""
    for (i = 0; i < str.length; i++) {
        if (str[i] != " ") {
            reversed = str[i] + reversed
        }
    }

    if (noSpace.lowerCase == reversed.lowerCase) {
        return true;
    } else {
        return false;
    }
}
console.log(palindrone("was it a car or a cat I saw"))  