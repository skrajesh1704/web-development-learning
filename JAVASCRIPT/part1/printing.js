// Standard output with a trailing newline
console.log("Hello");
console.log("Name:", "Alex", "| Age:", 22);

// Node.js only: writes directly to stdout WITHOUT adding a newline
process.stdout.write("chai ");
process.stdout.write("code\n");

// Displays objects or arrays of objects as a formatted table
console.table({ city: "Hyderabad" });
console.table([
  { name: "HTML", level: "Basics" },
  { name: "JavaScript", level: "Part 1" },
]);

// Warning and error messages (styled/colored in DevTools, written to stderr in Node)
console.warn("Warning: This is a warning message");
console.error("Error: Something went wrong");

// Informational and debug logs
console.info("Info: Server started on port 3000");
console.debug("Debug: Current state =", { ready: true });

// Inspects an object's properties
console.dir({ user: { name: "Alex", role: "Developer" } }, { depth: null });

// Groups related logs together with indentation
console.group("User Details");
console.log("Username: alex_dev");
console.log("Plan: Pro");
console.groupEnd();

// Measures how long a block of code takes to run
console.time("loopTimer");
for (let i = 0; i < 100000; i++) {}
console.timeEnd("loopTimer");

// Counts how many times a label is logged
console.count("click");
console.count("click");
console.countReset("click");

// Logs an error message ONLY if the first argument is false
console.assert(2 + 2 === 4, "Math is broken!");
console.assert(2 + 2 === 5, "Assertion failed: 2 + 2 is not 5");

// Template literals for clean multi-line or interpolated output
const framework = "Node.js";
console.log(`Running in ${framework} (2 + 3 = ${2 + 3})`);

// Pretty-printing a nested object with 2-space indentation using JSON.stringify
const config = { env: "dev", ports: [3000, 8080], debug: true };
console.log("Pretty JSON:\n" + JSON.stringify(config, null, 2));
