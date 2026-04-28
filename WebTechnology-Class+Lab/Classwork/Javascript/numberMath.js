
let balance = 123.4567;

console.log(balance.toFixed(2));     // "123.46" (Common for price/money)
console.log(balance.toPrecision(3)); // "123" (Total digits allowed)
console.log(balance.toLocaleString());// "123.457" (Adds commas based on location)

// --- 2. MATH METHODS (Logic) ---
console.log(Math.round(4.6)); // 5 (Standard rounding)
console.log(Math.ceil(4.1));  // 5 (Always rounds UP)
console.log(Math.floor(4.9)); // 4 (Always rounds DOWN)
console.log(Math.abs(-5));    // 5 (Turns negative to positive)

// --- 3. MATH.RANDOM() ---
// Formula for a random number between 1 and 10:
let randomNum = Math.floor(Math.random() * 10) + 1;
console.log("Random 1-10:", randomNum);