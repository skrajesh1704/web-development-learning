/*
  =========================================================
  ASYNCHRONOUS JAVASCRIPT: PROMISES & ASYNC/AWAIT (Part 7)
  =========================================================
*/

// 1. Creating a Promise (represents a future value: pending -> fulfilled / rejected)
function fetchUserData(shouldSucceed = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldSucceed) {
        resolve({ id: 1, name: "RJ Dev" });
      } else {
        reject(new Error("Failed to fetch user data"));
      }
    }, 50);
  });
}

// 2. Consuming a Promise with .then() and .catch()
fetchUserData(true)
  .then((user) => console.log("Promise .then():", user))
  .catch((err) => console.error("Promise .catch():", err.message));

// 3. Modern async / await with try...catch and Promise.all()
async function loadDashboard() {
  try {
    const [user, posts] = await Promise.all([
      fetchUserData(true),
      Promise.resolve(["Post 1", "Post 2"]),
    ]);
    console.log("async/await user:", user.name, "| posts:", posts);
  } catch (error) {
    console.error("Dashboard error:", error.message);
  }
}

loadDashboard();
