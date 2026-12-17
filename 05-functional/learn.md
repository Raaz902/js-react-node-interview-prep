# Functional Patterns: Currying, Compose, Debounce & Throttle

> **In one line:** in JS, functions are values. You can pass them around, return them, and build new functions out of old ones.

---

## 1. Functions are values

```js
const sayHi = () => 'hi';

const copy = sayHi;          // store in a variable
[sayHi, sayHi];              // put in an array
run(sayHi);                  // pass as an argument
function make() { return sayHi; } // return from a function
```

This is called **first-class functions**. Everything below builds on it.

---

## 2. Higher-order functions

A **higher-order function** either:
- takes a function as an argument, or
- returns a function.

```js
[1, 2, 3].map((x) => x * 2);     // map takes a function ✅

const add = (a) => (b) => a + b; // returns a function ✅
add(2)(3); // 5
```

---

## 3. Pure functions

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

---

## 4. Currying 🍛

**Currying** turns `f(a, b, c)` into `f(a)(b)(c)`: one argument at a time.

```js
// Normal
const add = (a, b, c) => a + b + c;
add(1, 2, 3); // 6

// Curried
const curriedAdd = (a) => (b) => (c) => a + b + c;
curriedAdd(1)(2)(3); // 6
```

### Why bother?

You can **pre-fill** arguments to make specialised functions:

```js
const log = (level) => (message) => console.log(`[${level}] ${message}`);

const error = log('ERROR');
const info = log('INFO');

error('Disk full');   // [ERROR] Disk full
info('Server up');    // [INFO] Server up
```

### A generic `curry` helper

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

---

## 5. Compose & pipe 🔗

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

### `pipe`: left to right (reads like steps)

```js
const shout = pipe(trim, lower, exclaim);
shout('  HELLO  '); // 'hello!'
```

### `compose`: right to left (like math: f(g(x)))

```js
const shout = compose(exclaim, lower, trim);
```

Both are a one-line `reduce`:

```js
const pipe = (...fns) => (x) => fns.reduce((acc, fn) => fn(acc), x);
const compose = (...fns) => (x) => fns.reduceRight((acc, fn) => fn(acc), x);
```

---

## 6. Debounce ⏳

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

---

## 7. Throttle 🚦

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

---

## 8. Debounce vs throttle

| | Debounce | Throttle |
|---|---|---|
| Runs | **once**, after calls stop | **regularly**, every X ms |
| Analogy | Lift door waits until people stop entering 🛗 | Traffic light lets cars go every X sec 🚦 |
| Use for | search box, auto-save | scroll, resize, mousemove |

---

## ✅ Key takeaways

- Functions are values: pass them, return them, store them.
- **Higher-order function** = takes or returns a function.
- **Pure** = same input → same output, no side effects.
- **Currying** = one argument at a time, so you can pre-fill.
- **pipe/compose** = chain small functions into one.
- **Debounce** = wait for silence. **Throttle** = limit the rate.

---

➡️ **Next:** `exercise.js` (this topic has no `questions.md`).
