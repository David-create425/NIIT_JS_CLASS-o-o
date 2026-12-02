function doHomework(subject, whenDone){
    console.log(`Doing ${subject} homework...`)
    whenDone();
}

function celebrate(){
    console.log("Done! Time to play.");
}

doHomework("maths",celebrate);

doHomework("English",() => console.log("yay "))

function calculate(a, b, c, operation) {
    return operation(a, b, c);
}

// console.log(calculate(5, 3, (x, y) => x + y));
// console.log(calculate(5, 3,(x, y) => x + y));
// console.log(calculate(5, 3, (x, y) => x + y));

console.log(calculate(5, 3, 2, (x, y, z) => x + y - z));
console.log(calculate(5, 3, 2,(x, y, z) => x / y * z));
console.log(calculate(5, 3, 2,(x, y, z) => x * y % z));

function appendName(Name,append){
   return append(Name) 
}

console.log(appendName("Esther", () => "NIIT ikd" + "Esther"))

console.log("get in")