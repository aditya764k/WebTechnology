let superheros =["doremon","kirish","krimada"]
let avengers=["ironman","thor","hulku"]

console.log(superheros.push(avengers));
console.log(superheros);

// console.log(superheros[2][2])

console.log(superheros.concat(avengers))


const array = [1,2,3,[4,5,6],7,[6,7,[4,5]]]
const myarray =array.flat(1)
console.log(myarray); 

//Data scripting array methods- ask question to array

console.log(Array.isArray("aditya")) // checks if given data is array or not 

console.log(Array.from("aditya")) // converts given data to array

console.log(Array.from({name:"aditya",rollno:23})) 

let score1=100;
let score2=200;
let score3 = 300;
console.log(Array.of(score1,score2,score3)) // puts values in array

