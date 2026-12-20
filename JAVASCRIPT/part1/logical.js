/*
  =========================================================
  JAVASCRIPT LOGICAL OPERATORS
  - && (AND)     -> returns true ONLY if both sides are true
  - || (OR)      -> returns true if AT LEAST ONE side is true
  - !  (NOT)     -> reverses (negates) a boolean value (true <-> false)
  =========================================================
*/

// 1. Logical AND (&&): both conditions must be true
let isLoggedIn = true;
let isPaid = false;

// false because isPaid is false (user is logged in, but hasn't paid)
console.log("isLoggedIn && isPaid:", isLoggedIn && isPaid);

// 2. Logical OR (||): at least one condition must be true
let isEmailUser = true;
let isGoogleUser = false;

// true because isEmailUser is true
console.log("isEmailUser || isGoogleUser:", isEmailUser || isGoogleUser);

// 3. Logical NOT (!): flips true to false and false to true
let isGuest = !isLoggedIn; // !true -> false
let needsPayment = !isPaid; // !false -> true

console.log("!isLoggedIn (isGuest):", isGuest);
console.log("!isPaid (needsPayment):", needsPayment);
