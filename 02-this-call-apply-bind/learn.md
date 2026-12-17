# `this`, `call`, `apply` & `bind`

> **In one line:** `this` is decided by **how a function is called**, not where it is written.

---

## 1. What is `this`?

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

---

## 2. The 4 rules (+ arrows)

Look at the **call site**: the line where the function is called.

### Rule 1: Method call → the object before the dot

```js
user.greet();        // this = user
```

### Rule 2: Plain call → nothing (`undefined` / global)

```js
const fn = user.greet;
fn();                // this = undefined (strict) or globalThis (sloppy)
```

There's no object before the dot, so `this` is lost 😢.

### Rule 3: `call` / `apply` / `bind` → you choose

```js
user.greet.call({ name: 'Bo' }); // this = { name: 'Bo' }
```

### Rule 4: `new` → a brand-new object

```js
function Person(name) {
  this.name = name; // this = the new empty object
}
const p = new Person('Cy');
```

### Arrow functions → no own `this`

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

### Cheat sheet

| How it's called | `this` is |
|---|---|
| `obj.fn()` | `obj` |
| `fn()` | `undefined` (strict) / `globalThis` |
| `fn.call(x)` / `fn.apply(x)` / `fn.bind(x)()` | `x` |
| `new Fn()` | the new object |
| arrow function | `this` of the surrounding code |

**Priority** if several apply: `new` > `bind/call/apply` > `obj.fn()` > plain call.

---

## 3. The most common bug: losing `this`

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

---

## 4. `call`, `apply`, `bind`

All three let you **choose `this`**. They differ in *how you pass arguments* and *when the function runs*.

```js
function introduce(greeting, punctuation) {
  return `${greeting}, I'm ${this.name}${punctuation}`;
}

const ana = { name: 'Ana' };
```

### `call`: run now, args one by one

```js
introduce.call(ana, 'Hello', '!');
// "Hello, I'm Ana!"
```

### `apply`: run now, args as an array

```js
introduce.apply(ana, ['Hello', '!']);
// "Hello, I'm Ana!"
```

> 💡 Memory trick: **A**pply = **A**rray. **C**all = **C**ommas.

### `bind`: don't run, return a new function

```js
const anaIntro = introduce.bind(ana);
anaIntro('Hey', '?');
// "Hey, I'm Ana?"
```

### Side by side

| | Runs immediately? | Arguments | Returns |
|---|---|---|---|
| `call` | ✅ yes | `fn.call(this, a, b)` | the result |
| `apply` | ✅ yes | `fn.apply(this, [a, b])` | the result |
| `bind` | ❌ no | `fn.bind(this, a, b)` | a **new function** |

---

## 5. Real uses

### Borrowing a method

```js
const arrayLike = { 0: 'a', 1: 'b', length: 2 };
Array.prototype.map.call(arrayLike, (x) => x.toUpperCase());
// ['A', 'B']
```

### Spreading an array into arguments (old way)

```js
Math.max.apply(null, [3, 9, 2]); // 9
Math.max(...[3, 9, 2]);          // 9, the modern way
```

### Partial application with `bind`

`bind` can also **pre-fill arguments**:

```js
function multiply(a, b) { return a * b; }

const double = multiply.bind(null, 2); // a is fixed to 2
double(5);  // 10
double(10); // 20
```

### Fixing `this` once

```js
class Button {
  constructor() {
    this.label = 'OK';
    this.handleClick = this.handleClick.bind(this); // fixed forever
  }
  handleClick() { console.log(this.label); }
}
```

---

## 6. `bind` is permanent

```js
function show() { return this.x; }

const bound = show.bind({ x: 1 });
bound.call({ x: 2 });      // 1: call can't override bind
bound.bind({ x: 3 })();    // 1: neither can a second bind
```

Only `new` can override a bound `this`.

---

## 7. How does `call` work inside? (asked in interviews)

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

---

## ✅ Key takeaways

- `this` depends on the **call**, not the definition.
- Lost `this` → you passed `obj.fn` somewhere instead of calling `obj.fn()`.
- **Arrows** have no `this` of their own: great for callbacks, bad for object methods.
- `call` = commas, `apply` = array, `bind` = returns a new function for later.
- `bind` can also pre-fill arguments (partial application).

## 🗣️ How to answer "Difference between call, apply and bind?"

> "All three set `this` for a function. `call` and `apply` invoke it immediately: `call` takes arguments one by one, `apply` takes them as an array. `bind` doesn't invoke it; it returns a new function with `this` permanently set, and it can also pre-fill arguments."

---

➡️ **Next:** `questions.md`, then `exercise.js`.
