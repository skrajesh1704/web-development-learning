/*
  =========================================================
  JAVASCRIPT BASICS (IN SHORT)
  =========================================================
  - What it is: A high-level, dynamically typed, single-threaded language
    that adds interactivity to web pages and powers servers/apps.
  - History: Created in 1995 by Brendan Eich at Netscape (in 10 days);
    standardized as ECMAScript (ES6 / ES2015 brought modern syntax).
  - V8 Engine: Google's open-source C++ engine (used in Chrome & Node.js)
    that compiles JS directly into fast machine code using JIT (Just-In-Time).
  - Runtime: Browsers provide DOM/Web APIs; Node.js provides file/network APIs.
  =========================================================

  V8 EXECUTION PIPELINE DIAGRAM:
  +-----------+    +--------+    +----------+    +--------------+    +--------------+
  | JS Source | -> | Parser | -> | Bytecode | -> | JIT Compiler | -> | Machine Code |
  +-----------+    +--------+    +----------+    +--------------+    +--------------+
                        |             |                                     |
                      (AST)      (Ignition)                                 v
                                      ^                             +----------------+
                                      |______(Deoptimize if needed)_| Code Execution |
                                                                    +----------------+
*/

// Prints a message to the browser DevTools console or terminal (Node.js)
console.log("hello world!");
