/*
  =========================================================
  JAVASCRIPT LOOPS (while, do...while, for, for...of, for...in)
  =========================================================
*/

// 1. while loop: sums numbers from 1 to 5
let sum = 0;
let i = 1;
while (i <= 5) {
  sum += i;
  i++;
}
console.log("Sum (1..5):", sum); // 15

// 2. do...while loop: always runs at least ONCE before checking the condition
let count = 3;
do {
  console.log("Countdown:", count);
  count--;
} while (count > 0);

// 3. for loop with break & continue
const teas = ["green tea", "black tea", "chai", "oolong tea"];
const selectedTeas = [];

for (let index = 0; index < teas.length; index++) {
  if (teas[index] === "chai") {
    break; // Stop the loop completely when "chai" is reached
  }
  selectedTeas.push(teas[index]);
}
console.log("Before chai (break):", selectedTeas);

// 4. for...of loop: iterates directly over array values (with continue)
const skippedChai = [];
for (const tea of teas) {
  if (tea === "chai") {
    continue; // Skip "chai" and move to the next item
  }
  skippedChai.push(tea);
}
console.log("Without chai (continue):", skippedChai);

// 5. for...in loop: iterates over object keys
const cityPopulations = {
  London: 8900000,
  Tokyo: 14000000,
  Paris: 2100000,
};

for (const city in cityPopulations) {
  console.log(`${city}: ${cityPopulations[city]}`);
}
