/*
  =========================================================
  PART A: NON-PRIMITIVE (REFERENCE) DATA TYPES
  =========================================================
  Non-primitive values are Objects (Objects, Arrays, Functions, Dates, etc.).
  Key traits:
  - Stored and copied by REFERENCE (memory address), not by value.
  - Mutable: their contents can change even when declared with "const".
  - Two separate objects with identical contents are NOT equal ({} !== {}).
*/

// 1. OBJECTS (key-value pairs)
const user = {
  firstName: "RJ",
  isLoggedIn: true,
};

// Dot notation and bracket notation
user.firstName = "Mr. R"; // Allowed even with const (mutating property)
user.lastName = "Dev";    // Adding a new property
console.log("Object:", user, "| typeof:", typeof user);

// Built-in object example (Date)
const today = new Date();
console.log("Today's date:", today.toDateString(), "| typeof:", typeof today);

// 2. ARRAYS (ordered list of values; typeof array === "object")
const heroes = ["Spider-Man", "Iron Man", true, 42];
console.log("First hero:", heroes[0], "| Array.isArray:", Array.isArray(heroes));

// 3. REFERENCE BEHAVIOR (copying shares the same memory reference)
const objA = { score: 10 };
const objB = objA; // Copies the reference, NOT a new object!
objB.score = 99;   // Modifies objA too!
console.log("objA.score:", objA.score, "| objB.score:", objB.score); // 99 | 99

// Comparing objects checks reference equality, not content equality
console.log("{ a: 1 } === { a: 1 }:", { a: 1 } === { a: 1 }); // false
console.log("objA === objB:", objA === objB);                 // true

// 4. FUNCTIONS (callable objects)
function greet(name) {
  return `Hello, ${name}!`;
}
console.log("Function call:", greet("RJ"), "| typeof:", typeof greet);
