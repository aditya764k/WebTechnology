fetch('https://api.example.com/data') // 1. Initiates HTTP request, returns a Promise
  .then(response => response.json())  // 2. Waits for response, parses the body as JSON
  .then(data => console.log(data))    // 3. Handles the final JavaScript object
  .catch(error => console.error(error)); // 4. Catches any network errors


async function fetchUsers() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();
    
    // Show only the first 5 results
    const firstFive = users.slice(0, 5);
    
    // Display in HTML list
    const ul = document.getElementById('user-list');
    firstFive.forEach(user => {
        const li = document.createElement('li');
        li.textContent = user.name;
        ul.appendChild(li);
    });
  } catch (error) {
    console.log("Error fetching data", error);
  }
}


const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        const success = true; // Change to false to test rejection
        if (success) resolve("Successfully resolved after 3 seconds!");
        else reject("Failed after 3 seconds.");
    }, 3000);
});