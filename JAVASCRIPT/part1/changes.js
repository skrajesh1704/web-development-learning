/*
  =========================================================
  MUTABILITY & REASSIGNMENT: let vs const (changes.js)
  =========================================================
*/

// 1. "let" allows reassignment to a new value
let gameName = "spider-man";
gameName = "gta-VI";
console.log("let reassigned gameName:", gameName);

// 2. "const" prevents reassigning the variable binding itself
const userName = "RJ Dev";

// Attempting to reassign a const variable throws a TypeError at runtime:
try {
  userName = "Test Dev";
} catch (error) {
  console.log("const reassignment error:", error.name, "-", error.message);
}

console.log("const userName remains:", userName);
