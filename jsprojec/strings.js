// let signUpPassword = "Esther1234 "
// let savedPassword = signUpPassword.trim()
// let signInPassword = "Esther1234 "
// if(savedPassword === signInPassword){
//     console.log(" Success")
// }else{
//     console.log("Failed")
// }

// const s = "I love JavaScript";

// s.includes("love")
// s.includes("I")
// s.endsWith("Script")
// s.indexOf("Love")
// s.lastIndexOf("a")

// let fullName ="IremideDavidJohnson"
// let firstName =fullName.slice(0,7)
// let lastName = fullName.slice(-7)
// let middleName =fullName.substring(7,12)

// console.log(firstName)
// console.log(lastName)
// console.log(middleName)

let article ="Esther is a woman, Esther loves reading, Esther can teach"
let replacing = article.replace("Esther","She")
let replacingAll = article.replaceAll("Esther","She")
let cutString = article.slice(20)
let replacesome = cutString.replaceAll("Esther","She")
console.log(replacing)
console.log(replacingAll) 
console.log(replacesome)

let chrismasCheer = "No"
let repeatCheer = chrismasCheer.repeat(3)
console.log(repeatCheer)