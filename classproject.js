let chrismasCheer ="Ho"
let repeatCheer = chrismasCheer.repeat(3)
console.log(repeatCheer)

const myFullName = "Esther Uzoma Ogbu"
let commaSplit = myFullName.split(",")
let spaceSplit = myFullName.split(" ")
let dashSplit = myFullName.split("-")
console.log(commaSplit)
console.log(spaceSplit)
console.log(dashSplit)

let newString = "She is a nice girl but she can be mean at times"
let splitString = newString.split(" ")
let joinString = splitString.join("-")
console.log(splitString)
console.log(joinString)

let palindromeWord = "racecar"
let reverseString = palindromeWord.split("").reverse().join("")

if(palindromeWord === reverseString){
    console.log("This is a palindrome")
}else{
    console.log("This is not a palindrome")
}
console.log(reverseString)

// function palindrome(word){
//  let reverse = word.split("").reverse().join    

//  if (word === reverse){
//     console.log("this is a palindrome")
//  }else{
//     console.log("this is not a palindrome")
//  }
//  console.log(reverse)
// }
// palindrome("madam")
// palindrome("esther")