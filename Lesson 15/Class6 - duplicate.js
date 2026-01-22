var studentID = [1205, 1206, 1205, 1305, 1200, 1206];
var newList = [];
for (i = 0; i < studentID.length; i++) {
    var element = studentID[i];
    var index = newList.indexOf(element);
    if (index == -1) {
        newList.push(element)
    }
}
console.log(newList)






// var studentId = [1205, 1206, 1201, 1203, 1205, 1201, 1952];
// var newId = [studentId[0]];

// for (i = 0; i < studentId.length; i++) {
//     var detection = false;
//     for (j = 0; j < newId.length; j++) {
//         if (studentId[i] == newId[j]) {
//             console.log("Detected", studentId[i], newId[j])
//             detection = true;
//             break;
//         }

//     }

//     if (detection != true) {
//         newId.push(studentId[i])
//     }
// }
// console.log(newId)