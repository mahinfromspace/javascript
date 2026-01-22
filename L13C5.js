// num = 10
// while (num < 15) {
//     console.log(num)
//     num++
// }

var fibonacciList = [1]
var result = 0
var beforeIndex = 0
i = 1
while (i < 10) {
    if (i == 1) {
        fibonacciList.push(i)
    } else {
        result = fibonacciList[i - 1] + fibonacciList[i - 2]
        fibonacciList.push(result)
    }
    i++

}
console.log(fibonacciList)
