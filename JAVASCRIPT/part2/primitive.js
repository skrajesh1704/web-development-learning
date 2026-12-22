/*
  =========================================================
  PRIMITIVE DATA TYPES IN JAVASCRIPT
  =========================================================
  There are 7 primitive data types in JavaScript:
    1. Number    2. String    3. Boolean    4. Undefined
    5. Null      6. Symbol    7. BigInt

  Key traits:
  - Stored directly by VALUE (not by reference).
  - Immutable: their underlying value cannot be altered in place.
  - Have no methods of their own (JS temporarily auto-boxes them
    into wrapper objects when you call methods like .toFixed()).
  =========================================================
*/

// 1. NUMBER (integers, decimals, Infinity, NaN)
let balance = 120;
let anotherBalance = new Number(120); // Wrapper Object (avoid in practice!)

console.log("balance:", balance, "| typeof:", typeof balance);               // "number"
console.log("anotherBalance:", anotherBalance, "| typeof:", typeof anotherBalance); // "object"
console.log("balance == anotherBalance:", balance == anotherBalance);   // true (loose)
console.log("balance === anotherBalance:", balance === anotherBalance); // false (number vs object)

// Special numeric values (both still have typeof === "number")
let notANumber = Number("abc"); // NaN
let huge = 1 / 0;               // Infinity
console.log("NaN:", notANumber, "| Infinity:", huge);
