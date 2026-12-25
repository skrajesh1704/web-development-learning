/*
  =========================================================
  OPERATOR PRECEDENCE & BEST PRACTICES
  =========================================================
  Precedence order (highest -> lowest):
    1. ()           Grouping (Parentheses)
    2. **           Exponentiation (right-to-left)
    3. *, /, %      Multiplication, Division, Remainder (left-to-right)
    4. +, -         Addition, Subtraction (left-to-right)
    5. &&, ||       Logical AND (higher) before Logical OR (lower)
    6. =            Assignment (lowest)
*/

// Evaluated as: (2 * 3) + 2 - 1 -> 6 + 2 - 1 -> 7
let score = 2 * 3 + 2 - 1;
console.log("Without parentheses (2 * 3 + 2 - 1):", score);

// BEST PRACTICE: Always use explicit parentheses () to make intent obvious
// instead of forcing readers to memorize precedence rules.
let clearScore = (2 * 3) + 2 - 1;
let differentOrder = 2 * (3 + 2) - 1; // (3 + 2) runs first -> 2 * 5 - 1 -> 9

console.log("Best practice with ():", clearScore);
console.log("Changed grouping 2 * (3 + 2) - 1:", differentOrder);

// Logical AND (&&) has higher precedence than Logical OR (||)
// Evaluated as: true || (false && false) -> true || false -> true
let logicResult = true || (false && false);
console.log("true || (false && false):", logicResult);

// Ternary operator (? :) has very low precedence — wrap conditions in () when needed
let points = 85;
let badge = points >= 80 ? "Gold" : "Silver";
console.log("Badge:", badge);
