const student = {
    // fullName: "Mahin Ahmed",
    // marks: 95,
    // printMarks: function () {
    //     return "Marks: " + this.marks;
    calcLoan(l) {
        return "total loan is " + l * 100
    }
}

const fees = {
    studentLoan: parseFloat(5)    // result: this.calcLoan(this.studentLoan)
}
fees.__proto__ = student