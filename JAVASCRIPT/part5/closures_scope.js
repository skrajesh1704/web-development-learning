/*
  =========================================================
  SCOPE, CLOSURES & "this" IN JAVASCRIPT (Part 5)
  =========================================================
*/

// 1. Lexical Scope: inner functions can access variables from outer functions
function outer() {
  const secret = "JS Closure";
  function inner() {
    return `Accessed from inner: ${secret}`;
  }
  return inner();
}
console.log(outer());

// 2. Closure: a function remembers its outer variables even after outer() finishes
function createCounter() {
  let count = 0; // Private state preserved inside the closure
  return {
    increment() {
      count++;
      return count;
    },
    getCount() {
      return count;
    },
  };
}

const counter = createCounter();
console.log("Counter 1:", counter.increment()); // 1
console.log("Counter 2:", counter.increment()); // 2
console.log("Current count:", counter.getCount()); // 2

// 3. "this" in Object Methods
const developer = {
  name: "RJ",
  introduce() {
    return `Hi, I am ${this.name}`;
  },
};
console.log(developer.introduce());
