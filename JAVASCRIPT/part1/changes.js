/*
  =========================================================
  MUTABILITY & REASSIGNMENT: let vs const (changes.js)
  =========================================================
*/

// 1. "let" allows reassignment to a new value
let gameName = "spider-man";
gameName = "gta-VI";
console.log("let reassigned gameName:", gameName);

// 2. "const" prevents reassigning the variable binding itself
const userName = "RJ Dev";

// Attempting to reassign a const variable throws a TypeError at runtime:
try {
  userName = "Test Dev";
} catch (error) {
  console.log("const reassignment error:", error.name, "-", error.message);
}

console.log("const userName remains:", userName);

// 3. "const" with Objects & Arrays:
//    The binding is constant, NOT the contents inside!
//    You CAN mutate properties/elements, but CANNOT reassign the variable.
const player = { name: "Alex", level: 1 };
player.level = 2; // Allowed: modifying a property on the same object
console.log("Mutated const object:", player);

const scores = [10, 20];
scores.push(30); // Allowed: modifying the array in place
console.log("Mutated const array:", scores);
// scores = [99]; // Not allowed -> TypeError: Assignment to constant variable
