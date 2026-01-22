function inchToFeet(inch) {
    var feet = inch / 12;
    return feet;
}

nanaFeet = inchToFeet(156)
console.log(nanaFeet)

var inchList = [156, 288, 240];
for (i = 0; i < inchList.length; i++) {
    console.log(inchToFeet(inchList[i]))
}