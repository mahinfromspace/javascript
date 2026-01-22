// [0, 1,1, 2, 3, 5, 8, 13]
function fiboSeries(num) {

    if (num == 0) {

        return [0];
    }
    else if (num == 1) {

        return [0, 1];
    } else {
        var fibo = fiboSeries(num - 1);
        var nextElement = fibo[num - 1] + fibo[num - 2];
        fibo.push(nextElement);
        return fibo;
    }


}
console.log(fiboSeries(3))