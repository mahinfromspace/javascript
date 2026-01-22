var speech = "My name is Mahin. I don't play any games"

var i = 0;
var count = 0
while (i < speech.length) {
    if (speech[i] == " " && speech[i - 1] != " ") {
        count++
    }
    i++
}
count++
console.log(count)