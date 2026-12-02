// let arrOfFruits = ["Mango" , "Banana" ,"orange"]
// console.log(arrOfFruits[1])
// console.log(arrOfFruits.length)
// console.log(arrOfFruits.push("Apple"))
// console.log(arrOfFruits)
// console.log(arrOfFruits.pop())
// console.log(arrOfFruits.includes("Banana"))
// console.log(arrOfFruits)

// let student = {
//     name: "Ada",
//     age: 21,
//     isEnrolled: true,
//     courses: ["HTML","CSS","JS"]
// };
// console.log(student.name)
// console.log(student.age = 22)


// let listofitems =["cereal", "powder","milk"]
// console.log(listofitems)
// console.log(listofitems.length)
// console.log(listofitems.push("fruits"))
// console.log(listofitems)
// console.log(listofitems.length)


// let staffmem = {
//        name: "Avida",
//        age: 34,
//     subjects:["statistics","python"]
// };
// console.log(staffmem.name)
// console.log(staffmem.subjects)


//OPERATORS
// let hasID = true
// let hasTicket = false
// console.log(hasID && hasTicket)
// console.log(hasID || hasTicket)
// console.log(!hasTicket)
// console.log(!hasID)

const products = [
    { name: "Rice", price: 45000,instock:true},
    { name: "Beans", price: 45000,instock:false},
    { name: "Yam", price: 45000,instock:true},
    { name: "Plantain", price: 45000,instock:true},
]
//for each
products.forEach(p => { console.log(p.name);});

products.forEach((p, i)=> {
    console.log(`${i + 1}. ${p.name}`);
});

products.forEach(p=> {
    console.log(p.instock === true);
});

products.forEach((p, i)=> {
    console.log(`${i + 1}. ${p.name}`);
});

let arrofNum =[1,2,3,4,5,6,7,8,9,10]
arrofNum.forEach(num => {
    console.log(num * 2);
});

//MAP METHOD
const getALLNameofproducts = products.map(p => p.name)
const getALLPriceofproducts = products.map(p => {
    return p.price
})
console.log(getALLNameofproducts)
console.log(getALLPriceofproducts)

const multiply = arrofNum.map(num => num *2)
console.log(multiply)

const names = ["Esther","Blessing","Sylph","Adamu"]
    const appendName = names.map(names => `NIIT_IKD_${names}`)
    console.log(appendName)

const places = [
    { city: "lagos",population:230000},
    { city: "Abuja",population:1000000},
    { city: "ABK",population:500000},
    { city: "Ibadan",population:120000},
]
const tourspots = places.map(place => place.city)
console.log(tourspots)

const pops = places.map(place => place.population)
console.log(pops)

const local = places.map(places => `NIGERIA_${places.city}`)
console.log(local)

//FILTER METHODS
const instockProducts = products.filter(p => p.instock === true)
console.log(instockProducts)

const populatedCity = places.filter((el)=> {
    return el.population >= 300000 
})
console.log(populatedCity)

const cheap = products.filter(p => p.price < 10000);
const available = products.filter(p => p.instock);
const results = products.filter(p => 
    p.name.toLowerCase().includes(p.name.toLowerCase()));
    console.log(cheap);
    console.log(available);
    console.log(results);