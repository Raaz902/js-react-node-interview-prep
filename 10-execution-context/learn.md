# Execution Context, Call Stack & Memory

> **In one line:** every time JS runs code, it creates an **execution context** (a box holding variables and `this`) and puts it on the **call stack**.

This chapter explains *why* hoisting and scope behave the way they do.

---

## 1. How JS runs your code

A **JS engine** runs your code. Chrome and Node use **V8**.

```
Your code → Parse → Compile (JIT) → Run
```

The engine doesn't just read line by line. It first **scans** the code, then runs it. That scan is why hoisting exists.

---

## 2. Execution context 📦

An **execution context** is the environment a piece of code runs in. It holds:

- the **variables & functions** available
- a link to the **outer scope**
- the value of **`this`**

There are two main kinds:

| Kind | Created when |
|---|---|
| **Global** context | the script starts (only one) |
| **Function** context | **every time** a function is called |

---

## 3. Two phases ⏱️

Every execution context is built in two phases.

### Phase 1: Creation (memory) phase

JS scans the code and sets up memory:

- `var` → set to `undefined`
- `let` / `const` → registered but **uninitialised** (TDZ)
- function declarations → stored **completely**

### Phase 2: Execution phase

Runs the code line by line, assigning real values.

### Example

```js
var a = 10;
let b = 20;
function add(x, y) { return x + y; }
const result = add(a, b);
```

| Name | After creation phase | After execution phase |
|---|---|---|
| `a` | `undefined` | `10` |
| `b` | *uninitialised* (TDZ) | `20` |
| `add` | the whole function ✅ | the whole function |
| `result` | *uninitialised* (TDZ) | `30` |

That table **is** hoisting.

---

## 4. The call stack 📚

The **call stack** keeps track of which function is running. Last in, first out, like a stack of plates.

```js
function first() {
  second();
  console.log('first done');
}
function second() {
  console.log('in second');
}
first();
```

```
Step 1        Step 2        Step 3        Step 4
                            ┌────────┐
              ┌────────┐    │ second │
┌────────┐    │ first  │    │ first  │    ┌────────┐
│ global │    │ global │    │ global │    │ global │  ...
└────────┘    └────────┘    └────────┘    └────────┘
              first()       second()      second returns
              called        called        → popped off
```

### Stack overflow 💥

Recursion without a stop keeps adding plates until there's no room:

```js
function forever() { return forever(); }
forever();
// RangeError: Maximum call stack size exceeded
```

Every recursive function needs a **base case**.

---

## 5. Lexical environment & scope chain 🔗

**Lexical** = based on **where code is written**, not where it's called.

Each execution context links to its **outer** environment. Looking up a variable walks that chain outward:

```js
const level = 'global';

function outer() {
  const level2 = 'outer';
  function inner() {
    console.log(level, level2); // found by walking outward
  }
  inner();
}
outer();
```

```
inner's scope → outer's scope → global scope → not found? ReferenceError
```

### Written-in, not called-from

```js
const x = 'global';

function show() {
  console.log(x);
}

function run() {
  const x = 'local';
  show();          // prints 'global'!
}
run();
```

`show` was **written** in the global scope, so it looks there, not inside `run`.

> 💡 This is exactly why closures work: a function keeps its link to where it was written.

---

## 6. Garbage collection 🗑️

JS frees memory **automatically**. You never call `free()`.

**The rule:** if a value can't be **reached** from the roots (global variables, the current call stack), it's garbage.

The algorithm is called **mark-and-sweep**:

1. **Mark:** start from the roots and mark everything reachable.
2. **Sweep:** delete everything not marked.

```js
let user = { name: 'Ana' };
user = null; // the object is now unreachable → collected
```

---

## 7. Memory leaks 🚰

A leak = memory you no longer need but is **still reachable**, so it's never freed.

| Cause | Example | Fix |
|---|---|---|
| Accidental globals | `function f() { total = 5; }` (no `let`) | use strict mode, `let`/`const` |
| Forgotten timers | `setInterval` never cleared | `clearInterval` |
| Forgotten listeners | `addEventListener` on `window`, never removed | `removeEventListener` / cleanup in `useEffect` |
| Closures holding big data | a callback capturing a huge array | capture only what you need |
| Detached DOM nodes | removed from the page but still in a variable | set the variable to `null` |
| Ever-growing caches | `cache[key] = ...` forever | limit size (LRU), or `WeakMap` |

> 🗣️ In React, most leaks are effects that don't clean up timers, subscriptions or listeners.

---

## 8. Strict mode 🚨

Add `'use strict';` at the top of a file or function. It turns silent mistakes into errors.

| | Sloppy mode | Strict mode |
|---|---|---|
| `x = 5` without declaring | creates a global 😱 | ❌ ReferenceError |
| `this` in a plain function call | `globalThis` | `undefined` |
| Assigning to a read-only property | silently ignored | ❌ TypeError |
| Duplicate parameter names | allowed | ❌ SyntaxError |

> ✅ **ES modules and `class` bodies are always strict.**

---

## ✅ Key takeaways

- An **execution context** is created for the global code and for **every function call**.
- It's built in 2 phases: **creation** (hoisting happens here) and **execution**.
- The **call stack** tracks running functions. Too deep → "Maximum call stack size exceeded".
- Scope is **lexical**: decided by where code is written.
- Garbage collection frees **unreachable** values (mark-and-sweep).
- Leaks = forgotten timers, listeners, globals, and growing caches.

## 🗣️ How to answer "What is an execution context?"

> "It's the environment in which JS code runs. A global one is created when the script starts, and a new one for every function call. Each is created in two phases: in the creation phase memory is set up (`var` as `undefined`, functions fully, `let`/`const` in the TDZ), which is what we call hoisting; then the execution phase runs the code. Contexts are managed on the call stack."

---

➡️ **Next:** `questions.md`.
