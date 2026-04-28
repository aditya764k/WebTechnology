let score = "22"
let scoreforBool = true
let scoreforNull= null
let scoreForUndefined = undefined

console.log(typeof(score))
console.log(typeof(scoreforBool))
console.log(typeof(scoreforNull))
console.log(typeof(scoreForUndefined))

let jj = "AABV"
console.log(typeof(jj))
let jjconvert = Number(jj)
console.log(jjconvert)  // if we convert string number to number it converts it to number,but when we convert string ( abvc) to number then its value will be NAN
console.log(typeof(jjconvert))
jj = String(jjconvert)
console.log(typeof(jj))

//Activity 1 - convert to remaining datatypes

let boolConvert = Number(scoreforBool)
console.log(boolConvert) // true converts to 1 and false converts to 0
console.log(typeof(boolConvert))
let nullConvert = Number(scoreforNull)
console.log(nullConvert) // null converts to 0
console.log(typeof(nullConvert))
let undefinedConvert = Number(scoreForUndefined)
console.log(undefinedConvert) // undefined converts to NAN
console.log(typeof(undefinedConvert))
let boolToString = String(scoreforBool)
console.log(boolToString)
console.log(typeof(boolToString))
let nullToString = String(scoreforNull) 
console.log(nullToString)
console.log(typeof(nullToString))
let undefinedToString = String(scoreForUndefined)
console.log(undefinedToString)
console.log(typeof(undefinedToString))