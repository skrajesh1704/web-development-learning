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

// 2. BOOLEAN (true / false)
let isActive = true;
let isReallyActive = new Boolean(true); // Wrapper object — avoid!
console.log("Boolean:", isActive, "| typeof:", typeof isActive);
console.log("Wrapper Boolean typeof:", typeof isReallyActive);

// 3. NULL & UNDEFINED
// - undefined: declared but not yet assigned a value
// - null: intentional absence of value ("empty on purpose")
let firstname;
let lastname = null;

console.log("firstname (undefined):", firstname, "| typeof:", typeof firstname); // "undefined"
console.log("lastname (null):", lastname, "| typeof:", typeof lastname);          // "object" (legacy JS bug)
console.log("null == undefined:", null == undefined);   // true
console.log("null === undefined:", null === undefined); // false
