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
user.lastName = "Dev"; // Adding a new property
console.log("Object:", user, "| typeof:", typeof user);

// Built-in object example (Date)
const today = new Date();
console.log("Today's date:", today.toDateString(), "| typeof:", typeof today);

// 2. ARRAYS (ordered list of values; typeof array === "object")
const heroes = ["Spider-Man", "Iron Man", true, 42];
console.log(
  "First hero:",
  heroes[0],
  "| Array.isArray:",
  Array.isArray(heroes),
);

// 3. REFERENCE BEHAVIOR (copying shares the same memory reference)
const objA = { score: 10 };
const objB = objA; // Copies the reference, NOT a new object!
objB.score = 99; // Modifies objA too!
console.log("objA.score:", objA.score, "| objB.score:", objB.score); // 99 | 99

// Comparing objects checks reference equality, not content equality
const obj1 = { a: 1 };
const obj2 = { a: 1 };
console.log("obj1 === obj2:", obj1 === obj2); // false (different references)
console.log("objA === objB:", objA === objB); // true (same reference)

// 4. FUNCTIONS (callable objects)
function greet(name) {
  return `Hello, ${name}!`;
}
console.log("Function call:", greet("RJ"), "| typeof:", typeof greet);

/*
  =========================================================
  PART B: TYPE CONVERSION (IMPLICIT COERCION VS EXPLICIT)
  =========================================================
*/

// 1. Implicit Type Coercion (JS converts types automatically)
console.log('"1" + 1:', "1" + 1); // "11" (+ with a string concatenates)
console.log('"5" - 2:', "5" - 2); // 3    (- converts string to number)
console.log("true + 1:", true + 1); // 2    (true -> 1, false -> 0)

// 2. Explicit Type Conversion (recommended for clarity)
let isValue = "2abc";
console.log("Number('2abc'):", Number(isValue)); // NaN
console.log("typeof NaN:", typeof Number(isValue)); // "number"
console.log("Number.isNaN(Number('2abc')):", Number.isNaN(Number(isValue))); // true

console.log("Number('42'):", Number("42")); // 42
console.log("parseInt('42px'):", parseInt("42px", 10)); // 42
console.log("String(123):", String(123)); // "123"

// Boolean conversion & Truthy / Falsy values
// Falsy values in JS: false, 0, -0, 0n, "", null, undefined, NaN
console.log("Boolean(1):", Boolean(1)); // true
console.log("Boolean(0):", Boolean(0)); // false
console.log("Boolean(''):", Boolean("")); // false
console.log("Boolean('hello'):", Boolean("hello")); // true
console.log("Number(null):", Number(null)); // 0
console.log("Number(undefined):", Number(undefined)); // NaN

// 3. SHALLOW COPY VS DEEP COPY
// Spread ({ ...obj }) copies top-level properties, but nested objects still share references!
const originalProfile = { name: "RJ", social: { twitter: "@rj" } };
const shallowCopy = { ...originalProfile };
shallowCopy.social.twitter = "@rj_dev"; // Also mutates originalProfile.social!
console.log("Shallow copy affected original:", originalProfile.social.twitter);

// structuredClone() creates a true deep copy with independent nested objects
const deepCopy = structuredClone(originalProfile);
deepCopy.social.twitter = "@deep_only";
console.log("Deep copy original:", originalProfile.social.twitter, "| deepCopy:", deepCopy.social.twitter);

// 4. OBJECT INSPECTION & JSON CONVERSION
const settings = { theme: "dark", fontSize: 16 };
console.log("Object.keys:", Object.keys(settings));       // ["theme", "fontSize"]
console.log("Object.values:", Object.values(settings));   // ["dark", 16]
console.log("Object.entries:", Object.entries(settings)); // [["theme", "dark"], ["fontSize", 16]]

// Converting Objects <-> JSON strings (common for APIs and localStorage)
const jsonStr = JSON.stringify(settings);
const parsedObj = JSON.parse(jsonStr);
console.log("JSON string:", jsonStr, "| typeof:", typeof jsonStr);
console.log("Parsed object:", parsedObj, "| typeof:", typeof parsedObj);
