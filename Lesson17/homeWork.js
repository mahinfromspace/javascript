function feetToMile(feet) {
    const miles = 5280;
    feet = feet / miles;
    return feet.toPrecision(3) + " miles";
}
function woodCalculator(chair, table, bed) {
    console.log("So you need ", chair, " chairs, ", table, " tables and ", bed, " beds")
    const chairWood = 1;
    const tableWood = 3;
    const bedWood = 5;
    chair = chair * chairWood;
    table = table * tableWood;
    bed = bed * bedWood;

    return chair + table + bed + " cubic feet wood is needed"
}
console.log(woodCalculator(12, 5, 5))
function brickCalculator(num) {
    var bricks = 0;
    const tenthFloor = 15 * 1000;
    const twentithFloor = 12 * 1000;
    const aboveFloor = 10000;

    if (num <= 10) {
        bricks = num * tenthFloor;
    } else if (num > 10 && num <= 20) {
        bricks = ((num - 10) * twentithFloor) + 10 * tenthFloor;
    } else if (num > 20) {
        bricks = ((num - 20) * aboveFloor) + 10 * twentithFloor + 10 * tenthFloor;
    }
    if (num <= 10) {
        return "For building a " + num + " floor building\nWe need " + bricks + " bricks";
    } else if (num > 10 && num <= 20) {
        return "For building a " + num + " floor building\nFor first 10 floors we need " + tenthFloor * 10 + " bricks\nAbove that we need: " + ((num - 10) * twentithFloor) + "\nTotal We need " + bricks + " bricks";
    }
}
console.log(brickCalculator(12))

function tinyFriend(friends) {
    var smallest = friends[0];
    for (i = 0; i < friends.length; i++) {
        if (friends[i].length < smallest.length) {
            smallest = friends[i]
        }
    }
    return "Tiniest Friend is " + smallest;
}
console.log(tinyFriend(["Mahin", "Shahriar", "Hussain"]))