const express = require('express')
const app = express();

app.get('/greetings/:username', (req, res) => {
    const username = req.params.username;
    res.send(`<h1>Greetings, ${username}! How are you today?</h1>`);
    
});
 


// /2. Rolling the Dice
// Task: Set up a route to handle URLs following the pattern /roll/<number-parameter>.

// Examples: Matches routes like /roll/6 or /roll/20.

// Validation: If the parameter is not a number, respond with “You must specify a number.” F
// or instance, /roll/potato should trigger this response.

// Functionality: If a valid number is provided, 
// respond with a random whole number between 0 and the given number. 
// For example, a request to /roll/16 might respond with “You rolled a 14.”

app.get('/roll/:number', (req, res) => { 
    const number = parseInt(req.params.number);
    // {You must specify a number};
    if (isNaN(number)) 
        return res.send('You must specify a number');
    const result = Math.floor(Math.random()) * (number+1);
    
    res.send(`You rolled a ${result}`)
    });

  //test, 23..returned "you rolled a 23''"

// 3. Task: Create a route for URLs like /collectibles/
// <index-parameter>.

// Examples: Matches routes such as /collectibles/2 or
//  /collectibles/0.

// Data Array:

// Copy
//   const collectibles = [
//     { name: 'shiny ball', price: 5.95 },
//     { name: 'autographed picture of a dog', price: 10 },
//     { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
//   ];
// Validation: If the index does not correspond to an item in 
// the array, respond with “This item is not yet in stock. 
// Check back soon!”

// Response: Should describe the item at the given index, like 
// “So, you want the shiny ball? For 5.95, it can be yours!” 
// Include both the name and price properties.


const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

  app.get('/collectibles/:name/:price', (req, res) => {
    const { name, price } = req.params;
    console.log('Adding new collectible', name, price); 

    const newCollectible = { name: name, price: parseFloat(price) };
    collectibles.push(newCollectible);

    res.send(`<h1>Added ${name} for $${price}</h1>`);
});



// 4. Filter Shoes by Query Parameters
// Use the following array of shoes in this challenge:

// Copy
  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];
// Task: Create a route /shoes that filters the list of shoes based on
//  query parameters.

// Query Parameters:

// min-price: Excludes shoes below this price.
// max-price: Excludes shoes above this price.
// type: Shows only shoes of the specified type.
// No parameters: Responds with the full list of shoes.



// Define routes here (we'll add them soon)

// Listen for requests on port 3000 app.

app.get('/shoes', (req, res) => {

    const minPrice = parseFloat(req.query['min-price']);
    const maxPrice = parseFloat(req.query['max-price']);
    const name = req.query.name;
    const price = req.query.price;
    const type = req.query.type;
   
    let filteredShoes = shoes;

   if (!isNaN(minPrice)) {
    filteredShoes = filteredShoes.filter(shoe => shoe.price >= minPrice);
   }
   if (!isNaN(maxPrice)) {
    filteredShoes = filteredShoes.filter(shoe => shoe.price <= maxPrice);
   }
     if (type) {
    filteredShoes = filteredShoes.filter(shoe => shoe.type === type);
     }
     if (filteredShoes.length === 0) {
        return res.send("No shoes found that match your filters.");
     }
     res.json(filteredShoes);
     console.log('Adding shoe choice', name, type, price);

    
    });    





app.listen(3000, () => {
    console.log('listening on port3000');

})
//test for http://localhost:3000/shoes?name=Cindy&type=boot&price=100
//returns "Hello, I see you chose: "
