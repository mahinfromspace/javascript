var student = { id: 24229505, phone: 2964, name: "Mahin" }
var student2 = { id: 24229504, phone:0123, name: "jobbar" }

// Three ways to access an object's property
phoneNumber1 = student.phone
phoneNumber2 = student["phone"]

var phoneNo = "phone"
phoneNumber3 = student[phoneNo]

console.log(phoneNumber1)
console.log(phoneNumber2)
console.log(phoneNumber3)



// To immute an objects properties value

student.phone = 1524;
student["phone"] = 1658;
student[phoneNo] = 1333;
console.log(student)

//Adding new properties

student.hobby = "Coding";
console.log(student)