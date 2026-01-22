// function even_number(x) {
//     if (x % 2 == 0) {
//         return ("Even")
//     } else {
//         return ("Odd")
//     }
// }
// console.log(even_number(4))

// function Authentication(x, y, z) {
//     let i = z.length;
//     let found = false;
//     for (j = 0; j < i; j++) {
//         if (x == z[j][0] && y == z[j][1]) {
//             console.log("Login Successful");
//             return;
//         } else if (x == z[j][0] && y != z[j][1]) {
//             console.log("Incorrect password");
//             return;
//         } else if (x === z[j][0]) {
//             found = true;
//         }
//     }
// }
// let emailInput = "hossain@gmail.com";
// let passInput = "12345";

// let DB = [["Mahin@gmail.com", "12345"], ["hossain@gmail.com", "00000"], ["Helloworld@gmail.com", "112233"]]

// Authentication(emailInput, passInput, DB)
function arraySum(num) {
    var tempResult = []
    var arrayLen = num.length - 1;
    for (i = arrayLen; i >= 0; i--) {
        tempResult.push(num[i])
    }
    return tempResult
}

var names = [1, 2, 3]

console.log(arraySum(names))