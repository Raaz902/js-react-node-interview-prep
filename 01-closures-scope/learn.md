# Scope, Hoisting & Closures

> **In one line:** a closure is a function that *remembers* the variables around it, even after the outer function has finished.

To understand closures, you need two things first: **scope** and **hoisting**.

---

## 1. Scope: where can a variable be seen?

Scope = the area of code where a variable exists.

```js
const app = 'global';            // global scope: visible everywhere

function greet() {
  const name = 'Ana';            // function scope: only inside greet
  if (true) {
    const msg = 'hi';            // block scope: only inside these { }
    console.log(app, name, msg); // ✅ all visible
  }
  console.log(msg);              // ❌ ReferenceError
}
```

**Rule:** inner code can see outer variables. Outer code can't see inner variables.

Think of it as one-way glass 🪟: you can look *out*, not *in*.

---

## 2. `var` vs `let` vs `const`

| | `var` | `let` | `const` |
|---|---|---|---|
| Scope | function | block `{ }` | block `{ }` |
| Re-assign? | ✅ | ✅ | ❌ |
| Re-declare? | ✅ | ❌ | ❌ |
| Before its line | `undefined` | ❌ error (TDZ) | ❌ error (TDZ) |

```js
if (true) {
  var a = 1;
  let b = 2;
}
console.log(a); // 1 → var ignores blocks
console.log(b); // ❌ ReferenceError
```

> ✅ **Use `const` by default, `let` when you need to re-assign. Avoid `var`.**

`const` doesn't freeze objects. It only stops re-assigning the variable:

```js
const user = { name: 'Ana' };
user.name = 'Bo';   // ✅ allowed (changing the object)
user = {};          // ❌ TypeError (re-assigning the variable)
```

---

## 3. Hoisting: declarations move up

Before running your code, JS scans it and registers all declarations. It feels like they were "moved to the top".

### `var` is hoisted as `undefined`

```js
console.log(x); // undefined (not an error!)
var x = 5;
```

JS sees it like this:

```js
var x;          // hoisted
console.log(x); // undefined
x = 5;
```

### `let` / `const` are hoisted, but locked 🔒

```js
console.log(y); // ❌ ReferenceError: Cannot access 'y' before initialization
let y = 5;
```

The time between the start of the scope and the `let` line is called the **Temporal Dead Zone (TDZ)**. You can't touch the variable there.

### Functions

```js
sayHi();                       // ✅ works: declarations are fully hoisted
function sayHi() { console.log('hi'); }

sayBye();                      // ❌ TypeError: sayBye is not a function
var sayBye = function () {};   // only `var sayBye` is hoisted (as undefined)
```

| Kind | Hoisted? |
|---|---|
| `function foo() {}` | ✅ fully, with its body |
| `var foo = function () {}` | only the name, as `undefined` |
| `const foo = () => {}` | name only, in the TDZ |

---

## 4. Closures 🎒

A function **carries a backpack** with every variable it could see when it was created.

```js
function makeCounter() {
  let count = 0;           // lives in the backpack

  return function () {
    count++;
    return count;
  };
}

const counter = makeCounter(); // makeCounter has finished...
counter(); // 1               // ...but count is still alive!
counter(); // 2
counter(); // 3
```

Why doesn't `count` disappear? Because the returned function still uses it. JS keeps it alive as long as something references it.

### Each call = a new backpack

```js
const a = makeCounter();
const b = makeCounter();

a(); // 1
a(); // 2
b(); // 1  ← separate count
```

---

## 5. Why closures are useful

### ✅ Private data

Nobody outside can touch `balance` directly:

```js
function createWallet() {
  let balance = 0;
  return {
    deposit: (amt) => (balance += amt),
    getBalance: () => balance,
  };
}

const w = createWallet();
w.deposit(50);
w.getBalance(); // 50
w.balance;      // undefined: it's private
```

### ✅ Remembering state between calls

```js
function once(fn) {
  let done = false;
  return (...args) => {
    if (!done) {
      done = true;
      return fn(...args);
    }
  };
}

const init = once(() => console.log('Initialized!'));
init(); // Initialized!
init(); // (nothing)
```

### ✅ Function factories

```js
const multiplier = (n) => (x) => x * n;

const double = multiplier(2);
const triple = multiplier(3);
double(5); // 10
triple(5); // 15
```

Also used in: event handlers, `debounce`, `memoize`, React hooks.

---

## 6. The famous loop question

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// 3 3 3 😱
```

**Why?** `var` creates **one** `i` shared by all callbacks. When they run, the loop has finished and `i` is `3`.

**Fix 1:** use `let`. It creates a **new** `i` for each loop round.

```js
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// 0 1 2 ✅
```

**Fix 2 (old school):** an IIFE gives each callback its own copy.

```js
for (var i = 0; i < 3; i++) {
  (function (j) {
    setTimeout(() => console.log(j), 100);
  })(i);
}
// 0 1 2 ✅
```

> **IIFE** = Immediately Invoked Function Expression: a function that runs right where it's defined: `(function () { ... })()`.

---

## 7. A watch-out: memory

A closure keeps its variables alive. If a long-lived closure holds something big, that memory is never freed.

```js
function setup() {
  const hugeData = new Array(1_000_000).fill('x');
  window.addEventListener('click', () => {
    console.log(hugeData.length); // keeps hugeData alive forever
  });
}
```

Fix: remove listeners you no longer need, and only capture what you use.

---

## ✅ Key takeaways

- **Scope:** inner can see outer, never the other way.
- **`let`/`const`** are block-scoped; **`var`** is function-scoped.
- **Hoisting:** `var` → `undefined`; `let`/`const` → TDZ error; function declarations → fully usable.
- **Closure** = a function plus the variables it remembers.
- Closures give you **private state** and **memory between calls**.

## 🗣️ How to answer "What is a closure?" in an interview

> "A closure is when a function remembers variables from the scope it was created in, even after that outer function has returned. For example, a counter function that keeps its own private `count`. They're used for data privacy, and in things like `once`, `memoize`, debounce and React hooks."

---

➡️ **Next:** `questions.md`, then `exercise.js`.
