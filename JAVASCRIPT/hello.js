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

  - Parser: Reads JS source and builds an AST (Abstract Syntax Tree); checks syntax.
  - Bytecode: V8's Ignition interpreter turns the AST into compact bytecode for fast startup.
  - JIT Compiler (TurboFan): Watches "hot" (frequently run) code and optimizes it on the fly.
  - Machine Code: Low-level binary instructions optimized directly for your CPU.
  - Code Execution: CPU runs the machine code (if assumptions break, V8 deoptimizes back to bytecode).
*/

// Prints a message to the browser DevTools console or terminal (Node.js)
console.log("hello world!");
