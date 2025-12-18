# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Notification` and an `EmailNotification` have an inheritance relationship because "an email notification is a type of notification". Meanwhile a library and a book have a composition relationship because "a library has many books".

1. A `House` class and a `Room` class
2. A `Bicycle` class and a `Vehicle` class
3. A `School` class and a `Teacher` class
4. A `Penguin` class and a `Bird` class
5. A `Order` class and an `OrderItem` class
6. A `CheckingAccount` class and a `BankAccount` class

### Response 1

1. A `House` class and a `Room` class have a composition relationship because "a house has many rooms".
2. A `Bicycle` class and a `Vehicle` class have an inheritance relationship because "a bicycle is a type of vehicle".
3. A `School` class and a `Teacher` class have a composition relationship because "a school has many teachers".
4. A `Penguin` class and a `Bird` class have an inheritance relationship because a "a penguin is a type of bird".
5. An `Order` class and an `OrderItem` have a composition relationship because "an order has many order items"
6. A `CheckingAccount` class and a `BankAccount` class have an inheritance relationship because "a checking account is a type of bank account"

---

## Question 2

When designing a class, you must decide which properties should be **public** and which should be **private**.

a) What is the purpose of making a property private?

b) In the `Library` class from Problem 2, the `books` and `checkedOut` arrays are private while the `name` property is public. Explain why this design choice makes sense. What could go wrong if `books` and `checkedOut` were public?

### Response 2

a) Making a property **private** restricts access to it from outside the class. This ensures that data or methods cannot be changed directly by other parts of the code or by other developers on the team. It is an example of **encapsulation**, where the class itself controls how its data is accessed or modified, usually through **getter** and **setter** methods.

b) This design choice makes sense to make the `book` and `checkedOut` arrays as private because we would not want them to be accessible outside the class. We want to prevent the data from being modified. The `name` property is public because the name of the library is general information that is meant to be visible.  

---

## Question 3

The following `BankAccount` class does **NOT** demonstrate good encapsulation. Review the code and answer the questions below.

```js
class BankAccount {
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    this.balance += amount;
    this.transactions.push({ type: 'deposit', amount });
  }

  withdraw(amount) {
    this.balance -= amount;
    this.transactions.push({ type: 'withdrawal', amount });
  }
}

// Example usage that demonstrates the problem:
const account = new BankAccount("Alice", 1000);
account.balance = 1000000;  // Uh oh! Anyone can modify the balance directly
account.transactions = [];   // Uh oh! Transaction history can be erased
```

a) Identify which properties should be made private and explain why.

b) Rewrite the `BankAccount` class with proper encapsulation. Include:
   - Private properties where appropriate
   - Getter methods to access private data
   - Any necessary modifications to existing methods

c) Explain why the `withdraw` method in the original code has a logic flaw, and fix it in your rewritten class.

### Response 3

a) The properties that should be made private are `balance` and `transactions`.  They are sensitive data and should be protected from any modifications.

b) Your rewritten class...

```js
class BankAccount {
  #balance;
  #transactions;

  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.#balance = initialBalance;
    this.#transactions = [];
  }

  get balance() {
    return this.#balance;
  }

  get transactions() {
    return this.#transactions;
  }

  deposit(amount) {
    this.#balance += amount;
    this.#transactions.push({ type: 'deposit', amount });
  }

  withdraw(amount) {
    if (this.#balance <= 0) {
      return `Insufficient funds.`
    }

    this.#balance -= amount;
    this.#transactions.push({ type: 'withdrawal', amount });
  }
}
```

c) The `withdraw` method has a logic flaw because it does not account for insufficient funds. In other words, it does not check whether the account has sufficient funds before attempting a withdrawal.
