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

// 4. STRING (text in "", '', or `` template literals)
let myString = "hello";
let myStringOne = "Hola";
let username = "RJ";

let oldGreet = myString + " " + username;       // String concatenation
let greetMessage = `Hello ${username}!`;        // Template literal (interpolation)
let demoOne = `Value is ${2 * 2}`;              // Evaluates expressions inside ${}
console.log("oldGreet:", oldGreet);
console.log("greetMessage:", greetMessage, "|", demoOne);

// 5. SYMBOL (always unique, even with the same description)
let sm1 = Symbol("rj");
let sm2 = Symbol("rj");
console.log("sm1 === sm2:", sm1 === sm2, "| typeof:", typeof sm1); // false, "symbol"

// 6. BIGINT (arbitrary-precision integers ending with 'n')
let bigIntValue = 900719925474099199n;
console.log("BigInt:", bigIntValue, "| typeof:", typeof bigIntValue);

// 7. IMMUTABILITY & COPY BY VALUE
// Primitives are copied by value: changing the copy never affects the original.
let originalScore = 50;
let copiedScore = originalScore;
copiedScore = 99;
console.log("originalScore:", originalScore, "| copiedScore:", copiedScore); // 50 | 99

// String characters cannot be mutated in place; methods return a brand new string.
let word = "hello";
word[0] = "H"; // Silently ignored (or TypeError in strict mode)
let upperWord = word.toUpperCase();
console.log("word (unchanged):", word, "| upperWord (new string):", upperWord);

// 8. NUMBER PRECISION & NULLISH COALESCING (??)
// Floating-point math can have tiny rounding errors (IEEE 754)
console.log("0.1 + 0.2:", 0.1 + 0.2);
console.log("(0.1 + 0.2).toFixed(2):", (0.1 + 0.2).toFixed(2));
console.log("Number.isInteger(42):", Number.isInteger(42));

// Nullish coalescing (??) falls back ONLY for null or undefined (keeps 0 and "")
let count = 0;
console.log("count || 10:", count || 10); // 10 (0 is falsy)
console.log("count ?? 10:", count ?? 10); // 0  (0 is not null/undefined)

// 9. GLOBAL SYMBOL REGISTRY & AUTO-BOXING
// Symbol.for(key) reuses the same symbol from the global registry
const globalSymA = Symbol.for("app.token");
const globalSymB = Symbol.for("app.token");
console.log("globalSymA === globalSymB:", globalSymA === globalSymB); // true

// Auto-boxing: JS temporarily wraps a primitive to run methods like .trim() / .toFixed()
const rawTitle = "  javascript  ";
console.log("Trimmed string:", rawTitle.trim(), "| length:", rawTitle.trim().length);

// 10. USEFUL STRING METHODS (returns new strings, original stays unchanged)
const phrase = "Learn Modern JavaScript";
console.log("includes('Modern'):", phrase.includes("Modern"));     // true
console.log("startsWith('Learn'):", phrase.startsWith("Learn"));   // true
console.log("slice(6, 12):", phrase.slice(6, 12));                 // "Modern"
console.log("replace:", phrase.replace("Modern", "Core"));         // "Learn Core JavaScript"
console.log("split(' '):", phrase.split(" "));                     // ["Learn", "Modern", "JavaScript"]
