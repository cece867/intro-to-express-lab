const express = require('express')
const app = express();

app.get('/greetings/:username', (req, res) => {
    const username = req.params.username;
    console.log(req.params)
    res.send(`Greetings, ${username}!`);
    
});
 
// Task: Set up a route to handle URLs following the pattern /roll/<number-parameter>.
app.get(`/roll/:number`, (req, res) => {
    const roll = number(req.params.number),
    console.log(roll.number+1)
    
    res.send(`You rolled a ${result}`);
});

// Examples: Matches routes like /roll/6 or /roll/20.

// Validation: If the parameter is not a number, 
// respond with “You must specify a number.” For instance, /roll/potato should trigger this response.

// Functionality: If a valid number is provided, 
// respond with a random whole number between 0 and the given number. 
// For example, a request to /roll/16 might respond with “You rolled a 14.”






// 3. Task: Create a route for URLs like /collectibles/<index-parameter>.

// Examples: Matches routes such as /collectibles/2 or /collectibles/0.

// Data Array:

// Copy
//   const collectibles = [
//     { name: 'shiny ball', price: 5.95 },
//     { name: 'autographed picture of a dog', price: 10 },
//     { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
//   ];
// Validation: If the index does not correspond to an item in the array, 
// respond with “This item is not yet in stock. Check back soon!”

// Response: Should describe the item at the given index, like 
// “So, you want the shiny ball? For 5.95, it can be yours!” 
// Include both the name and price properties.





// 4. Filter Shoes by Query Parameters
// Use the following array of shoes in this challenge:

// Copy
//   const shoes = [
//       { name: "Birkenstocks", price: 50, type: "sandal" },
//       { name: "Air Jordans", price: 500, type: "sneaker" },
//       { name: "Air Mahomeses", price: 501, type: "sneaker" },
//       { name: "Utility Boots", price: 20, type: "boot" },
//       { name: "Velcro Sandals", price: 15, type: "sandal" },
//       { name: "Jet Boots", price: 1000, type: "boot" },
//       { name: "Fifty-Inch Heels", price: 175, type: "heel" }
//   ];
// Task: Create a route /shoes that filters the list of shoes based on query parameters.

// Query Parameters:

// min-price: Excludes shoes below this price.
// max-price: Excludes shoes above this price.
// type: Shows only shoes of the specified type.
// No parameters: Responds with the full list of shoes.





app.listen(3000, () => {
    console.log('listening on port3000');

})

