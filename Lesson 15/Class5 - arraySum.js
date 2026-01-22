var lists = [10, 20, 100];
function arrSum(numbers) {
    var sum = 0;
    for (i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    console.log(sum)
}
arrSum(lists)