function repeatCheer(word, times) {
    return word.repeat(times)
}

function splitName(name, separator) {
    return name.split(separator)
}

function hyphenateWords(sentence) {
    return sentence.split(" ").join("-")
}

function reverseWord(word) {
    return word.split("").reverse().join("")
}

function isPalindrome(word) {
    return word === reverseWord(word)
}

console.log(repeatCheer("Ho", 3))

const myFullName = "Esther Uzoma Ogbu"
console.log(splitName(myFullName, ","))
console.log(splitName(myFullName, " "))
console.log(splitName(myFullName, "-"))

const newString = "She is a nice girl but she can be mean at times"
console.log(newString.split(" "))
console.log(hyphenateWords(newString))

const palindromeWord = "racecar"
if (isPalindrome(palindromeWord)) {
    console.log("This is a palindrome")
} else {
    console.log("This is not a palindrome")
}
console.log(reverseWord(palindromeWord))
