//Checking if a number is greater than another number:
let num1 = 1;
let num2 = 8;

console.log("I am regular upper code");

if (num1 > num2) {
  console.log("num 1 is greater than num 2 ");
}

console.log("I am regular bottom code");

//Checking if a string is equal to another string:
let username = "chai";
let anotherUsername = "chai";

if (username == anotherUsername) {
  console.log("Pick another username!");
} else {
  console.log("You can pick this username");
}

// Checking if a variable is a number or not:
let score = 44;

if (typeof score === "number") {
  console.log("Yep, this is a number");
} else {
  console.log("No, that is not a number");
}

// Checking if a boolean value is true or false:
let isTeaReady = false;

if (isTeaReady) {
  console.log("Tea is Ready!");
} else {
  console.log("Tea is NOT ready");
}

// Checking if an array is empty or not:
let items = ["item1"];
console.log("Array length:", items.length);

if (items.length === 0) {
  console.log("Array is empty");
} else {
  console.log("Array is NOT empty");
}

// Multi-branch grading with if / else if / else:
let marks = 82;
if (marks >= 90) {
  console.log("Grade: A");
} else if (marks >= 75) {
  console.log("Grade: B");
} else {
  console.log("Grade: C");
}

// Switch statement (best when comparing one value against exact cases):
let day = "Monday";
switch (day) {
  case "Monday":
    console.log("Start of the work week!");
    break;
  case "Friday":
    console.log("Almost weekend!");
    break;
  default:
    console.log("Regular day");
}

// Ternary operator (? :) — concise one-line if/else:
let age = 20;
let access = age >= 18 ? "Allowed" : "Denied";
console.log("Access:", access);

// Truthy vs Falsy check (empty string "" is falsy):
let inputName = "";
if (inputName) {
  console.log("Hello,", inputName);
} else {
  console.log("Name is required (falsy empty string)");
}

// Guard Clause (early return): keeps functions flat instead of nesting if/else
function checkOrder(tea) {
  if (!tea) {
    return "No tea selected";
  }
  return `Preparing ${tea}`;
}
console.log(checkOrder(""));
console.log(checkOrder("masala chai"));

// Optional Chaining (?.) safely checks nested properties without crashing
const customer = { name: "Alex", address: null };
if (customer?.address?.city) {
  console.log("City:", customer.address.city);
} else {
  console.log("City not provided (safe check with ?.)");
}
