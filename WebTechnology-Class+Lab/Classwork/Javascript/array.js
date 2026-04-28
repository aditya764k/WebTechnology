// array decelaration
let arr = [1,2,3,4,5]

arr=[0,4,"aditya"]
console.log(arr);

let myarr= new Array(0,1,2,3,4)
console.log(myarr);

console.log(myarr[1]);

//array methods
myarr.push(4); // pushes element at the end of array
console.log(myarr);

console.log(myarr.pop()); //pops out last element of array
console.log(myarr);

console.log(myarr.unshift(9)); // adds element at the start of array
console.log(myarr);

myarr.shift(); // removes first element of array
console.log(myarr);

console.log(myarr.includes(9)); // checks if element is present in array or not

console.log(myarr.indexOf(3)); // gives index of element

console.log(typeof myarr); //type of array is object

const newarr = myarr.join( ); // joins all elements of array with given separator
console.log(newarr);
console.log(typeof newarr);




