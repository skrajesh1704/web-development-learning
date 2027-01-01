/*
  =========================================================
  COMMON ARRAY METHODS IN JAVASCRIPT
  =========================================================
*/

const orders = ["green tea", "black tea"];

// 1. Adding & removing elements
orders.push("chai");        // Adds to the END -> ["green tea", "black tea", "chai"]
orders.unshift("espresso"); // Adds to the START -> ["espresso", "green tea", "black tea", "chai"]
console.log("After push & unshift:", orders);

const lastOrder = orders.pop();    // Removes from END
const firstOrder = orders.shift(); // Removes from START
console.log("Popped:", lastOrder, "| Shifted:", firstOrder, "| Remaining:", orders);

// 2. Searching: includes() and indexOf()
console.log("Has green tea?", orders.includes("green tea")); // true
console.log("Index of black tea:", orders.indexOf("black tea")); // 1

// 3. Merging arrays with spread (...) without mutating originals
const europeanCities = ["Paris", "Rome"];
const asianCities = ["Tokyo", "Bangkok"];
const worldCities = [...europeanCities, ...asianCities];
console.log("Merged cities:", worldCities);

// 4. Higher-order array methods: map, filter, reduce
const prices = [10, 25, 40, 15];

const discounted = prices.map((price) => price * 0.9);       // 10% off each
const expensive = prices.filter((price) => price >= 20);     // Only >= 20
const total = prices.reduce((acc, price) => acc + price, 0); // Sum of all prices

console.log("Discounted (map):", discounted);
console.log("Expensive (filter):", expensive);
console.log("Total (reduce):", total);
