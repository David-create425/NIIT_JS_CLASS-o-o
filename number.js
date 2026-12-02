let num = "42px"
console.log(typeof(Number("42")))
console.log(Number(num))
console.log(parseInt(num))
console.log(parseFloat("3.5kg"))
console.log(String(42))
console.log(isNaN(Number(42)))


console.log((3.14159).toFixed(2));
console.log((12500000000).toLocaleString());
console.log(Number.isInteger(4.2));
console.log((4.2).toString());


console.log(Math.round(4.45))
console.log(Math.floor(4.9999))
console.log(Math.ceil(4.1))
console.log(Math.trunc(4.79))
console.log(Math.abs(-44))
console.log(Math.max(2,914,5))
console.log(Math.min(5,4,66.6))
console.log(Math.sqrt(64))
console.log(Math.pow(2, 6))

const roll = Math.floor(Math.random()*6) +1;
console.log("this is a dice num " + roll)
const tips =["Drink water","Take a break","Stretch"];
const pick = tips[Math.floor(Math.random()* tips.length)]


function calculate(a, b, c, operation) {
    return operation(a, b, c);
}

console.log(calculate(5, 3, 4, (x, y, z) => x + y-z));
console.log(calculate(5, 3, 4,(x, y, z) => x / y*z));
console.log(calculate(5, 3, 4,(x, y, z) => x * y%z));