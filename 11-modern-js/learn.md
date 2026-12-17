# Modern JS: Classes, Errors, Generators, Modules & More

> **In one line:** the ES6+ features that interviewers expect you to know, and that React and Node code uses every day.

---

## 1. Quick wins: everyday syntax

```js
// Template literals
const msg = `Hi ${name}, you have ${count} messages`;

// Default parameters (used only when the arg is undefined)
function greet(name = 'guest') { return `Hi ${name}`; }

// Shorthand properties & methods
const age = 25;
const user = { age, greet() { return 'hi'; } }; // same as { age: age, greet: function () {...} }

// Computed keys
const field = 'email';
const form = { [field]: 'a@b.com' };           // { email: 'a@b.com' }

// Logical assignment
user.name ||= 'Anonymous'; // set if falsy
user.score ??= 0;          // set if null/undefined
user.token &&= 'refreshed'; // set only if truthy
```

---

## 2. Classes in depth 🏛️

```js
class BankAccount {
  // public field
  owner;
  // private field: only usable inside the class
  #balance = 0;
  // static: belongs to the class, not instances
  static bankName = 'JS Bank';
  static #count = 0;

  constructor(owner) {
    this.owner = owner;
    BankAccount.#count++;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error('Invalid amount');
    this.#balance += amount;
    return this; // allows chaining: acc.deposit(5).deposit(10)
  }

  // getter: read like a property
  get balance() {
    return this.#balance;
  }

  // setter: assign like a property
  set nickname(value) {
    this._nickname = value.trim();
  }

  static count() {
    return BankAccount.#count;
  }
}

const acc = new BankAccount('Ana');
acc.deposit(100);
acc.balance;           // 100 (getter, no ())
acc.#balance;          // ❌ SyntaxError: private
BankAccount.bankName;  // 'JS Bank'
acc.bankName;          // undefined: static isn't on instances
```

| Feature | Syntax | Lives on |
|---|---|---|
| Public field | `owner;` | each instance |
| Private field | `#balance` | each instance, hidden |
| Method | `deposit() {}` | the prototype (shared) |
| Static | `static x` | the class itself |
| Getter / setter | `get x()` / `set x(v)` | the prototype |

> 💡 `#private` is **truly** private (enforced by the language). The old `_name` convention is just a polite "please don't touch".

---

## 3. Error handling 🧯

### try / catch / finally

```js
try {
  const data = JSON.parse(badString);
} catch (err) {
  console.error('Could not parse:', err.message);
} finally {
  console.log('always runs'); // cleanup: close files, hide spinners
}
```

### Always throw `Error` objects

```js
throw 'oops';             // ❌ no stack trace
throw new Error('oops');  // ✅ has .message and .stack
```

### Built-in error types

| Type | When |
|---|---|
| `ReferenceError` | using an undeclared variable |
| `TypeError` | wrong type: `undefined.x`, calling a non-function |
| `SyntaxError` | invalid code / bad JSON |
| `RangeError` | a number out of range, stack overflow |

### Custom errors

```js
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

try {
  throw new ValidationError('email', 'Email is required');
} catch (err) {
  if (err instanceof ValidationError) {
    console.log(`${err.field}: ${err.message}`);
  } else {
    throw err; // not ours, so re-throw
  }
}
```

### ⚠️ try/catch can't catch "later" errors

```js
try {
  setTimeout(() => { throw new Error('boom'); }, 0);
} catch (e) {
  console.log('caught'); // ❌ never runs: the error happens AFTER try finished
}
```

For async code, use `try/catch` **with `await`**, or `.catch()` on the promise.

### `finally` can override `return`

```js
function f() {
  try { return 'try'; }
  finally { return 'finally'; }
}
f(); // 'finally' 😅
```

---

## 4. Iterators & iterables 🔁

An **iterable** is anything `for...of` and `...spread` can loop over: arrays, strings, Maps, Sets...

It works because they have a `[Symbol.iterator]` method that returns an **iterator**: an object with `next()`.

```js
const it = [10, 20][Symbol.iterator]();
it.next(); // { value: 10, done: false }
it.next(); // { value: 20, done: false }
it.next(); // { value: undefined, done: true }
```

### Make your own object iterable

```js
const range = {
  from: 1,
  to: 3,
  [Symbol.iterator]() {
    let current = this.from;
    const last = this.to;
    return {
      next: () =>
        current <= last
          ? { value: current++, done: false }
          : { value: undefined, done: true },
    };
  },
};

[...range];                 // [1, 2, 3]
for (const n of range) {}   // works!
```

> 💡 Plain objects are **not** iterable: `for (const x of {})` → TypeError. Use `Object.entries(obj)`.

---

## 5. Generators ⚙️

A generator is a function that can **pause** (`yield`) and **resume** later.

```js
function* countUp() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = countUp();   // nothing runs yet!
gen.next(); // { value: 1, done: false }
gen.next(); // { value: 2, done: false }
gen.next(); // { value: 3, done: false }
gen.next(); // { value: undefined, done: true }

[...countUp()]; // [1, 2, 3]: generators are iterable
```

### Why use them?

**Lazy / infinite sequences.** Values are produced only when asked for:

```js
function* idGenerator() {
  let id = 1;
  while (true) yield id++;   // infinite, but safe: it pauses each time
}
const ids = idGenerator();
ids.next().value; // 1
ids.next().value; // 2
```

The same `range` from above, much shorter:

```js
const range = {
  *[Symbol.iterator]() {
    for (let i = 1; i <= 3; i++) yield i;
  },
};
```

**Two-way communication:** `next(value)` sends a value **into** the paused `yield`:

```js
function* chat() {
  const name = yield 'What is your name?';
  yield `Hello, ${name}!`;
}
const c = chat();
c.next().value;       // 'What is your name?'
c.next('Ana').value;  // 'Hello, Ana!'
```

> 💡 Redux-Saga is built on generators. `async/await` is conceptually "generators + promises".

---

## 6. Symbols 🔑

A `Symbol` is a **unique**, hidden-ish key.

```js
const id = Symbol('id');
const user = { name: 'Ana', [id]: 123 };

Symbol('id') === Symbol('id'); // false: always unique
Object.keys(user);             // ['name']: symbols are skipped
JSON.stringify(user);          // '{"name":"Ana"}'
```

Uses: keys that can't clash with anything (like in `myCall`), and **well-known symbols** that hook into the language: `Symbol.iterator`, `Symbol.toPrimitive`.

---

## 7. Modules: ESM vs CommonJS 📦

### ES Modules (ESM): the standard

```js
// math.js
export const PI = 3.14;              // named export
export function add(a, b) { return a + b; }
export default function multiply(a, b) { return a * b; } // default export

// app.js
import multiply, { add, PI } from './math.js';
import * as math from './math.js';  // everything as one object
const { heavy } = await import('./heavy.js'); // dynamic: loads on demand
```

### CommonJS (CJS): classic Node

```js
// math.js
const add = (a, b) => a + b;
module.exports = { add };

// app.js
const { add } = require('./math');
```

### Differences (frequently asked)

| | CommonJS | ES Modules |
|---|---|---|
| Syntax | `require` / `module.exports` | `import` / `export` |
| Loading | **synchronous** | **asynchronous** |
| When resolved | at runtime (can `require` inside an `if`) | statically, before running (enables tree-shaking) |
| Imported values | a **copy** of the export | a **live binding** (sees updates) |
| Top-level `await` | ❌ | ✅ |
| `this` at top level | `module.exports` | `undefined` |
| `__dirname` | ✅ | ❌ use `import.meta.dirname` |
| Used in | older Node code | browsers, React, modern Node |

> 💡 **Tree-shaking** = bundlers removing exports you never import. It only works with ESM because imports are known before the code runs.

### Named vs default export

- **Named:** many per file, import with the **exact name** in `{ }`.
- **Default:** one per file, import with **any name**, no braces.

---

## 8. Proxy & Reflect 🪞

A `Proxy` wraps an object and **intercepts** operations on it (get, set, delete...).

```js
const user = { name: 'Ana', age: 25 };

const validated = new Proxy(user, {
  set(target, key, value) {
    if (key === 'age' && typeof value !== 'number') {
      throw new TypeError('age must be a number');
    }
    return Reflect.set(target, key, value); // do the normal thing
  },
  get(target, key) {
    return key in target ? Reflect.get(target, key) : `No "${key}" here`;
  },
});

validated.age = 30;       // ✅
validated.age = 'thirty'; // ❌ TypeError
validated.email;          // 'No "email" here'
```

`Reflect` has one method per operation, doing the **default** behaviour. Use it inside proxy traps.

> 💡 Vue 3's reactivity and libraries like MobX and Immer are built on `Proxy`.

---

## ✅ Key takeaways

- Classes: `#private`, `static`, `get`/`set`. Methods live on the prototype.
- Throw `Error` objects; extend `Error` for custom types; try/catch only catches **synchronous** errors (or awaited ones).
- **Iterable** = has `[Symbol.iterator]`. Generators (`function*` + `yield`) make iterables easily and lazily.
- **ESM vs CJS:** static vs runtime, live bindings vs copies, tree-shaking.
- `Proxy` intercepts object operations; `Reflect` performs the default ones.

---

➡️ **Next:** `questions.md`.
