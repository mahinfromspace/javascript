function reverseSentence(str) {
    var reversed = "";
    for (i = 0; i < str.length; i++) {
        reversed = str[i] + reversed;

    }
    return reversed;
}
var msg = "wasitaratisaw";
console.log(reverseSentence(msg))