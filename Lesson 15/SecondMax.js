var arr = [12, 35, 1, 10, 94, 1]
var secondMax = arr[0];
var n = arr.length;
for (i = 0; i < n; i++) {
    if (arr[i] > max) {
        max = arr[i]
    }
}
for (i = 0; i < arr.length; i++) {
    if (arr[i] < max && secondMax < arr[i]) {
        secondMax = arr[i];
    }

}
console.log(secondMax)