var player1 = {
    firstName: "Mahin",
    lastName: "Ahmed",
    age: 22,
    employed: false,
    salary: 0,
    statement: function () { console.log("I wish to work harder") }
};
player1.statement()
if (Math.random() < 0.5) {
    console.log("Congratulations, you have been hired")
    player1.employed = true;
    player1.salary = Math.round(Math.random() * 10000)
    console.log(player1)
} else {
    console.log("Sorry");
    console.log(player1)
}