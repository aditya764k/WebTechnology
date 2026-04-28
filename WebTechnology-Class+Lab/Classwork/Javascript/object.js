// we can decleare two types of object 
// 1. object literal -

let user ={
    name:"aditya",
    age:20,
    email:"adityashintre007@gmail.com",
    city : "pune",
    isLoogedIn : true,
    LastLogin : ["Monday","saturday"],
    "FullName" : "aditya"
}

console.log(user);
console.log(user.name);
console.log(user.LastLogin);
console.log(user["FullName"]);

user.email = "aditya12@gmail.com";
console.log(user);

// Object.freeze() - to freeze the object so that no one can change the values of object properties

// Object.freeze(user);

user.email = "halkupati@gmail.com"
console.log(user);

// Create a symbol and use it as a key in object and print the symbol

const mysymbol = Symbol("my symbol")
let myobj = {
    [mysymbol] : "js"
}
console.log(myobj[mysymbol]);
console.log(typeof(myobj))

user.greeting  = function(){
    console.log("hello.js");
}

// console.log(user.greeting());

// user.greeting2 = function(){
//     email = "aditya12@gmail.com"
// }
// console.log(`emial is ${user.greeting2(this.email)}`);


// 2. object singleton

const user3 = new Object()
user3.id = 101
user3.name = "aditya"
user3.city = "pune"
console.log(user3);


// Non Singleton Object

const user2 = {}
console.log(user2);

user2["id"] = 123
user2["name"] = "aditya"
user2["city"] = "pune"

console.log(user2);

// Object Inside Object

const regularuser = {
    email : "aditya",
    User : {
        fullname : {
            firstname : "aditya",
            lastname : "shintre"
        }
    }
}

console.log(regularuser);
console.log(regularuser.User.fullname.firstname);

