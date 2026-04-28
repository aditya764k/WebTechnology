// 1. CREATE
let now = new Date();           // Current date and time
let specific = new Date(2026, 0, 1); // Jan 1, 2026 (Note: Jan is 0)

// 2. EXTRACT (Getters)
console.log(now.getFullYear()); // 2026
console.log(now.getMonth());    // 1 (February)
console.log(now.getDate());     // 23 (The day of the month)

// 3. FORMAT (Readable Strings)
console.log(now.toDateString());   // "Mon Feb 23 2026"
console.log(now.toLocaleTimeString()); // "1:09:31 PM" (based on your location)

// 4. TIMESTAMPS (The "Computer" version of time)
console.log(now.getTime());     // Big number like 1740316171000