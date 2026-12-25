/*
  =========================================================
  JAVASCRIPT ARITHMETIC & INCREMENT/DECREMENT OPERATORS
  =========================================================
*/

// Using variables in an arithmetic expression
let score = 102;
let bonus = 25;
let totalScore = score + bonus;
console.log("Total Score (102 + 25):", totalScore);

// Basic Arithmetic Operators
let addition = 4 + 5; // Addition: 9
let subtraction = 9 - 3; // Subtraction: 6
let multiplication = 3 * 5; // Multiplication: 15
let division = 8 / 2; // Division: 4
let remainder = 9 % 2; // Modulus (remainder after division): 1
let exponent = 2 ** 3; // Exponentiation (2 raised to power 3): 8

console.log("Addition (4 + 5):", addition);
console.log("Subtraction (9 - 3):", subtraction);
console.log("Multiplication (3 * 5):", multiplication);
console.log("Division (8 / 2):", division);
console.log("Remainder (9 % 2):", remainder);
console.log("Exponent (2 ** 3):", exponent);

// Increment (++) adds 1 to the variable
let myScore = 110;
myScore++;
console.log("myScore after myScore++:", myScore);

// Decrement (--) subtracts 1 from the variable
let credits = 56;
credits--;
console.log("credits after credits--:", credits);

// Comparison Operation

let num1 = 3;
let num2 = 3;
let num3 = 6;

console.log(num1 == num2);
console.log(num1 != num3);
console.log(num1 > num3);
console.log(num1 < num3);

// Strict equality (=== / !==) checks BOTH value and type (always prefer over ==)
console.log("'3' == 3:", "3" == 3);     // true  (loose: coerces string to number)
console.log("'3' === 3:", "3" === 3);   // false (strict: string !== number)
console.log("'3' !== 3:", "3" !== 3);   // true
console.log("num1 >= num2:", num1 >= num2); // true

// Prefix (++x) increments BEFORE returning; Postfix (x++) returns BEFORE incrementing
let counter = 5;
console.log("Postfix counter++:", counter++); // prints 5, counter becomes 6
console.log("Prefix ++counter:", ++counter);  // counter becomes 7, prints 7
