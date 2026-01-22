function swap(a, b) {
    // console.log("Before swap: a = ", a, ", b = ", b);
    var c = a;
    a = b;
    b = c;
    // console.log("After swap: a = ", a, ", b = ", b);
}
swap(7, 4)

// Without temp
var x = 7;
var y = 5;
x = x + y;
y = x - y;
x = x - y;
console.log("After swap: x = ", x, ", y = ", y);

//with built in function
var p = 7;
var q = 5;
[p, q] = [q, p];
console.log("After swap: p = ", p, ", q = ", q);
