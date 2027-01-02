/*
  =========================================================
  OBJECT-ORIENTED JAVASCRIPT: CLASSES & INHERITANCE (Part 6)
  =========================================================
*/

// 1. ES6 Class with private field (#balance), getter, and method
class BankAccount {
  #balance = 0; // Private field: only accessible inside BankAccount

  constructor(owner, initialBalance = 0) {
    this.owner = owner;
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
    }
    return this.#balance;
  }

  get balance() {
    return `$${this.#balance}`;
  }
}

const account = new BankAccount("Alex", 100);
account.deposit(50);
console.log(`${account.owner}'s balance:`, account.balance);

// 2. Inheritance with "extends" and "super()"
class Vehicle {
  constructor(make, model) {
    this.make = make;
    this.model = model;
  }

  start() {
    return `${this.make} ${this.model} is starting...`;
  }
}

class ElectricCar extends Vehicle {
  constructor(make, model, batteryKwh) {
    super(make, model); // Calls parent Vehicle constructor
    this.batteryKwh = batteryKwh;
  }

  charge() {
    return `${this.make} ${this.model} (${this.batteryKwh} kWh) is charging.`;
  }
}

const ev = new ElectricCar("Tesla", "Model 3", 75);
console.log(ev.start());
console.log(ev.charge());
