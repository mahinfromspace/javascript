var marks = [45, 81, 93, 79, 64, 83, 96]
var max = marks[0]
for (i = 0; i < marks.length; i++) {
    if (marks[i] > max) {
        max = marks[i]
    }
}
console.log(max)