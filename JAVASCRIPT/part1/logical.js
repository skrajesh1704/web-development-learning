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

// 4. Short-Circuiting (&& and || return the actual deciding value, not just true/false)
let defaultUsername = "" || "GuestUser"; // || returns first truthy value -> "GuestUser"
let welcomeMsg = isLoggedIn && "Welcome back!"; // && returns last value if all truthy
console.log("Short-circuit ||:", defaultUsername);
console.log("Short-circuit &&:", welcomeMsg);

// 5. Nullish Coalescing (??): falls back ONLY on null or undefined (keeps 0 or "")
let itemsInCart = 0;
console.log("itemsInCart || 5:", itemsInCart || 5); // 5 (0 is falsy)
console.log("itemsInCart ?? 5:", itemsInCart ?? 5); // 0 (0 is not null/undefined)
