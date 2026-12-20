/*
  =========================================================
  JAVASCRIPT DATA TYPES
  1. Primitive (stored by value): String, Number, Boolean, BigInt, Undefined, Null, Symbol
  2. Non-Primitive / Reference (stored by reference): Object (Objects, Arrays, Functions)
  =========================================================
*/

// 1. Number (integers and decimals)
// var score = 101; (var is older function-scoped; prefer let / const)
let score = 101;
let price = 49.99;
console.log("Number:", score, price, "| typeof:", typeof score);

// 2. String (text inside "", '', or `` template literals)
let name = "RJ Dev";
let greeting = `Hello, ${name}!`;
console.log("String:", greeting, "| typeof:", typeof name);

// 3. Boolean (true or false)
let isLoggedIn = false;
let hasAccess = true;
console.log("Boolean:", isLoggedIn, hasAccess, "| typeof:", typeof isLoggedIn);

// 4. BigInt (integers larger than Number.MAX_SAFE_INTEGER, ending with 'n')
let bigNumber = 900719925474099112345n;
console.log("BigInt:", bigNumber, "| typeof:", typeof bigNumber);

// 5. Undefined (variable declared but not assigned a value yet)
let userEmail;
console.log("Undefined:", userEmail, "| typeof:", typeof userEmail);

// 6. Null (intentional absence of any value)
// Note: typeof null === "object" is a famous legacy JS quirk!
let emptyValue = null;
console.log("Null:", emptyValue, "| typeof:", typeof emptyValue);

// 7. Symbol (guaranteed unique identifier, often used as object keys)
let id1 = Symbol("id");
let id2 = Symbol("id");
console.log("Symbol:", id1, "| id1 === id2:", id1 === id2, "| typeof:", typeof id1);

// 8. Object (key-value pairs, arrays, and functions)
let teaTypes = ["lemon tea", "orange tea", "oolong tea"]; // Array (subtype of object)
let user = { firstname: "RJ", lastname: "Dev" };         // Plain Object
let getScore = score;                                     // Copies primitive value (101)

console.log("Array:", teaTypes, "| typeof:", typeof teaTypes);
console.log("Object:", user, "| typeof:", typeof user);
console.log("Copied primitive getScore:", getScore);
