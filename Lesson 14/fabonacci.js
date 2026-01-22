// const series = [0, 1, 1, 2, 3, 5,
//     8, 13, 21, 34, 55, 89,
//     144];
// let result = 0;
// let startOfSeries = series.length;
// // for (i = startOfSeries; i <= startOfSeries + 10; i++) {
// //     result = series[i - 1] + series[i - 2];
// //     series.push(result);
// // }
// // console.log(series)

function fabonacci(n) {
    var fibo = [0, 1];
    for (i = 2; i <= n; i++) {
        fibo[i] = fibo[i - 1] + fibo[i - 2];
    }
    return fibo;
}
console.log(fabonacci(10))