const year = 2100;
let remainder1 = year % 4;
let remainder2 = year % 100;
let remainder3 = year % 400;
if (remainder1 == 0 && remainder2 != 0 || remainder3 == 0) {
    console.log(`${year} is a leap year`)
} else {
    console.log(`${year} is not a leap year`)
}