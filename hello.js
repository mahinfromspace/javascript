var firstName = 'Mahin'
var lastName = 'Ahmed'
var fullName = firstName + " " + lastName
console.log(typeof fullName)

var saved = "Mahinahme"
function mahin(password) {
    if (password == saved) {
        return console.log("Successful")
    } else {
        return console.log("Sorry")
    }

}
console.log(mahin("Mahinahmed"))