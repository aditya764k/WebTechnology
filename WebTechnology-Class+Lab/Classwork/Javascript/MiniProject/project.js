// 1. Define the possible hex characters
const hexChars = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

// 2. Select DOM elements
const btn = document.getElementById("gen-btn");
const colorText = document.getElementById("color-text");
const body = document.body;

// 3. Add Event Listener
btn.addEventListener("click", function() {
    let hexColor = "#";
    
    // Loop 6 times to generate a random Hex code
    for (let i = 0; i < 6; i++) {
        hexColor += hexChars[getRandomNumber()];
    }

    // Update the DOM
    colorText.textContent = hexColor;        // Change the text
    body.style.backgroundColor = hexColor;   // Change the actual CSS style
});

function getRandomNumber() {
    return Math.floor(Math.random() * hexChars.length);
}