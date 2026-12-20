/*
  =========================================================
  JAVASCRIPT ASSIGNMENT OPERATORS
  Assign or update a variable's value in shorthand form.
  =========================================================
*/

// Simple assignment (=): evaluates the right side (10 + 11) and stores it in score
let score = 10 + 11;
console.log("score (=):", score);

// Addition assignment (+=): num1 = num1 + 5
let num1 = 10;
num1 += 5;
console.log("num1 after += 5:", num1); // 15

// Subtraction assignment (-=): num1 = num1 - 3
num1 -= 3;
console.log("num1 after -= 3:", num1); // 12

// Multiplication assignment (*=): num1 = num1 * 2
num1 *= 2;
console.log("num1 after *= 2:", num1); // 24

// Division assignment (/=): num1 = num1 / 4
num1 /= 4;
console.log("num1 after /= 4:", num1); // 6

// Remainder assignment (%=): num1 = num1 % 4
num1 %= 4;
console.log("num1 after %= 4:", num1); // 2

// Exponentiation assignment (**=): num1 = num1 ** 3
num1 **= 3;
console.log("num1 after **= 3:", num1); // 8
