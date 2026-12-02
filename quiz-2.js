// A1
const name = " Chidinma Okafor ";
console.log(name.trim())
// A2
const word = "javascript"
console.log(word.toUpperCase() +" and "+ word.length)
// A3
const city = "Lagos"
console.log(city.charAt(0) +" and "+ city.at(-1))
// A4
const tech = "Welcome to TechCrush"
console.log(tech.includes("Tech"))
// A5
const file = "resume.pdf"
console.log(file.endsWith(".pdf") +" and "+ file.startsWith("cv"))
// A6
const phrase = "I love coding"
console.log(phrase.indexOf("love"))
// A7
const repeat = "Ha"
console.log(repeat.repeat(3))
// A8
const text = "JavaScript"
console.log(text.slice(-6) +" "+ text.substring(0,4))
// A9
const email = " Esther.Ogbu@Gmail.COM ";
let new1 = email.trim()
let new2 =new1.toLowerCase()
console.log(new2) 
// A10
const fullName = "Ngozi Adaeze Bello"
let names = fullName.split(" ")
let firstName = names.at(0)
let lastName = names.at(-1)
let userName = firstName.toLowerCase() +"_"+ lastName.toLowerCase()
console.log(userName)
// A11
const fullName2 = "Tunde Bakare"
let names2 = fullName2.split(" ")
let initials = names2.at(0).at(0) + names2.at(-1).at(0)
console.log(initials)
// A12
const msg = "I am a fronted developer"
let replace12 = msg.replace("fronted","frontend")
console.log(replace12)
// A13
const phone ="0803-123-4567"
let replace13 = phone.replaceAll("-","")
console.log(replace13)
// A15
const sentence = "Backend development is fun"
let words = sentence.split(" ")
let count = words.length
console.log(count) 
// A16
const reverse = "hello"
let reverseString = reverse.split("").reverse().join("")
console.log(reverseString)
// A17
const lower = "nigeria"
let upper = lower.charAt(0).toUpperCase() + lower.slice(1)
console.log(upper) 
// A18
const bio = "I am a software engineer who loves building products"
let trunc = (bio.slice(0, 20) + "...")
console.log(trunc)
// A19
const isPalindrome = (palindromeWord)=>{
    let noSpace = palindromeWord.replaceAll(" ","").toLowerCase()
    let reverseString = noSpace.split("").reverse().join("")

    if(noSpace === reverseString){
        console.log("This is a palindrome")
    } else {
        console.log("This is not a palindrome")
    }console.log(reverseString)
}

console.log(isPalindrome("racecar"))
console.log(isPalindrome("else"))
console.log(isPalindrome("Nurses Run"))
// A20
const toTitleCase = (word2)=>{
    let str = word2.split(" ");
}
// A21
const countVowels = (word3)=>{
    const vowels = "aeiou"
    let count = 0
}