/*
  =========================================================
  JAVASCRIPT FUNCTIONS (Part 5)
  =========================================================
*/

// 1. Function Declaration (hoisted — can be called before its definition)
function makeTea(typeOfTea) {
  return `Making ${typeOfTea}`;
}
console.log(makeTea("lemon tea"));

// 2. Function Expression (stored in a variable; NOT hoisted)
const calculateTotal = function (price, quantity = 1) {
  return price * quantity;
};
console.log("Total (default qty 1):", calculateTotal(49));
console.log("Total (qty 3):", calculateTotal(49, 3));

// 3. Arrow Function (concise syntax; implicit return for single expressions)
const greet = (name) => `Hello, ${name}!`;
console.log(greet("RJ"));

// 4. Rest Parameters (...items): collects any number of arguments into an array
function orderSummary(customer, ...items) {
  return `${customer} ordered: ${items.join(", ")}`;
}
console.log(orderSummary("Alex", "chai", "samosa", "biscuit"));

// 5. Higher-Order Function: takes a function as an argument or returns one
function processTeaOrder(teaFunction) {
  return teaFunction("earl grey");
}
console.log("Higher-order:", processTeaOrder(makeTea));
