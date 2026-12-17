# 🎯 Real Interview Questions: My Personal Playbook

> 💼 Every question here was **actually asked** in an interview.
> Each one is written so you can **understand it, say it, and remember it** months from now.

---

## 🧭 How to read this doc

| Icon | Section | Why it's there |
|---|---|---|
| ⚡ | **In 10 seconds** | the whole idea in one breath, for last-minute revision |
| 🧠 | **Picture it** | a real-life analogy that makes it stick |
| 🗣️ | **Say this** | an interview-ready answer, in spoken style |
| 🔬 | **See it in code** | small runnable examples |
| 🪤 | **Traps** | where people (and interviewers' trick questions) go wrong |
| 🎤 | **Follow-ups** | what they ask next; click to reveal the answer |
| ✅ | **Self-check** | quick quiz; answer before you click |

> 🔽 **Minimise any question:** click the "Click to collapse / expand" line under its title. Click again to open it.

> 📐 **Reading order rule:** each question only builds on questions **above** it. Q(n) can be a prerequisite of Q(n+1), never the reverse. Read top to bottom like a book.

---

## 📚 Contents

| # | Question | Topic | 🔗 Builds on | 🔥 How often asked |
|---|---|---|---|---|
| Q1 | [call, apply and bind](#q1-call-apply-and-bind) | JavaScript | none | 🔥🔥🔥 |
| Q2 | [Classes, Static Methods and Prototypes (the Fruits question)](#q2-classes-static-methods-and-prototypes-the-fruits-question) | JavaScript | Q1 | 🔥🔥🔥 |
| Q3 | [Arrow Functions vs Regular Functions](#q3-arrow-functions-vs-regular-functions) | JavaScript | Q1, Q2 | 🔥🔥🔥 |
| Q4 | [Pure Functions (and the "API that always returns 100" trap)](#q4-pure-functions-and-the-api-that-always-returns-100-trap) | JavaScript | none | 🔥🔥🔥 |
| Q5 | [The SOLID Principles](#q5-the-solid-principles) | Design | Q2, Q3 | 🔥🔥🔥 |
| Q6 | [Dependency Injection](#q6-dependency-injection) | Design | Q5 | 🔥🔥 |
| Q7 | [TypeScript: Record and Omit](#q7-typescript-record-and-omit) | TypeScript | Q5 | 🔥🔥 |
| Q8 | [Calling a Child Component's Method from the Parent](#q8-calling-a-child-components-method-from-the-parent) | React | React basics | 🔥🔥🔥 |
| Q9 | [Hydration in React](#q9-hydration-in-react) | React (SSR) | React basics | 🔥🔥 |
| Q10 | [Claude Code: What Are the Different Modes?](#q10-claude-code-what-are-the-different-modes) | AI dev (Claude Code) | none | 🔥🔥 |
| Q11 | [Claude Code: Skills and Spec Files](#q11-claude-code-skills-and-spec-files) | AI dev (Claude Code) | Q10 | 🔥🔥 |
| Q12 | [Keeping a Team Aligned with AI-Assisted Development](#q12-keeping-a-team-aligned-with-ai-assisted-development) | AI dev (Claude Code) | Q10, Q11 | 🔥🔥 |
| Q13 | [How Do You Use Claude Code in Your Development? (Your Approach)](#q13-how-do-you-use-claude-code-in-your-development-your-approach) | AI dev (Claude Code) | Q10–Q12 | 🔥🔥🔥 |

---
---

## Q1. call, apply and bind

<details open class="q">
<summary><b>🔽 Click to collapse / expand this question</b></summary>

<sub>🏷️ **JavaScript** · ⏱️ 8 min read (from scratch) · 🔗 Builds on: nothing · 📅 Asked: 2026-12-16</sub>

> ### ⚡ In 10 seconds
> `call`, `apply` and `bind` let **you choose what `this` is** inside a function.
> **call** = run now, arguments with commas · **apply** = run now, arguments in an array · **bind** = don't run, give me a new function for later.

> 🗺️ **Your route:** 🟦 Step 1: what is `this`? → 🟥 Step 2: the problem → 🟩 Step 3: the three fixes → 🟨 Step 4: the interview answer

---

### 🟦 Step 1: What is `this`?

> ⚡ **In one line:** `this` is the **object that called the function**. Look at what's **in front of the dot** at the moment of calling.

```js
const user = {
  name: 'Raaz',
  greet: function () {
    return 'Hi, ' + this.name;
  },
};

user.greet();   // 'Hi, Raaz'   ← in front of the dot: user → this = user
```

🧠 **Picture it:** `this` is like the word **"my"** in a sentence.
"**My** name is…" means a different person depending on **who is speaking**. The function is the sentence; the caller is the speaker.

| How you call it | What `this` becomes |
|---|---|
| `user.greet()` | `user` (the object before the dot) |
| `greet()` (no dot) | `undefined` in strict mode / modules (the global object in old sloppy scripts) |
| `new Person()` | the brand-new object being created |
| `greet.call(admin)` | **whatever you pass** ← this question! |

> 🔑 **Key insight:** `this` is decided **when the function is called**, not when it's written. The same function can have a different `this` every time.

---

### 🟥 Step 2: The problem: `this` gets lost

Copy the method into a variable, or hand it to someone else, and the **dot disappears**, so `this` is gone:

```js
'use strict';
const greet = user.greet;   // just the function, no object attached
greet();                    // 💥 TypeError: Cannot read properties of undefined (reading 'name')

setTimeout(user.greet, 1000); // 💥 the TIMER calls it later, without "user." in front
```

And sometimes you **want** to use one object's method on **another** object:

```js
const admin = { name: 'Admin' };
// I want user.greet to run with this = admin. How? 🤔
```

> 💡 Every function in JS is also an **object**, and every function comes with 3 built-in methods for exactly this: **`call`, `apply`, `bind`.**

---

### 🟩 Step 3: The three fixes

#### 📞 `call`: run it now, with this `this`

```js
fn.call(thisValue, arg1, arg2, ...)
```

```js
const user = {
  name: 'Raaz',
  greet: function (greeting, punct) {
    return greeting + ', ' + this.name + punct;
  },
};
const admin = { name: 'Admin' };

user.greet.call(admin, 'Hello', '!');   // 'Hello, Admin!'
//              ↑ this    ↑ normal arguments, separated by commas
```

> 🧠 "**Call** admin and tell them: run this, **right now**, as yourself."

#### 📦 `apply`: same as call, but the arguments come in an array

```js
fn.apply(thisValue, [arg1, arg2, ...])
```

```js
user.greet.apply(admin, ['Hello', '?']);   // 'Hello, Admin?'
//                      ↑ arguments packed in ONE array
```

When is that useful? When your arguments are **already in an array**:

```js
const scores = [3, 9, 2];
Math.max.apply(null, scores);   // 9   (Math.max doesn't use `this`, so pass null)
Math.max(...scores);            // 9   ← modern spread does the same job
```

#### 🔗 `bind`: don't run it; give me a new function with `this` locked

```js
const newFn = fn.bind(thisValue, optionalArg1, ...)   // returns a FUNCTION, runs nothing
```

```js
const greetAdmin = user.greet.bind(admin);
greetAdmin('Hey', '.');   // 'Hey, Admin.'   ← runs later, this is locked to admin

// ✅ Fixes the lost-this problem from Step 2
setTimeout(user.greet.bind(user, 'Hi', '!'), 1000);   // 'Hi, Raaz!' after 1 second
```

**Bonus: bind can also pre-fill arguments** (called *partial application*):

```js
function multiply(a, b) { return a * b; }

const double = multiply.bind(null, 2);   // a is fixed to 2
double(5);    // 10
double(21);   // 42
```

---

### 📊 Side by side

| | 📞 `call` | 📦 `apply` | 🔗 `bind` |
|---|---|---|---|
| Sets `this` | ✅ | ✅ | ✅ |
| Arguments | one by one: `a, b` | one array: `[a, b]` | one by one (can pre-fill) |
| Runs the function? | ✅ **immediately** | ✅ **immediately** | ❌ **returns a new function** |
| Returns | the function's result | the function's result | a **bound function** |
| Typical use | borrow a method once | args already in an array | callbacks, timers, event handlers |

> 🎯 **Memory trick:**
> **C**all = **C**ommas 📞 · **A**pply = **A**rray 📦 · **B**ind = **B**e back later 🔗

---

### 🌍 Where you'll actually use them

| Situation | Code |
|---|---|
| ⏱️ Keep `this` in a timer / callback | `setTimeout(this.tick.bind(this), 1000)` |
| ⚛️ React class components (old style) | `this.handleClick = this.handleClick.bind(this)` in the constructor |
| 🧰 Borrow a method from another object | `Array.prototype.slice.call(arguments)` → turns `arguments` into a real array |
| 🧮 Pass an array as separate arguments | `Math.max.apply(null, nums)` (today: `Math.max(...nums)`) |
| 🍛 Pre-fill arguments | `const logError = log.bind(null, 'ERROR')` |
| 🏛️ Call a parent constructor (pre-`class` code) | `Animal.call(this, name)` inside `Dog` |

---

### 🔬 How does `call` work inside? (a favourite interview task)

> 💡 Idea: `this` = the object **before the dot**. So **temporarily put the function on the object**, call it with a dot, then remove it.

<details>
<summary><b>🔓 Show the polyfill</b> (try writing it yourself first in <code>02-this-call-apply-bind/exercise.js</code>)</summary>

```js
Function.prototype.myCall = function (context, ...args) {
  context = context == null ? globalThis : Object(context); // null/undefined → global; 5 → Number object
  const key = Symbol('fn');      // a unique key, so we never overwrite a real property
  context[key] = this;           // `this` here = the function myCall was called on
  const result = context[key](...args);  // called with a dot → `this` inside = context ✅
  delete context[key];           // clean up
  return result;
};

user.greet.myCall(admin, 'Yo', '!');   // 'Yo, Admin!'
```

- `myApply` = the same, but takes `args` as an array.
- `myBind` = `return function (...later) { return fn.myCall(context, ...early, ...later); }`

</details>

---

### 🪤 Traps

> 🪤 **`bind` is permanent.** Binding again does nothing:
> `user.greet.bind(admin).bind({ name: 'X' })('Hey', '!')` → `'Hey, Admin!'` (still Admin!)
>
> 🪤 **`bind` doesn't run anything.** `btn.onclick = obj.fn.bind(obj)` ✅ but `btn.onclick = obj.fn.call(obj)` ❌ runs it immediately and assigns the **result**.
>
> 🪤 **Passing `null` as `this`:** fine when the function doesn't use `this` (`Math.max.apply(null, arr)`).

---

### 🟨 Step 4: The interview answer

### 🗣️ Say this in the interview

> 🎬 **Open with:** "All three let me **set `this`** explicitly when calling a function."
>
> 1️⃣ **call:** runs the function **immediately**; arguments passed **one by one**.
>
> 2️⃣ **apply:** also runs **immediately**; arguments passed **as an array**.
>
> 3️⃣ **bind:** does **not** run it; returns a **new function** with `this` **permanently** fixed, and can pre-fill arguments.
>
> 4️⃣ **Why we need them:** `this` depends on how a function is called, so it gets **lost** in callbacks and timers, and they let us **borrow methods** between objects.
>
> 🎯 **Close with:** "I use **bind** for callbacks and event handlers, and **call/apply** to borrow a method or pass a specific `this` once."

### 🎤 Follow-ups (try first, then click)

<details>
<summary><b>What happens if you bind a function twice?</b></summary>

The **first** `bind` wins. A bound function's `this` can't be changed again, not even by `call` or `apply`. (Only `new` can override it.)

</details>

<details>
<summary><b>Is <code>apply</code> still needed now that we have spread (<code>...</code>)?</b></summary>

Rarely. `fn.apply(ctx, arr)` can be written as `fn.call(ctx, ...arr)`, and `Math.max.apply(null, arr)` as `Math.max(...arr)`. You'll still see `apply` in older code and in polyfill questions.

</details>

<details>
<summary><b>What does <code>this</code> become if you pass a number, like <code>fn.call(5)</code>?</b></summary>

In **strict mode**, `this` is exactly `5`. In sloppy mode, it's wrapped into a `Number` object. `null`/`undefined` become the global object in sloppy mode, and stay `null`/`undefined` in strict mode.

</details>

### ✅ Self-check

<details>
<summary>1. What's the output? <code>const o = { x: 1, getX: function () { return this.x; } }; const f = o.getX; console.log(f.call({ x: 7 }));</code></summary>

`7`. `call` sets `this` to `{ x: 7 }` for that one run.

</details>

<details>
<summary>2. You wrote <code>setTimeout(counter.increment, 1000)</code> and <code>this.count</code> is <code>undefined</code>. Fix it.</summary>

`setTimeout(counter.increment.bind(counter), 1000)`. The timer calls the function without `counter.` in front, so `this` was lost; `bind` locks it.

</details>

<details>
<summary>3. Which one would you use to get the max of an array in old (ES5) code?</summary>

`apply`: `Math.max.apply(null, arr)`, because `apply` takes the arguments as an array.

</details>

📖 **Go deeper:** [02-this-call-apply-bind/learn.md](02-this-call-apply-bind/learn.md) · practise the polyfills: `02-this-call-apply-bind/exercise.js` → `npm test -- 02`

[⬆ Back to contents](#-contents)

</details>

---
---

## Q2. Classes, Static Methods and Prototypes (the Fruits question)

<details open class="q">
<summary><b>🔽 Click to collapse / expand this question</b></summary>

<sub>🏷️ **JavaScript** · ⏱️ 10 min read (from scratch) · 🔗 Builds on: Q1 (`call`) · 📅 Asked: 2026-12-16</sub>

> 💬 **The exact question:** *"Create a `Fruits` class with two methods, `getTaste` and `getColor`. One of them should be **static**. Invoke them correctly. Then call a function **without creating the class**."*

> ### ⚡ In 10 seconds
> **Instance method** → lives on the **prototype**, called on an **object**: `apple.getColor()`.
> **Static method** → lives on the **class itself**, called on the **class**: `Fruits.getTaste('lemon')`.
> A `class` is just a nicer way to write a **constructor function + prototype**.

> 🗺️ **Your route:** 🟦 1. Class basics → 🟩 2. Static vs instance → 🟨 3. Prototypes from scratch → 🟧 4. The same thing without `class` → 🟥 5. Calling without an object → 🎤 6. The interview answer

---

### 🟦 Step 1: Class basics in 30 seconds

🧠 **Picture it:** a **class** is a **cookie cutter** 🍪. Each **object** (instance) is a cookie made with it.
`new` = "press the cutter and make a new cookie."

```js
class Fruits {
  constructor(name, color) {   // runs once for every `new Fruits(...)`
    this.name = name;          // `this` = the new object being created
    this.color = color;
  }
}

const apple = new Fruits('Apple', 'red');   // { name: 'Apple', color: 'red' }
const lemon = new Fruits('Lemon', 'yellow');
```

---

### 🟩 Step 2: Static vs instance methods

> 🔑 **The question to ask:** *"Does this method need **one specific fruit's** data?"*
> **Yes** → instance method. **No** (it's general, about fruits overall) → **static** method.

| Method | Needs a specific fruit? | Make it |
|---|---|---|
| `getColor()` → "Apple is red" | ✅ yes, uses `this.name` and `this.color` | **instance** |
| `getTaste('lemon')` → "sour" | ❌ no, it's a general lookup by name | **static** |

🧠 **Picture it:**
- 🍪 **Instance method** = something **each cookie** can tell you about itself ("I'm chocolate flavour").
- 🏭 **Static method** = something the **bakery** knows ("we make 3 flavours"). You ask the bakery, not a cookie.

#### ✅ The answer code

```js
class Fruits {
  constructor(name, color) {
    this.name = name;
    this.color = color;
  }

  // 🍪 INSTANCE method: uses this fruit's own data
  getColor() {
    return `${this.name} is ${this.color}`;
  }

  // 🏭 STATIC method: belongs to the class, no object needed
  static getTaste(name) {
    const tastes = { apple: 'sweet', lemon: 'sour', mango: 'sweet' };
    return tastes[name.toLowerCase()] ?? 'unknown';
  }
}
```

#### 📞 Invoking them correctly

```js
const apple = new Fruits('Apple', 'red');

apple.getColor();          // ✅ 'Apple is red'       → instance method, called on the OBJECT
Fruits.getTaste('Lemon');  // ✅ 'sour'               → static method, called on the CLASS

apple.getTaste('Lemon');   // ❌ TypeError: apple.getTaste is not a function
Fruits.getColor();         // ❌ TypeError: Fruits.getColor is not a function
```

| | Call it on | `this` inside it is | Can use `this.name`? |
|---|---|---|---|
| 🍪 instance `getColor` | an object: `apple.getColor()` | that object (`apple`) | ✅ |
| 🏭 static `getTaste` | the class: `Fruits.getTaste()` | the class (`Fruits`) | ❌ there's no specific fruit |

> 💡 **Real-world static methods you already use:** `Math.max()`, `Array.isArray()`, `Object.keys()`, `Date.now()`, `Promise.all()`. You never write `new Math()`.

---

### 🟨 Step 3: Prototypes from scratch

Why does `apple.getColor()` work if `getColor` isn't inside `apple`? Let's look:

```js
console.log(apple);                          // { name: 'Apple', color: 'red' }: no getColor here!
Object.hasOwn(apple, 'getColor');            // false
```

#### 🔗 The hidden link

> ⚡ **In one line:** every object has a **hidden link** to another object called its **prototype**. If a property isn't found on the object, JS **follows the link** and looks there.

🧠 **Picture it: asking your family 👨‍👩‍👧**
You don't know a recipe → you ask **your parent** → they don't know → they ask **the grandparent** → … until someone knows, or there's nobody left to ask.

```
 apple                     Fruits.prototype              Object.prototype            null
┌──────────────────┐      ┌───────────────────┐        ┌──────────────────┐
│ name: 'Apple'    │ ───▶ │ getColor()        │ ─────▶ │ toString()       │ ─────▶ 🚫
│ color: 'red'     │      │ constructor       │        │ hasOwnProperty() │
└──────────────────┘      └───────────────────┘        └──────────────────┘
  "own" properties          shared by ALL fruits         shared by ALL objects
```

```js
apple.getColor();   // not on apple → found on Fruits.prototype ✅
apple.toString();   // not on apple → not on Fruits.prototype → found on Object.prototype ✅
apple.fly();        // searched the whole chain → nowhere → TypeError
```

This path is called the **prototype chain**.

#### 🧳 Where each kind of method actually lives

| What | Stored on | Shared? |
|---|---|---|
| `name`, `color` (from the constructor) | **each object** | ❌ every fruit has its own |
| `getColor` (instance method) | **`Fruits.prototype`** | ✅ one copy shared by all fruits |
| `getTaste` (static method) | **`Fruits` itself** | (not on the chain at all) |

```js
Object.getPrototypeOf(apple) === Fruits.prototype;  // true: the hidden link
apple.getColor === lemon.getColor;                  // true: the SAME shared function (saves memory)
Object.hasOwn(Fruits, 'getTaste');                  // true: static lives on the class itself
typeof Fruits;                                      // 'function' 🤯 a class IS a function
```

#### 🤯 `prototype` vs `__proto__` (a classic confusion)

| | Who has it | What it is |
|---|---|---|
| `Fruits.prototype` | **functions/classes** | the object that **future instances will link to** |
| `apple.__proto__` (better: `Object.getPrototypeOf(apple)`) | **every object** | the link **this object follows** |

They point to the **same object**: `Object.getPrototypeOf(apple) === Fruits.prototype`.

---

### 🟧 Step 4: The same thing WITHOUT `class` syntax

Before ES6 (2015) there was no `class` keyword. Interviewers love asking you to write it the old way, because it shows you understand prototypes:

```js
// 1. Constructor function (does the constructor's job)
function Fruits(name, color) {
  this.name = name;
  this.color = color;
}

// 2. Instance method → put it on the PROTOTYPE (shared by all fruits)
Fruits.prototype.getColor = function () {
  return `${this.name} is ${this.color}`;
};

// 3. "Static" method → put it on the FUNCTION itself
Fruits.getTaste = function (name) {
  const tastes = { apple: 'sweet', lemon: 'sour', mango: 'sweet' };
  return tastes[name.toLowerCase()] ?? 'unknown';
};

const mango = new Fruits('Mango', 'yellow');
mango.getColor();          // 'Mango is yellow'
Fruits.getTaste('mango');  // 'sweet'
```

| `class` syntax | Is really |
|---|---|
| `constructor(name) {...}` | `function Fruits(name) {...}` |
| `getColor() {...}` | `Fruits.prototype.getColor = function () {...}` |
| `static getTaste() {...}` | `Fruits.getTaste = function () {...}` |

> 🎯 **Remember:** `class` is **syntactic sugar**: a nicer way to write the same prototype mechanics.

---

### 🟥 Step 5: Calling a function WITHOUT creating an object

There are **3 ways**, depending on what the interviewer means:

**1️⃣ Static method: designed to be called without an object** ⭐

```js
Fruits.getTaste('apple');   // 'sweet': no `new` needed at all
```

**2️⃣ Borrow the instance method from the prototype with `call` (Q1!)**

```js
Fruits.prototype.getColor.call({ name: 'Banana', color: 'yellow' });  // 'Banana is yellow'
//          ↑ grab the shared method     ↑ give it any object as `this`
```

No `new Fruits(...)` was created. We used `call` to choose `this`.

**3️⃣ Call it straight on the prototype (works, but `this` is the prototype)**

```js
Fruits.prototype.getColor();   // 'undefined is undefined': the prototype has no name/color
```

> 🎁 **Bonus: make an object linked to the prototype without running the constructor**
> ```js
> const kiwi = Object.create(Fruits.prototype);   // linked to the prototype, constructor NOT called
> kiwi.name = 'Kiwi'; kiwi.color = 'green';
> kiwi.getColor();   // 'Kiwi is green'
> ```

---

### 🪤 Traps

> 🪤 **A class can't be called without `new`:** `Fruits('Apple')` → ❌ `TypeError: Class constructor Fruits cannot be invoked without 'new'`.
> (An old-style constructor *function* called without `new` silently breaks instead: `this` is `undefined` in strict mode, or the global object in sloppy mode.)
>
> 🪤 **Static methods aren't on instances:** `apple.getTaste()` fails. Reach it through the class, or `apple.constructor.getTaste()`.
>
> 🪤 **Methods in the constructor aren't shared:** `this.getColor = function () {}` inside the constructor creates a **new copy for every object**. Put methods on the prototype instead.

---

### 🎤 Step 6: The interview answer

### 🗣️ Say this in the interview

> 🎬 **Open with:** "`getColor` should be an **instance** method because it needs a specific fruit's data, and `getTaste` can be **static** because it's a general lookup."
>
> 1️⃣ **Invoke:** instance on an object, `apple.getColor()`; static on the class, `Fruits.getTaste('lemon')`.
>
> 2️⃣ **Where they live:** instance methods are stored once on **`Fruits.prototype`** and shared; static methods are stored on the **class itself**.
>
> 3️⃣ **Prototype chain:** `apple` doesn't have `getColor`, so JS follows its prototype link to `Fruits.prototype` and finds it there.
>
> 4️⃣ **Without creating an object:** call the static method directly, or borrow the instance method with `Fruits.prototype.getColor.call({...})`.
>
> 🎯 **Close with:** "A `class` is sugar over a **constructor function + prototype**, and I can write it either way."

### 🎤 Follow-ups (try first, then click)

<details>
<summary><b>Can a static method call an instance method?</b></summary>

Only if you give it an **object**: `static describe(fruit) { return fruit.getColor(); }`. Inside a static method, `this` is the class, not a fruit, so `this.getColor()` won't work.

</details>

<details>
<summary><b>Are static methods inherited by child classes?</b></summary>

Yes. `class Citrus extends Fruits {}` → `Citrus.getTaste('lemon')` works, because the child **class itself** is linked to the parent class.

</details>

<details>
<summary><b>When should a method be static?</b></summary>

When it doesn't need instance data: **utility/helper** functions (`Fruits.isValidName(n)`), **factory** methods (`User.fromJSON(json)`), **counters/registries** shared across all instances. Rule: if you never use `this.something`, it's probably static.

</details>

### ✅ Self-check

<details>
<summary>1. Where is <code>getColor</code> stored: on <code>apple</code>, <code>Fruits.prototype</code>, or <code>Fruits</code>?</summary>

On **`Fruits.prototype`**. `apple` only has `name` and `color`; it finds `getColor` through the prototype chain.

</details>

<details>
<summary>2. What does <code>typeof Fruits</code> return, and why?</summary>

`'function'`. A class is a special function under the hood (a constructor function with prototype methods).

</details>

<details>
<summary>3. Rewrite <code>static count()</code> without class syntax.</summary>

`Fruits.count = function () { ... };`: a static method is just a property on the constructor function.

</details>

📖 **Go deeper:** [03-prototypes/learn.md](03-prototypes/learn.md) · practise `myNew`, `myObjectCreate`: `03-prototypes/exercise.js` → `npm test -- 03`

[⬆ Back to contents](#-contents)

</details>

---
---

## Q3. Arrow Functions vs Regular Functions

<details open class="q">
<summary><b>🔽 Click to collapse / expand this question</b></summary>

<sub>🏷️ **JavaScript** · ⏱️ 4 min read · 🔗 Builds on: Q1 (`this`, call/apply/bind), Q2 (prototypes, `new`) · 📅 Asked: 2026-12-15</sub>

> ### ⚡ In 10 seconds
> An arrow function **has no `this` of its own**: it borrows `this` from where it was **written**.
> A regular function gets `this` from **how it's called**. Everything else is a smaller difference.

### 🧠 Picture it

> 🪞 A **regular function** is like a **mirror**: it reflects whoever stands in front of it (whoever **calls** it).
> 📸 An **arrow function** is like a **photograph**: it captured `this` at the moment it was **created**, and it never changes.

### 🗣️ Say this in the interview

> 🎬 **Open with:** "The biggest difference is how they handle **`this`**."
>
> 1️⃣ **`this`:** a regular function gets `this` from **how it's called**. An arrow has **no `this` of its own**; it uses the outer scope's.
>
> 2️⃣ **Can't be changed:** `call`, `apply` and `bind` can't change an arrow's `this`.
>
> 3️⃣ **What arrows don't have:** `arguments`, `new`, `prototype`, generators.
>
> 4️⃣ **Syntax:** shorter, with implicit return: `x => x * 2`.
>
> 🎯 **Close with:** "So I use arrows for **callbacks**, and regular functions for **methods and constructors**."

### 📊 The full comparison

| | 🔵 Regular function | 🟢 Arrow function |
|---|---|---|
| `this` | **dynamic**: decided by the call | **lexical**: copied from the outer scope, forever |
| `call` / `apply` / `bind` can change `this` | ✅ yes | ❌ no (arguments still pass through) |
| `arguments` object | ✅ yes | ❌ no → use `(...args)` |
| Usable with `new` | ✅ yes | ❌ TypeError |
| Has `prototype` | ✅ yes | ❌ no |
| Can be a generator (`function*`) | ✅ yes | ❌ no |
| Hoisting | declarations are fully hoisted | stored in `const`/`let` → can't call before that line |
| Implicit return | ❌ needs `return` | ✅ `x => x * 2` |

### 🔬 See it in code

```js
const user = {
  name: 'Raaz',

  regular() { return this.name; },   // 🔵 called as user.regular() → this = user
  arrow: () => this.name,            // 🟢 this = outer scope (NOT user)

  delayed() {
    setTimeout(function () { console.log(this.name); }, 0); // 🔵 undefined: called by the timer, not by user
    setTimeout(() => console.log(this.name), 0);            // 🟢 'Raaz': borrows delayed()'s this
  },
};

user.regular();  // 'Raaz'
user.arrow();    // undefined
user.delayed();  // undefined, then 'Raaz'
```

```js
function Regular() { console.log(arguments.length); }
const Arrow = (...args) => args.length;

new Regular(1, 2);  // 2
new Arrow();        // ❌ TypeError: Arrow is not a constructor

const bound = (() => this).bind({ x: 1 });
bound();            // still the outer `this`: bind is ignored for arrows
```

### 🎯 When to use which

| ✅ Reach for an **arrow** 🟢 | ✅ Reach for a **regular function** 🔵 |
|---|---|
| callbacks: `map`, `filter`, `then`, `setTimeout` | object methods that use `this` |
| inside a method when you want to keep its `this` | constructors / prototype methods |
| React event handlers and inline callbacks | DOM listeners where `this` should be the element |
| short one-liners | generators, or code that needs `arguments` |

### 🪤 Traps

> 🪤 **Arrow as an object method:** `const obj = { a: 10, f: () => this.a }; obj.f();` → **`undefined`**. The arrow never sees `obj`.
>
> 🪤 **Returning an object:** `() => { id: 1 }` returns `undefined` (the braces are read as a function body). Write `() => ({ id: 1 })`.

### 🎤 Follow-ups (try first, then click)

<details>
<summary><b>Why did React class components use arrow functions as class fields?</b></summary>

`handleClick = () => {...}` is created **per instance** with `this` permanently bound to that instance. So passing `onClick={this.handleClick}` never loses `this`. The cost is a new function per instance (slightly more memory) instead of one shared prototype method.

</details>

<details>
<summary><b>Can you change an arrow function's <code>this</code> with <code>call</code>?</b></summary>

No. `call`/`apply`/`bind` still pass the **arguments**, but the `this` value you give is **ignored**. An arrow's `this` is fixed when it's created.

</details>

### ✅ Self-check

<details>
<summary>1. What does <code>[1, 2].map(function () { return this; }, { k: 1 })</code> return? And with an arrow instead?</summary>

Regular function: `[{k:1}, {k:1}]` (the 2nd argument of `map` sets `this`). Arrow function: the **outer** `this` twice, because the `thisArg` is ignored.

</details>

<details>
<summary>2. Can you call an arrow function before the line that defines it?</summary>

No. It lives in a `const`/`let`, so it's in the **Temporal Dead Zone** until that line runs → `ReferenceError`.

</details>

📖 **Go deeper:** [02-this-call-apply-bind/learn.md](02-this-call-apply-bind/learn.md) · "Arrow functions (quick primer)" in [JS-Interview-Guide.md](JS-Interview-Guide.md), chapter 3

[⬆ Back to contents](#-contents)

</details>

---
---

## Q4. Pure Functions (and the "API that always returns 100" trap)

<details open class="q">
<summary><b>🔽 Click to collapse / expand this question</b></summary>

<sub>🏷️ **JavaScript / Functional programming** · ⏱️ 6 min read · 🔗 Builds on: nothing · 📅 Asked: 2026-12-16</sub>

> 💬 **The exact question:** *"What are pure functions?"* → **Follow-up:** *"If a function makes an API call that **always** returns the same value, 100, is it still pure?"*

> ### ⚡ In 10 seconds
> A **pure function** follows 2 rules: **(1) same input → same output, always** and **(2) no side effects**.
> The API version is **NOT pure**. A network call is a **side effect**, and the result depends on the **outside world**, not just the inputs.

---

### 🧠 Picture it

> 🧮 **A pure function is a calculator.** `2 + 2` gives `4` today, tomorrow, offline, on any machine. And pressing `=` doesn't change anything else in the world.
>
> 📞 **An impure function is phoning a friend.** The answer depends on them (mood, network, whether they pick up), and the call itself **does** something: their phone rings, your bill goes up.

---

### 📜 The two rules

| Rule | Means | Breaks it ❌ |
|---|---|---|
| 1️⃣ **Deterministic** | output depends **only on the arguments** | `Math.random()`, `Date.now()`, reading a global variable, reading a DB/API/file |
| 2️⃣ **No side effects** | it changes **nothing outside itself** | changing arguments, writing globals, `console.log`, DOM updates, saving to a DB, **network requests**, timers |

> 🔑 **The "replace test" (referential transparency):** can you replace the call with its result **everywhere** and the program behaves **exactly** the same? If yes → pure.

---

### 🔬 See it in code

```js
// ✅ PURE: same input → same output, touches nothing else
function add(a, b) { return a + b; }
function applyDiscount(price, percent) { return price - (price * percent) / 100; }
function addItem(cart, item) { return [...cart, item]; }   // returns a NEW array
```

```js
// ❌ IMPURE examples: spot why
let total = 0;
function addToTotal(x) { total += x; return total; }   // changes outside state (side effect)

function addItemBad(cart, item) { cart.push(item); return cart; } // mutates the argument

function greet(name) { return `Hi ${name} at ${Date.now()}`; }   // different output every call

function getRandomFruit() { return fruits[Math.floor(Math.random() * 3)]; } // random

function log(x) { console.log(x); return x; }   // printing is a side effect
```

---

### 🤔 The follow-up: "the API always returns 100. Is it pure?"

```js
async function getPrice() {
  const res = await fetch('/api/price');   // the server "always" returns 100
  const data = await res.json();
  return data.price;                       // 100
}
```

#### ❌ No, it is **not** pure. Here's why:

| # | Reason | Explanation |
|---|---|---|
| 1️⃣ | **The network call is a side effect** | the request **does something** in the outside world: the server logs it, counts it against rate limits, may write to a DB, may cost money |
| 2️⃣ | **The output doesn't depend only on the inputs** | it depends on the **server**. "Always 100" is today's server behaviour, not a promise the function can keep |
| 3️⃣ | **It can fail** | network down, timeout, 500 error → it **throws** instead of returning 100. Same input, different outcome |
| 4️⃣ | **Fails the replace test** | replacing `getPrice()` with `100` **changes** the program: the network request no longer happens |
| 5️⃣ | **Not even the same value** | it returns a **new Promise** each call, not the number 100 |

> 🎯 **Key sentence:** *"Purity isn't about the value happening to be the same. It's about the function **guaranteeing** it using only its inputs, with **no effect** on the outside world."*

#### ✅ How to make the logic pure

Keep the I/O at the **edges** and pass the data **in**:

```js
// 🧼 pure core: easy to test, no mocks needed
function calculateTotal(price, qty, discountPercent) {
  return price * qty * (1 - discountPercent / 100);
}

// 🌐 impure shell: does the I/O, then calls the pure core
async function checkout(qty) {
  const price = await getPrice();               // side effect lives here
  return calculateTotal(price, qty, 10);        // pure
}
```

This pattern is called **"functional core, imperative shell"**.

---

### 🌟 Why pure functions matter

| Benefit | Why |
|---|---|
| 🧪 **Easy to test** | no mocks: `expect(add(2, 3)).toBe(5)` |
| 🔮 **Predictable** | no hidden dependencies, no "works on my machine" |
| ⚡ **Cacheable (memoization)** | same input = same output, so the result can be stored and reused |
| 🧵 **Safe to run in parallel** | they don't share or change state |
| ⚛️ **React & Redux need them** | **reducers must be pure**; component **render must be pure** (side effects go in `useEffect`) |

---

### 🪤 Traps

> 🪤 **Pure ≠ idempotent.** An **idempotent** operation gives the same *result state* when repeated (HTTP `GET`, `PUT`, `DELETE`), but it can still have side effects. `GET /price` is idempotent, yet calling it is **not** pure.
>
> 🪤 **Mutating an argument makes it impure**, even if it returns the right value: `arr.sort()` sorts **in place**. Use `[...arr].sort()` or `arr.toSorted()`.
>
> 🪤 **Reading an outer variable that can change** makes it impure: `const rate = 0.1` (a constant) is fine; `let rate` that changes later is not.

---

### 🗣️ Say this in the interview

> 🎬 **Open with:** "A pure function **always returns the same output for the same input** and has **no side effects**."
>
> 1️⃣ **Examples:** `add(a, b)` is pure; anything using `Math.random`, `Date.now`, globals, mutation, logging or I/O is impure.
>
> 2️⃣ **The API case is NOT pure:** the network request is a **side effect**, and the result depends on an **external server**, not on the inputs.
>
> 3️⃣ **"Always 100" isn't a guarantee:** the server can change, the request can fail, and it returns a new Promise each time.
>
> 4️⃣ **Replace test:** I can't swap the call for `100` without changing behaviour, because the request would disappear.
>
> 🎯 **Close with:** "So I keep business logic pure and push I/O to the edges. That's also why React reducers and render functions must be pure."

### 🎤 Follow-ups (try first, then click)

<details>
<summary><b>Is a function that uses <code>console.log</code> pure?</b></summary>

Strictly, **no**: writing to the console is a side effect. In practice people treat debug logging as harmless, but in an interview, give the strict answer and mention that nuance.

</details>

<details>
<summary><b>Why must a React component's render be pure?</b></summary>

React may render a component **many times** (Strict Mode double-renders in development, concurrent rendering can pause and restart). If render had side effects (API calls, mutations), they'd run unpredictably. Side effects belong in **event handlers** or **`useEffect`**.

</details>

<details>
<summary><b>Can a pure function call another function?</b></summary>

Yes, **if that function is also pure**. One impure call inside makes the whole thing impure.

</details>

### ✅ Self-check

<details>
<summary>1. Pure or not? <code>const double = arr => arr.map(x => x * 2);</code></summary>

**Pure.** `map` returns a **new** array and doesn't touch the original.

</details>

<details>
<summary>2. Pure or not? <code>function getUser(id) { return users[id]; }</code> where <code>users</code> is a global that other code changes.</summary>

**Not pure.** The output depends on outside state that can change. Pass `users` in as an argument to make it pure.

</details>

📖 **Go deeper:** [05-functional/learn.md](05-functional/learn.md), section 3 (pure functions)

[⬆ Back to contents](#-contents)

</details>

---
---

## Q5. The SOLID Principles

<details open class="q">
<summary><b>🔽 Click to collapse / expand this question</b></summary>

<sub>🏷️ **Design / Architecture** · ⏱️ 15 min read (full guide from scratch) · 🔗 Builds on: Q2 (classes, prototypes), Q3 (arrow functions) · 📅 Asked: 2026-12-15</sub>

> ### ⚡ In 10 seconds
> **SOLID = 5 rules for writing classes and modules that are easy to change, test and extend.**
> One job per class · extend without editing · children keep the parent's promises · small interfaces · depend on abstractions.

> 🗺️ **Your route through this guide**
> **Part 1** 🟦 Prerequisites (7 basic ideas) → **Part 2** 🟩 The 5 principles → **Part 3** 🟨 The interview answer

### 🧠 Picture it

> 🍽️ Think of a **well-run restaurant**:
> - **S**: chef cooks, waiter serves, cashier bills. Nobody does everything.
> - **O**: adding a new dish means adding a recipe, not rebuilding the kitchen.
> - **L**: any trained waiter can replace another, and the service still works.
> - **I**: the waiter's handbook doesn't include the chef's knife techniques.
> - **D**: the kitchen orders "tomatoes" (an abstraction), not "tomatoes from farmer Ravi only".

---

### 🟦 Part 1: Prerequisites

SOLID talks about **classes, interfaces and dependencies**. Get these 7 ideas first and the rest becomes easy.

> ⏩ **Already read Q2?** Then 1️⃣ and 2️⃣ are a quick recap. Skim them and start properly at 3️⃣ Abstraction.

#### 1️⃣ Class & object

A **class** is a blueprint; an **object** is a thing built from it.

```js
class Car {
  constructor(brand) { this.brand = brand; }       // data
  drive() { return `${this.brand} is driving`; }    // behaviour (a method)
}
const myCar = new Car('Honda');   // object (instance)
myCar.drive();                    // 'Honda is driving'
```

#### 2️⃣ Inheritance (`extends`)

A child class **gets everything** from its parent and can add to it or **override** it.

```js
class ElectricCar extends Car {
  charge() { return 'charging'; }
  drive() { return `${this.brand} drives silently`; }   // override
}
```

#### 3️⃣ Abstraction: show WHAT, hide HOW

> ⚡ **In one line:** abstraction means using something through a **simple surface** without knowing the **messy details** behind it.

🧠 **Picture it: driving a car 🚗**

| What you see (the simple surface) | What's hidden (the details) |
|---|---|
| steering wheel, accelerator, brake | fuel injection, gears, pistons, ABS sensors |
| you think: "**press the brake → the car stops**" | you never think about brake fluid pressure |

You can drive **any** car, petrol, diesel or electric, because they all give you the **same simple controls**. That's abstraction.

> 🏧 One more: at an **ATM** you press "Withdraw ₹500". You don't know how it talks to the bank's servers, and you don't need to.

**In code: the same idea**

❌ **Without abstraction:** the caller has to know every detail

```js
// Every place that takes a payment repeats all of this 😰
const order = await razorpay.orders.create({ amount: 500 * 100, currency: 'INR' });
const signature = crypto.createHmac('sha256', SECRET).update(order.id + '|' + paymentId).digest('hex');
if (signature !== receivedSignature) throw new Error('Payment tampered');
```

✅ **With abstraction:** hide the details behind one simple method

```js
class RazorpayGateway {
  async charge(amount) {
    // all the messy Razorpay details live HERE, in one place
    const order = await razorpay.orders.create({ amount: amount * 100, currency: 'INR' });
    /* ...signature checks... */
    return order.id;
  }
}

// The caller only knows WHAT it does: "charge this amount". Not HOW.
const paymentId = await gateway.charge(500);
```

> 🎯 **Remember:** abstraction = **a simple button in front of complicated machinery.**
> The caller presses the button (`charge(500)`); the class worries about the machinery.

---

#### 4️⃣ Interface: the abstraction written down as a promise

Now suppose you have **several** payment providers. How does the rest of your code know they all have that same simple button?

You write down a **promise**: "anything that wants to be a payment gateway **must have** a `charge(amount)` method." That written promise is an **interface**.

> ⚡ **In one line:** an interface is a **list of methods** something promises to have. It has **no code inside**, just the names and shapes.

🧠 **Picture it: a wall socket 🔌**

| | |
|---|---|
| The **socket shape** | = the **interface** (the promise: "two pins, this size") |
| Phone charger, laptop, kettle | = **classes** that keep the promise (they have the right plug) |
| The wall | = **your code**: it doesn't care **which** device, only that it fits |

**In code (TypeScript has a real `interface` keyword)**

```ts
// 1. The promise: just method names and types, NO implementation
interface PaymentGateway {
  charge(amount: number): Promise<string>;
}

// 2. Classes that KEEP the promise ("implements")
class RazorpayGateway implements PaymentGateway {
  async charge(amount: number) { /* Razorpay details */ return 'rzp_123'; }
}
class StripeGateway implements PaymentGateway {
  async charge(amount: number) { /* Stripe details */ return 'stripe_456'; }
}

// 3. Your code depends ONLY on the promise, not on Razorpay or Stripe
async function checkout(gateway: PaymentGateway, amount: number) {
  return gateway.charge(amount);
}

checkout(new RazorpayGateway(), 500);  // ✅ fits the socket
checkout(new StripeGateway(), 500);    // ✅ fits the socket
```

> 🛑 If `StripeGateway` forgot the `charge` method, TypeScript would show an **error before the code even runs**. The promise is checked for you.

**🦆 And in plain JavaScript?**

JavaScript has **no `interface` keyword**. It uses **duck typing**:

> 🦆 *"If it walks like a duck and quacks like a duck, it's a duck."*
> → If an object **has a `charge()` method**, JS lets you use it as a payment gateway. Nobody checks a written promise.

```js
const fakeGateway = { charge: async () => 'test_789' };  // not a class, no "implements"
checkout(fakeGateway, 500);                               // ✅ works: it has charge()
```

The promise still exists, but **only in your head and your docs**. If something lacks `charge()`, you find out at **runtime** (a crash), not before.

**📊 Abstraction vs interface: the difference**

| | 🎭 Abstraction | 📜 Interface |
|---|---|---|
| What is it? | an **idea**: hide the HOW, show the WHAT | a **tool**: write down exactly which methods must exist |
| Analogy | the car's simple pedals | the standard pedal layout every car maker must follow |
| In code | a class with a simple method hiding details | `interface PaymentGateway { charge(...) }` |
| Relationship | the **goal** | one **way to achieve** that goal |

> 🔗 **Why SOLID cares:** the **I** in SOLID is about keeping interfaces **small**, and the **D** says your code should depend on the **interface** (the socket), not on Razorpay or Stripe (the devices). Keep this section in mind for both.

#### 5️⃣ Polymorphism

**Same method name, different behaviour** depending on the object. No `if/else` per type.

```js
class Dog { speak() { return 'Woof'; } }
class Cat { speak() { return 'Meow'; } }

[new Dog(), new Cat()].forEach(a => console.log(a.speak()));  // Woof, Meow
```

#### 6️⃣ Composition vs inheritance

| 🧬 Inheritance: **is-a** | 🧩 Composition: **has-a** |
|---|---|
| `ElectricCar` **is a** `Car` | a `Car` **has an** `Engine` |
| `class B extends A` | `this.engine = engine` (pass a part in) |
| tightly linked to the parent | flexible: swap the part |

> 💡 Modern advice: **prefer composition over inheritance.** Most SOLID fixes use it.

#### 7️⃣ Coupling & cohesion

| Word | Meaning | You want |
|---|---|---|
| 🔗 **Coupling** | how much one piece **depends on** another | **LOW**: change one thing without breaking others |
| 🎯 **Cohesion** | how well the code **inside** one piece belongs together | **HIGH**: one class, one clear job |

> ✅ **You're ready.** Every SOLID principle is a different way to get **low coupling + high cohesion**.

---

### 🟩 Part 2: The 5 principles

| | Principle | Remember it as |
|---|---|---|
| **S** | Single Responsibility | 👨‍🍳 one class, one job |
| **O** | Open/Closed | 🧩 add new code, don't edit working code |
| **L** | Liskov Substitution | 🔁 a child must work wherever its parent works |
| **I** | Interface Segregation | ✂️ many small interfaces, not one giant one |
| **D** | Dependency Inversion | 🔌 depend on the socket, not the power station |

---

#### 🅂 Single Responsibility Principle

> 📜 **"A class should have only one reason to change."**

🧠 **Picture it:** one person working as chef, waiter and cashier. A new menu, a new card machine, a new seating plan: every change lands on that same overloaded person.

❌ **Before: one class doing four jobs**

```js
class UserService {
  async register(data) {
    if (!data.email.includes('@')) throw new Error('Invalid email');   // 1️⃣ validation
    const hash = await bcrypt.hash(data.password, 12);
    await db.query('INSERT INTO Users ...', [data.email, hash]);       // 2️⃣ database
    await smtp.send(data.email, 'Welcome!');                           // 3️⃣ email
    console.log(`User ${data.email} registered`);                      // 4️⃣ logging
  }
}
// Changing the DB, the email provider, the validation rules or the logging all edit THIS class.
```

✅ **After: one class per responsibility**

```js
class UserValidator  { validate(data)  { /* rules only */ } }
class UserRepository { create(user)    { /* SQL only */ } }
class EmailService   { sendWelcome(to) { /* email only */ } }

class UserService {                       // only coordinates the steps
  constructor(validator, repo, email) { Object.assign(this, { validator, repo, email }); }
  async register(data) {
    this.validator.validate(data);
    const user = await this.repo.create(data);
    await this.email.sendWelcome(user.email);
    return user;
  }
}
```

📍 **You already do this:** Express **routes → controllers → services → repositories**. In React, a `useUsers()` hook fetches the data and the component only displays it.

> 🪤 **Trap:** SRP doesn't mean "one method per class". It means **one reason to change**: one area of the business.

---

#### 🄾 Open/Closed Principle

> 📜 **"Open for extension, closed for modification."** Add behaviour by **adding** code, not by **editing** code that already works.

🧠 **Picture it:** you install a new app on your phone. You don't open up the phone and rewire it.

❌ **Before: every new provider edits the same function**

```js
function pay(method, amount) {
  if (method === 'razorpay') { /* ... */ }
  else if (method === 'stripe') { /* ... */ }
  else if (method === 'paypal') { /* ... */ }   // 😰 edit + retest this function every time
}
```

✅ **After: polymorphism + a lookup map**

```js
class RazorpayGateway { charge(amount) { return `razorpay:${amount}`; } }
class StripeGateway   { charge(amount) { return `stripe:${amount}`; } }

const gateways = {
  razorpay: new RazorpayGateway(),
  stripe: new StripeGateway(),
  // paypal: new PaypalGateway(),   ← 🎉 a new provider = ONE new class + ONE line
};

function pay(method, amount) {
  const gateway = gateways[method];
  if (!gateway) throw new Error(`Unsupported: ${method}`);
  return gateway.charge(amount);    // this function never changes again
}
```

📍 **You already do this:** **Express middleware** (add features with `app.use()` without touching Express), plugins, React components extended through **props and children**.

---

#### 🄻 Liskov Substitution Principle

> 📜 **"If B is a child of A, B must work anywhere A is used, without breaking anything."**

🧠 **Picture it:** a recipe says "use any milk". Full-fat, skimmed or oat milk should all work. A "milk" that explodes when heated breaks the promise.

❌ **Before: a child that breaks the parent's promise**

```js
class Bird { fly() { return 'flying'; } }

class Penguin extends Bird {
  fly() { throw new Error("Penguins can't fly"); }   // 💥 breaks the promise "every Bird can fly"
}

function letBirdsFly(birds) { birds.forEach(b => b.fly()); }
letBirdsFly([new Bird(), new Penguin()]);           // 💥 crash
```

✅ **After: model what each thing can really do**

```js
class Bird { eat() { return 'eating'; } }
class FlyingBird extends Bird { fly() { return 'flying'; } }

class Sparrow extends FlyingBird {}
class Penguin extends Bird { swim() { return 'swimming'; } }   // never promised to fly

function letBirdsFly(birds /* FlyingBird[] */) { birds.forEach(b => b.fly()); }   // ✅ safe
```

🚨 **Signs you're breaking LSP:**
- a child method **throws "not supported"** or does nothing
- the caller needs `if (x instanceof Penguin)` checks
- a child **demands more** (stricter inputs) or **returns something different** from its parent

📍 **In real code:** a `ReadOnlyCache extends Cache` whose `set()` throws, or a test mock that returns a different data shape than the real repository.

---

#### 🄸 Interface Segregation Principle

> 📜 **"Don't force a class to depend on methods it doesn't use."**

🧠 **Picture it:** a TV remote with 80 buttons when you use 5. Better: a simple remote for daily use, and a separate one for settings.

❌ **Before: one "fat" interface**

```ts
interface PaymentGateway {
  charge(amount: number): Promise<string>;
  refund(id: string): Promise<void>;
  createSubscription(plan: string): Promise<string>;
  generateInvoicePdf(id: string): Promise<Buffer>;
}

class UpiGateway implements PaymentGateway {
  charge(a: number) { /* ✅ */ }
  refund(id: string) { /* ✅ */ }
  createSubscription(): Promise<string> { throw new Error('Not supported'); }  // 😩 forced
  generateInvoicePdf(): Promise<Buffer>  { throw new Error('Not supported'); }  // 😩 forced
}
```

✅ **After: small interfaces; implement only what you support**

```ts
interface Chargeable   { charge(amount: number): Promise<string>; }
interface Refundable   { refund(id: string): Promise<void>; }
interface Subscribable { createSubscription(plan: string): Promise<string>; }

class UpiGateway    implements Chargeable, Refundable {}
class StripeGateway implements Chargeable, Refundable, Subscribable {}

function checkout(gateway: Chargeable) { /* needs ONLY charge() */ }
```

📍 **In React:** don't pass a whole 30-field `user` object to a component that only shows `name`. Pass `name`. Small props mean easier reuse and fewer re-renders.

> 🔗 **Connection:** fat interfaces **cause** "not supported" methods, and those **break Liskov**. I and L often show up together.

---

#### 🄳 Dependency Inversion Principle

> 📜 **"High-level code should not depend on low-level code. Both should depend on abstractions."**

| Term | Example |
|---|---|
| 🏛️ **High-level** (business logic) | `OrderService`: "place an order" |
| ⚙️ **Low-level** (technical details) | `MySqlDatabase`, `RazorpaySdk`, `SendGridMailer` |
| 🔌 **Abstraction** (the contract between them) | `OrderRepository`, `PaymentGateway`, `Mailer` |

🧠 **Picture it:** a lamp doesn't care which **power station** makes the electricity. It depends on the **socket**. Switch power stations and the lamp still works.

❌ **Before: business logic welded to the details**

```js
const razorpay = require('./razorpaySdk');
const mysql = require('./mysqlDb');

class OrderService {
  async placeOrder(order) {
    await razorpay.charge(order.amount);   // 😰 switch to Stripe → edit business logic
    await mysql.insert('orders', order);   // 😰 switch to MongoDB → edit business logic
  }                                        // 😰 unit test → needs real Razorpay + MySQL
}
```

✅ **After: depend on abstractions; pass the details in from outside** (this technique is called *dependency injection*)

```js
class OrderService {
  constructor({ paymentGateway, orderRepo }) {   // 🔌 abstractions come IN
    this.paymentGateway = paymentGateway;
    this.orderRepo = orderRepo;
  }
  async placeOrder(order) {
    const paymentId = await this.paymentGateway.charge(order.amount);
    return this.orderRepo.save({ ...order, paymentId });
  }
}

// 🏭 app startup decides the details
const service = new OrderService({ paymentGateway: new RazorpayGateway(), orderRepo: new MySqlOrderRepo() });

// 🧪 unit test: fake details, no network or DB
const testService = new OrderService({
  paymentGateway: { charge: async () => 'pay_123' },
  orderRepo: { save: async (o) => o },
});
```

```
  BEFORE                                   AFTER
  OrderService ──▶ Razorpay                OrderService ──▶ «PaymentGateway» ◀── Razorpay / Stripe
               └─▶ MySQL                                └─▶ «OrderRepo»      ◀── MySQL / MongoDB
  (business depends on details)            (everyone depends on the abstraction ↑ the arrows "invert")
```

> 🪤 **Don't mix up these three:**
>
> | | What it is |
> |---|---|
> | **Dependency Inversion** (DIP) | the **principle**: depend on abstractions |
> | **Dependency Injection** (DI) | the **technique**: pass dependencies in from outside |
> | **Inversion of Control** (IoC) | the **bigger idea**: a framework creates and wires objects for you (NestJS, Angular) |

---

### 🟨 Part 3: The interview answer

### 🗣️ Say this in the interview

> 🎬 **Open with:** "SOLID is five design principles that keep code **easy to change, test and extend**."
>
> 🅂 **Single Responsibility:** one class, one reason to change, like separate controllers, services and repositories.
>
> 🄾 **Open/Closed:** add features by **adding** code, not editing tested code, like a new payment class instead of another `if/else`.
>
> 🄻 **Liskov Substitution:** a child class must work wherever its parent works, with no "not supported" surprises.
>
> 🄸 **Interface Segregation:** small, focused interfaces, so no class implements methods it doesn't need.
>
> 🄳 **Dependency Inversion:** business logic depends on **abstractions**, not concrete SDKs. I do that with dependency injection.
>
> 🎯 **Close with:** "Together they give **low coupling and high cohesion**."

> ⭐ **Bonus: add a project example (it impresses interviewers)**
>
> - 🧾 The Insight IAS order service only calls `paymentGateway.charge()`.
> - 🔌 Gateway-specific code lives in its own class.
> - ✅ Adding a provider didn't touch the order logic, and tests use a fake gateway.
>
> *(Adjust this to what you actually built.)*

### 📊 One-glance cheat sheet

| | 👃 Smell (problem) | 🛠️ Fix |
|---|---|---|
| **S** | a giant class/file that changes for every reason | split by responsibility |
| **O** | a growing `if/else` / `switch` on types | polymorphism, strategy map, plugins |
| **L** | a child throws "not supported"; `instanceof` checks | better hierarchy, or composition |
| **I** | classes with empty or throwing methods | small interfaces |
| **D** | `new ConcreteThing()` / direct SDK imports in business logic | inject abstractions |

### 🎤 Follow-ups (try first, then click)

<details>
<summary><b>Which principle matters most day to day?</b></summary>

**S** and **D**. Clear layers (controller → service → repository) plus injected dependencies give you most of the benefit: readable code and easy unit tests.

</details>

<details>
<summary><b>Can SOLID be overused?</b></summary>

Yes. Too many tiny classes and interfaces make simple code hard to follow. Apply SOLID where change is **likely** (payments, notifications, storage, third-party APIs), and keep simple code simple (**KISS**, **YAGNI**: "You Aren't Gonna Need It").

</details>

<details>
<summary><b>Does SOLID apply to React / functional code?</b></summary>

Yes, in spirit:
- **S:** hooks and components with one job.
- **O:** extend through props, children and composition.
- **I:** pass small props.
- **D:** inject dependencies through Context or props instead of importing them directly.

</details>

<details>
<summary><b>Composition or inheritance?</b></summary>

Prefer **composition**. Deep inheritance trees cause Liskov problems and tight coupling. Composing small parts is easier to change and test.

</details>

### ✅ Self-check

<details>
<summary>1. A <code>NotificationService</code> has a <code>switch</code> on <code>'email' | 'sms' | 'push'</code>, and the team keeps adding channels. Which principle is broken, and what's the fix?</summary>

**Open/Closed.** Make one class per channel with a shared `send()` method, register them in a map, and add new channels by adding a class.

</details>

<details>
<summary>2. <code>class Square extends Rectangle</code>, and setting the width also changes the height. Code that sets width=5, height=4 and expects area 20 gets 16. Which principle?</summary>

**Liskov Substitution.** The child breaks the parent's behaviour. Don't make `Square` extend `Rectangle`. Use separate classes (both could implement a `Shape` with `area()`).

</details>

<details>
<summary>3. A service does <code>const db = new MongoClient(...)</code> inside a method. Which principle, and why does it hurt?</summary>

**Dependency Inversion.** The business logic is tied to MongoDB: you can't swap it, and unit tests need a real database. Inject a repository instead.

</details>

📖 **Go deeper:** [25-testing-quality/learn.md](25-testing-quality/learn.md), sections 8–10 (SOLID, DI, design patterns) · [03-prototypes/learn.md](03-prototypes/learn.md) for classes and inheritance

[⬆ Back to contents](#-contents)

</details>

---
---

## Q6. Dependency Injection

<details open class="q">
<summary><b>🔽 Click to collapse / expand this question</b></summary>

<sub>🏷️ **Design / Architecture** · ⏱️ 5 min read · 🔗 Builds on: Q5 (classes, interfaces, the "D" in SOLID) · 📅 Asked: 2026-12-15</sub>

> ### ⚡ In 10 seconds
> **Don't create your dependencies, receive them.** A class gets its database, mailer or payment gateway **passed in** instead of doing `new Something()` inside. That makes it swappable and testable.

### 🧠 Picture it

> 🔋 A **TV remote with a battery slot** vs one with a battery **soldered in**.
> With the slot (injection), you can use any brand, swap it when it's dead, or put in a test battery.
> Soldered in (hard-wired), you're stuck with it forever.

### 🗣️ Say this in the interview

> 🎬 **Open with:** "Dependency injection means a class **receives** its dependencies instead of **creating** them."
>
> 1️⃣ **Example:** `UserService` gets a `userRepo` and a `mailer` through its constructor; no `new MongoRepo()` inside.
>
> 2️⃣ **Swappable:** MongoDB → SQL, or SendGrid → SES, without touching the service.
>
> 3️⃣ **Testable:** in unit tests, I pass in mocks.
>
> 🎯 **Close with:** "It's the technique behind SOLID's **Dependency Inversion** principle."

### 🔬 See it in code

```js
// ❌ WITHOUT DI: hard-wired. Can't test without a real DB and email server
class UserService {
  async register(data) {
    const user = await new MongoUserRepo().create(data);
    await new SendGridMailer().send(user.email, 'Welcome');
    return user;
  }
}
```

```js
// ✅ WITH DI: dependencies come in through the constructor
class UserService {
  constructor({ userRepo, mailer }) {
    this.userRepo = userRepo;
    this.mailer = mailer;
  }
  async register(data) {
    const user = await this.userRepo.create(data);
    await this.mailer.send(user.email, 'Welcome');
    return user;
  }
}

// 🏭 Production wiring: the "composition root" (app startup)
const userService = new UserService({ userRepo: new MongoUserRepo(), mailer: new SesMailer() });

// 🧪 Unit test: inject fakes, no DB, no email server
const mailer = { send: jest.fn() };
const service = new UserService({ userRepo: { create: async (d) => ({ id: 1, ...d }) }, mailer });
await service.register({ email: 'a@x.com' });
expect(mailer.send).toHaveBeenCalledWith('a@x.com', 'Welcome');
```

### 📊 Three ways to inject

| Style | How | Used |
|---|---|---|
| ⭐ **Constructor injection** | `new UserService({ repo, mailer })` | most common |
| 🧷 **Parameter injection** | `createUser(data, { repo })` | functions, small modules |
| 🔧 **Setter / property injection** | `service.setMailer(m)` after creation | rare |

| ✅ Benefits | ⚠️ Costs |
|---|---|
| easy unit testing with mocks | more wiring code at startup |
| swap implementations without editing the class | overkill for tiny scripts |
| every dependency is visible in the constructor | |

### 🪤 Traps

> 🪤 **Hidden dependency:** `const db = require('./db')` at the top of a service is **not** injection. It's hard-wired, so tests need `jest.mock(...)` tricks. With DI you just pass a fake.
>
> 🪤 **DI ≠ DIP:** injection is the **technique**; Dependency Inversion is the **principle** it serves (see Q5).

### 🎤 Follow-ups (try first, then click)

<details>
<summary><b>What is a DI container / IoC container?</b></summary>

A library that **creates and wires** dependencies automatically, so you don't write all the `new` calls yourself. Examples: **NestJS** (`@Injectable()` plus constructor types), Angular, InversifyJS, awilix. That's **Inversion of Control**: the framework builds your objects, not you.

</details>

<details>
<summary><b>Is there DI in React?</b></summary>

Yes. **Context** is a form of DI: components receive values (theme, auth, an API client) from a Provider instead of importing them directly. Passing callbacks or services as **props** is DI too.

</details>

### ✅ Self-check

<details>
<summary>1. Your <code>ReportService</code> calls <code>new Date()</code> inside, and your tests fail on different days. How could DI help?</summary>

Inject a **clock**: `new ReportService({ now: () => new Date() })`. In tests, pass `now: () => new Date('2026-01-01')`. Time is a dependency too!

</details>

📖 **Go deeper:** Q5 above (SOLID, especially **D**) · [25-testing-quality/learn.md](25-testing-quality/learn.md), sections 8–9

[⬆ Back to contents](#-contents)

</details>

---
---

## Q7. TypeScript: Record and Omit

<details open class="q">
<summary><b>🔽 Click to collapse / expand this question</b></summary>

<sub>🏷️ **TypeScript** · ⏱️ 6 min read · 🔗 Builds on: Q5 (interfaces) · 📅 Asked: 2026-12-16</sub>

> ### ⚡ In 10 seconds
> **`Record<Keys, Value>`** → builds an object type: "**these keys**, each with **this value type**".
> **`Omit<Type, Keys>`** → copies a type **without** some keys: "a User, but **no password**".
> Both are built-in **utility types**: tools that create **new types from existing ones**.

---

### 🟦 Mini prerequisites (2 minutes)

**1️⃣ A type describes the shape of data**

```ts
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}
```

**2️⃣ A union of literal values: "only one of these exact strings"**

```ts
type Role = 'admin' | 'teacher' | 'student';
const r: Role = 'admin';    // ✅
const x: Role = 'hacker';   // ❌ error
```

**3️⃣ `keyof`: "the names of the keys, as a union"**

```ts
type UserKeys = keyof User;   // 'id' | 'name' | 'email' | 'password'
```

**4️⃣ Utility type = a "type function"**: you give it types in `< >`, it gives back a new type. Like a function, but for types.

---

### 🗂️ `Record<Keys, Value>`

> 📜 **Means:** an object whose keys are `Keys` and whose every value is `Value`.

🧠 **Picture it:** a **form with fixed fields** 📋. You choose the field names (keys) and what goes in every field (value type).

```ts
type Role = 'admin' | 'teacher' | 'student';

// Every role MUST have an entry, and every value is a string[]
const permissions: Record<Role, string[]> = {
  admin:   ['read', 'write', 'delete'],
  teacher: ['read', 'write'],
  student: ['read'],
};
// ❌ Forget 'student' → error: Property 'student' is missing
// ❌ Add 'guest'      → error: 'guest' does not exist in type
```

**More everyday uses:**

```ts
const scores: Record<string, number> = { math: 90, english: 85 };   // any string key → number

type Status = 'pending' | 'paid' | 'failed';
const statusColor: Record<Status, string> = { pending: 'orange', paid: 'green', failed: 'red' };

const usersById: Record<number, User> = {};   // a lookup table by id
```

🔍 **How it's built** (good to say in the interview):

```ts
type Record<K extends keyof any, T> = { [P in K]: T };
//                                     ↑ "for every key P in K, the value is T" (a mapped type)
```

| `Record<Role, X>` | Index signature `{ [key: string]: X }` |
|---|---|
| **fixed** set of keys, all **required** | **any** string key |
| catches a missing or extra key ✅ | no check on which keys exist |

---

### ✂️ `Omit<Type, Keys>`

> 📜 **Means:** take `Type` and **remove** the listed keys.

🧠 **Picture it:** a **photocopy with some lines covered** with tape 📄✂️. Same document, minus the parts you hid.

```ts
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

type PublicUser = Omit<User, 'password'>;
// → { id: number; name: string; email: string }   ✅ safe to send to the frontend

type NewUser = Omit<User, 'id'>;
// → { name; email; password }   ✅ the client doesn't send an id; the DB creates it

type UserPreview = Omit<User, 'password' | 'email'>;   // remove several keys with a union
```

**Real backend example:**

```ts
function toPublic(user: User): PublicUser {
  const { password, ...rest } = user;   // drop the password at runtime too
  return rest;
}
```

🔍 **How it's built:**

```ts
type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;
// "pick every key of T except K"
```

---

### 📊 The family: compare quickly

| Utility | Does | Example result |
|---|---|---|
| **`Omit<User, 'password'>`** | **remove** these keys | id, name, email |
| `Pick<User, 'id' \| 'name'>` | **keep only** these keys | id, name |
| `Partial<User>` | make **all** keys optional | for PATCH/update bodies |
| `Required<User>` | make all keys required | |
| `Readonly<User>` | make all keys read-only | |
| **`Record<K, V>`** | **build** an object type from keys + value | lookup maps, configs |

```ts
type UpdateUser = Partial<Omit<User, 'id'>>;   // 🔥 combo: any field optional, but id can't be changed
```

---

### 🪤 Traps

> 🪤 **`Omit` doesn't check that the key exists.** `Omit<User, 'pasword'>` (typo!) gives **no error**, and the password stays in. Double-check the spelling, or use `Pick` for an allow-list.
>
> 🪤 **`Record<string, X>` claims every key exists.** `scores['history']` has type `number`, but it's really `undefined` at runtime. Turn on `noUncheckedIndexedAccess`, or use `Partial<Record<...>>`.
>
> 🪤 **Types disappear at runtime.** `Omit<User, 'password'>` doesn't remove the password from real data. You must still drop it in code (like `toPublic` above).

---

### 🗣️ Say this in the interview

> 🎬 **Open with:** "Both are built-in TypeScript utility types that create new types from existing ones."
>
> 1️⃣ **Record:** `Record<K, V>` builds an object type with keys `K` and values of type `V`, like `Record<Role, string[]>` for a permissions map. With a union of keys, **every key is required**.
>
> 2️⃣ **Omit:** `Omit<T, K>` copies type `T` **without** keys `K`, like `Omit<User, 'password'>` for a safe API response.
>
> 3️⃣ **How they work:** Record is a mapped type `{ [P in K]: V }`; Omit is `Pick` + `Exclude`.
>
> 🎯 **Close with:** "I often combine them, like `Partial<Omit<User, 'id'>>` for update payloads."

### 🎤 Follow-ups (try first, then click)

<details>
<summary><b>Omit vs Pick: when do you use which?</b></summary>

**Pick** = an allow-list (keep only these). **Omit** = a block-list (remove these). For **security-sensitive** shapes (API responses), Pick is safer: a newly added secret field won't leak automatically.

</details>

<details>
<summary><b>What's the difference between <code>Omit</code> and <code>Exclude</code>?</b></summary>

**`Omit`** works on **object types** (removes properties). **`Exclude`** works on **unions** (removes members): `Exclude<'a' | 'b' | 'c', 'a'>` → `'b' | 'c'`.

</details>

### ✅ Self-check

<details>
<summary>1. Type a map from HTTP status names <code>'ok' | 'notFound' | 'error'</code> to numbers.</summary>

`const codes: Record<'ok' | 'notFound' | 'error', number> = { ok: 200, notFound: 404, error: 500 };`

</details>

<details>
<summary>2. Create a type for a product form where the server sets <code>id</code> and <code>createdAt</code>.</summary>

`type ProductForm = Omit<Product, 'id' | 'createdAt'>;`

</details>

📖 **Go deeper:** [20-typescript/learn.md](20-typescript/learn.md), section 8 (utility types)

[⬆ Back to contents](#-contents)

</details>

---
---

## Q8. Calling a Child Component's Method from the Parent

<details open class="q">
<summary><b>🔽 Click to collapse / expand this question</b></summary>

<sub>🏷️ **React** · ⏱️ 6 min read · 🔗 Builds on: React basics (props, `useState`) · 📅 Asked: 2026-12-16</sub>

> ### ⚡ In 10 seconds
> **First choice:** don't call a method; **pass props** and let the child react (lift state up).
> **When you truly need a command** (focus, play, reset, open): **`useRef` + `forwardRef` + `useImperativeHandle`**, then `childRef.current.method()`.

---

### 🧭 The 3 directions of communication

```
           ┌───────────── props (data down) ─────────────┐
 PARENT ───┤                                              ├──▶ CHILD
           └── ref.current.method()  (commands down) ─────┘
 PARENT ◀──────────── callback props  (events up) ─────────── CHILD
```

| Direction | Tool |
|---|---|
| Parent → child **data** | props |
| Child → parent | callback props: `onSave={handleSave}` |
| Parent → child **command** (this question) | **ref + `useImperativeHandle`** |

---

### 🟩 Approach 1 (preferred): control it with props

React is **declarative**: describe *what* the UI should be, not *call* functions to change it.

```jsx
function Parent() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open</button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
```

> 🧠 **Picture it:** instead of shouting "**open!**" at the modal, the parent says "**the modal's state is: open**", and the modal follows.

---

### 🟨 Approach 2: `useRef` + `forwardRef` + `useImperativeHandle` ⭐ (the answer they want)

Use it for **imperative actions** that don't fit props well: focus an input, play/pause a video, reset a form, scroll to a position, start an animation.

```jsx
import { forwardRef, useImperativeHandle, useRef, useState } from 'react';

// 👶 CHILD: decides which methods the parent may call
const Counter = forwardRef(function Counter(props, ref) {
  const [count, setCount] = useState(0);

  useImperativeHandle(ref, () => ({
    reset() { setCount(0); },               // ← exposed to the parent
    increment() { setCount(c => c + 1); },  // ← exposed to the parent
  }), []);

  return <p>Count: {count}</p>;
});

// 👨 PARENT: holds a ref and calls the child's methods
function Parent() {
  const counterRef = useRef(null);

  return (
    <>
      <Counter ref={counterRef} />
      <button onClick={() => counterRef.current.increment()}>+1</button>
      <button onClick={() => counterRef.current.reset()}>Reset child</button>
    </>
  );
}
```

**The 3 pieces:**

| Piece | Job |
|---|---|
| 📌 `useRef` (parent) | a box that will hold the child's methods: `counterRef.current` |
| 🔀 `forwardRef` (child) | lets a function component **receive** a `ref` prop |
| 🎛️ `useImperativeHandle` (child) | defines **exactly what** goes into that box: only `reset` and `increment`, nothing else |

> 🆕 **React 19:** `ref` is a normal prop, so `forwardRef` is no longer needed:
> `function Counter({ ref }) { useImperativeHandle(ref, () => ({ ... })); ... }`

---

### 🟧 Approach 3: class components (older code)

```jsx
class Child extends React.Component {
  sayHi() { alert('Hi from child'); }
  render() { return <div>Child</div>; }
}

function Parent() {
  const childRef = useRef(null);
  return (
    <>
      <Child ref={childRef} />
      <button onClick={() => childRef.current.sayHi()}>Call child</button>
    </>
  );
}
```

A ref to a class component gives you **the instance itself**, so every method is callable.

---

### 🪤 Traps

> 🪤 **`ref.current` is `null` before the child mounts.** Call it in event handlers or effects, not during render. Use `ref.current?.reset()` if unsure.
>
> 🪤 **Don't overuse it.** If you find yourself calling `setX` on a child through a ref, that state probably belongs in the **parent** (lift state up).
>
> 🪤 **Expose a small API, not everything.** `useImperativeHandle` hides the child's internals. That's the point (encapsulation).

---

### 🗣️ Say this in the interview

> 🎬 **Open with:** "My first choice is to **lift state up** and control the child through props, because React is declarative."
>
> 1️⃣ **When I need a command** like focus, reset or play, I use a **ref**.
>
> 2️⃣ **Parent:** creates `const childRef = useRef()` and passes `ref={childRef}`.
>
> 3️⃣ **Child:** wraps itself in **`forwardRef`** and uses **`useImperativeHandle`** to expose only specific methods.
>
> 4️⃣ **Call it:** `childRef.current.reset()` from an event handler. In React 19, `ref` is a plain prop, so `forwardRef` isn't needed.
>
> 🎯 **Close with:** "For child-to-parent I use **callback props**, and for siblings I lift state up or use Context."

### 🎤 Follow-ups (try first, then click)

<details>
<summary><b>How does a child talk to its parent?</b></summary>

**Callback props.** The parent passes a function (`onChange={handleChange}`), and the child calls it with data (`props.onChange(value)`).

</details>

<details>
<summary><b>Why use <code>useImperativeHandle</code> instead of passing the ref straight to the DOM element?</b></summary>

Passing the ref to `<input ref={ref} />` exposes the **whole DOM node**, so the parent could do anything with it. `useImperativeHandle` exposes a **limited, custom API** (`focus`, `clear`), keeping the child in control.

</details>

<details>
<summary><b>How do two sibling components communicate?</b></summary>

**Lift the shared state** to their common parent and pass it down as props. For far-apart components, use **Context** or a state library (Redux Toolkit, Zustand).

</details>

### ✅ Self-check

<details>
<summary>1. The parent wants to focus an input inside a custom <code>&lt;SearchBox /&gt;</code>. What do you write in the child?</summary>

`forwardRef` + `useImperativeHandle(ref, () => ({ focus: () => inputRef.current.focus() }))`, where `inputRef` is the child's own ref on the `<input>`. The parent calls `searchRef.current.focus()`.

</details>

📖 **Go deeper:** [13-react/learn.md](13-react/learn.md) (useRef, sections 10 and 17) · [16-react-advanced/learn.md](16-react-advanced/learn.md), section 11 (forwardRef)

[⬆ Back to contents](#-contents)

</details>

---
---

## Q9. Hydration in React

<details open class="q">
<summary><b>🔽 Click to collapse / expand this question</b></summary>

<sub>🏷️ **React (SSR)** · ⏱️ 4 min read · 🔗 Builds on: React basics only · 📅 Asked: 2026-12-15</sub>

> ### ⚡ In 10 seconds
> The server sends **ready-made HTML** (fast to show, but not clickable). **Hydration** = React loads in the browser, **matches** that HTML and **attaches event handlers and state**, so the page comes alive.

### 🧠 Picture it

> 💧 The name says it: the server sends a **dried** page (it looks complete but can't do anything).
> React **adds water**: JavaScript, events, state. Now it's a **living** app.
>
> 🏠 Or: the server delivers a **fully furnished house**, and hydration is the electrician who **connects the wiring**. Nothing gets rebuilt; it just starts working.

### 🗣️ Say this in the interview

> 🎬 **Open with:** "Hydration is how a server-rendered page becomes interactive."
>
> 1️⃣ **SSR:** the server sends ready-made HTML, so content shows fast but isn't clickable yet.
>
> 2️⃣ **Hydrate:** React loads in the browser and **matches** its components to that HTML.
>
> 3️⃣ **Attach:** it adds **event handlers and state**, reusing the DOM instead of rebuilding it.
>
> 4️⃣ **Mismatch:** if the server HTML differs from the first browser render, React warns.
>
> 🎯 **Close with:** "After hydration, it's a normal React app."

### 🔬 See it in action

```
 🖥️ SERVER                              🌐 BROWSER
 render <App/> → HTML  ───────────▶  shows HTML instantly  (👀 visible, ❌ not clickable)
                                          │
                                     JS bundle downloads
                                          │
                                     hydrateRoot()  💧  → events attached  (✅ interactive)
```

```js
// CSR: build the DOM from scratch
createRoot(document.getElementById('root')).render(<App />);

// SSR: reuse the server's HTML and attach interactivity
import { hydrateRoot } from 'react-dom/client';
hydrateRoot(document.getElementById('root'), <App />);
```

### 🪤 Traps: hydration mismatch

| 💥 Cause | 🛠️ Fix |
|---|---|
| `Date.now()`, `Math.random()`, `toLocaleString()` during render | create it on the server and pass it as a prop, or set it in `useEffect` |
| `window`, `localStorage`, `navigator` during render | read them inside `useEffect` (runs only in the browser) |
| invalid HTML nesting (`<div>` inside `<p>`) | fix the markup; the browser "repairs" it differently |

```jsx
// ❌ Server and client print different times → mismatch
function Clock() { return <p>{new Date().toLocaleTimeString()}</p>; }

// ✅ Same output on both sides first, then update in the browser
function Clock() {
  const [time, setTime] = useState(null);
  useEffect(() => setTime(new Date().toLocaleTimeString()), []);
  return <p>{time ?? '--:--'}</p>;
}
```

### 🎤 Follow-ups (try first, then click)

<details>
<summary><b>Why use SSR + hydration instead of plain CSR?</b></summary>

**Faster first paint** and **better SEO**: content is in the HTML immediately. The cost: the page **looks** ready before it **is** ready (buttons don't respond until hydration finishes), and the server does more work.

</details>

<details>
<summary><b>What is selective / progressive hydration?</b></summary>

React 18 + streaming SSR + `<Suspense>`: parts of the page **hydrate independently** instead of all at once, and React **prioritises the part the user interacts with**. Slow sections don't block the rest.

</details>

<details>
<summary><b>How do Server Components change hydration?</b></summary>

Server Components (Next.js App Router) run **only on the server** and send **no JavaScript**, so they **don't need hydration** at all. Only `'use client'` components hydrate → smaller bundles and faster interactivity.

</details>

### ✅ Self-check

<details>
<summary>1. A page shows a different random banner on refresh, and the console says "Text content does not match server-rendered HTML". Why?</summary>

`Math.random()` ran **twice**: once on the server and once during hydration. The results differ → mismatch. Pick the banner on the server and pass it down, or choose it in `useEffect`.

</details>

📖 **Go deeper:** [16-react-advanced/learn.md](16-react-advanced/learn.md), section 10

[⬆ Back to contents](#-contents)

</details>

---
---

## Q10. Claude Code: What Are the Different Modes?

<details open class="q">
<summary><b>🔽 Click to collapse / expand this question</b></summary>

<sub>🏷️ **AI-assisted development** · ⏱️ 5 min read · 🔗 Builds on: nothing · 📅 Asked: 2026-12-16</sub>

> ### ⚡ In 10 seconds
> **Claude Code** is Anthropic's **agentic coding tool**: it reads your codebase, edits files and runs commands, with **your permission**.
> Its **permission modes** control how much it can do without asking: **Default → Accept edits → Plan mode**, plus **Auto** and **Bypass** for special cases. Press **Shift+Tab** to cycle.

> ⚠️ Claude Code changes fast. Before an interview, glance at `/help` and the official docs for the latest names.

---

### 🧠 Picture it

> 🚗 Think of a **driving instructor** sitting next to a learner (Claude):
> - **Default:** the learner asks before every turn.
> - **Accept edits:** small moves are fine without asking; big ones still need a yes.
> - **Plan mode:** the learner only **reads the map and plans the route**; the car doesn't move.
> - **Bypass:** the learner drives alone, only on a **closed test track** (a sandbox).

---

### 🎛️ The permission modes

| Mode | What Claude can do | When I use it |
|---|---|---|
| 🛡️ **Default** | **asks permission** before editing files or running commands | normal work, unfamiliar repos |
| ✏️ **Accept edits** | edits files **without asking**; still asks before risky commands | I trust the plan and will review the diff afterwards |
| 🗺️ **Plan mode** | **read-only**: explores the code and proposes a **plan**; no edits until I approve | ⭐ any non-trivial feature, refactor or bug hunt |
| 🤖 **Auto** (newer) | a safety check decides which actions can run without asking | long tasks where I don't want constant prompts |
| ⚠️ **Bypass permissions** | no prompts at all (`--dangerously-skip-permissions`) | **only** inside an isolated container/sandbox, never on my real machine |

**How to switch:**

```bash
# in a session:  press Shift+Tab to cycle  →  default ▸ accept edits ▸ plan mode
claude --permission-mode plan        # start directly in plan mode
```

Teams can also set a default mode and allow/deny rules in **`.claude/settings.json`**.

---

### 🧩 Other things people call "modes"

| "Mode" | What it is |
|---|---|
| 💬 **Interactive** vs ⚙️ **headless** | `claude` opens a chat session; `claude -p "fix lint errors"` runs once and prints the result: good for **scripts and CI** |
| 🖥️ **Where it runs** | terminal (CLI), **VS Code / JetBrains** extensions, desktop app, web |
| 🧠 **Thinking / effort** | how hard the model reasons before answering (more effort = slower but deeper) |

---

### 🗣️ Say this in the interview

> 🎬 **Open with:** "Claude Code has **permission modes** that control how much it can do without asking me."
>
> 1️⃣ **Default:** it asks before every file edit or command.
>
> 2️⃣ **Accept edits:** it edits files freely, but still asks before risky commands.
>
> 3️⃣ **Plan mode:** read-only. It researches and proposes a plan, and I approve before any code changes.
>
> 4️⃣ **Bypass:** no prompts, only for sandboxed environments. I switch modes with **Shift+Tab**.
>
> 🎯 **Close with:** "For anything non-trivial, I **start in plan mode**, review the plan, then let it implement."

### 🎤 Follow-ups (try first, then click)

<details>
<summary><b>Why start in plan mode?</b></summary>

It's cheap to fix a **plan** and expensive to fix **code**. Plan mode forces Claude to read the relevant files first, and lets me catch a wrong approach (wrong layer, missing edge case) before anything is written.

</details>

<details>
<summary><b>Is bypass mode safe?</b></summary>

Only in an **isolated** environment (a container or VM without secrets or production access). On a real machine it can run any command without asking, which is a security risk.

</details>

[⬆ Back to contents](#-contents)

</details>

---
---

## Q11. Claude Code: Skills and Spec Files

<details open class="q">
<summary><b>🔽 Click to collapse / expand this question</b></summary>

<sub>🏷️ **AI-assisted development** · ⏱️ 7 min read · 🔗 Builds on: Q10 · 📅 Asked: 2026-12-16</sub>

> ### ⚡ In 10 seconds
> A **skill** = a **reusable instruction pack** (a folder with a `SKILL.md`) that teaches Claude **how to do one kind of task** your way. Claude uses it **automatically** when relevant, or you call it with **`/skill-name`**.
> A **spec file** = a **written plan of a feature** (requirements, design, tasks, acceptance criteria) that Claude **builds against**.

---

### 🧠 Picture it

> 📒 **Skill = a recipe card** in the kitchen. "How we make our biryani." Any cook (Claude) follows it whenever biryani is ordered.
> 📐 **Spec = the architect's blueprint** for **one specific house**. You build that house from it, once.

| | 📒 Skill | 📐 Spec file |
|---|---|---|
| Answers | "**How** do we do this kind of task?" | "**What** exactly are we building now?" |
| Lifetime | reused for **many** tasks | for **one** feature |
| Example | "how to add a new API endpoint in our project" | "payment retry feature: requirements + tasks" |

---

### 📒 Part 1: Skills

#### What a skill looks like

```
.claude/skills/
└── api-endpoint/
    ├── SKILL.md          ← required: instructions + a short description
    ├── template.ts       ← optional: files the skill can use
    └── checklist.md      ← optional: extra reference, read only when needed
```

```markdown
---
name: api-endpoint
description: Use when adding a new REST endpoint to the Express API. Follows our route → controller → service structure.
---

# Adding an API endpoint

1. Add the route in `src/routes/<resource>.routes.ts` with auth + zod validation middleware.
2. The controller only handles req/res; put business logic in `src/services/`.
3. Throw `AppError(message, status)`. Never send errors directly from the service.
4. Add a Supertest test in `tests/<resource>.test.ts` for success, 400 and 401.
5. Update the OpenAPI doc in `docs/openapi.yaml`.
```

#### Where skills live

| Location | Shared with |
|---|---|
| `.claude/skills/<name>/SKILL.md` (in the repo) | **the whole team** via Git ⭐ |
| `~/.claude/skills/<name>/SKILL.md` | only me, in every project |
| inside a **plugin** | anyone who installs the plugin |

#### How do you invoke a skill? (they asked this)

| Way | How |
|---|---|
| 🤖 **Automatically** | Claude sees every skill's **name + description**. When your request matches ("add an endpoint for orders"), it loads and follows that skill |
| ⌨️ **Explicitly** | type **`/api-endpoint`** (the skill's name as a slash command), optionally with arguments |
| 🗣️ **By asking** | "use the api-endpoint skill to…" |

> 💡 **Why the description matters:** only the **short description** is loaded up front. The full instructions load **only when needed**, which keeps context small. A vague description means the skill is never picked.

#### Skill vs the other building blocks

| Tool | What it is | Example |
|---|---|---|
| 📄 **CLAUDE.md** | **always-on** project context, loaded every session | "we use pnpm, run `pnpm test`, TypeScript strict" |
| 📒 **Skill** | instructions loaded **only when the task needs them** | "how to write a DB migration" |
| 🤝 **Subagent** | a separate helper with its **own context** for a focused job | "a code-reviewer agent" |
| 🪝 **Hook** | a **guaranteed** script run on an event (not a suggestion) | "run Prettier after every file edit" |
| 🔌 **MCP server** | connects Claude to **external tools/data** | Jira, a database, a browser |

---

### 📐 Part 2: Spec files

> ⚠️ A spec file is **not a special Claude Code file type**. It's a **practice** called **spec-driven development**: you write *what* to build **before** the AI writes code.

#### A simple spec

```markdown
# Spec: Retry failed payment webhooks           (specs/payment-webhook-retry.md)

## Goal
Webhooks that fail are retried so no paid order stays "pending".

## Requirements
- Retry up to 5 times with exponential backoff (1m, 5m, 15m, 1h, 6h)
- Processing must be idempotent (same event id → processed once)
- After the final failure, alert on Slack and mark the order "needs_review"

## Design
- BullMQ queue `payment-webhooks`; worker in `src/workers/`
- New table `processed_events(event_id UNIQUE)`

## Acceptance criteria
- [ ] A duplicate event doesn't double-enrol the student
- [ ] Tests cover success, retry, and final failure

## Tasks
1. Migration for processed_events  2. Queue + worker  3. Alerting  4. Tests
```

#### The workflow

```
1. 🗺️ Plan mode → "read the payment module and draft a spec for X"
2. 👀 I review and edit the spec (this is where my judgment matters most)
3. 💾 Commit it → specs/feature-name.md (the team can review it like code)
4. 🛠️ "Implement @specs/feature-name.md task by task, with tests"
5. ✅ Check the result against the acceptance criteria
```

**Why it works:** the AI has a **clear target**, reviewers know the **intent**, and the spec stays as **documentation**. (Tools like GitHub Spec Kit and Kiro formalise this with `requirements.md`, `design.md` and `tasks.md`.)

---

### 🗣️ Say this in the interview

> 🎬 **Open with:** "A **skill** teaches Claude **how** to do a recurring task; a **spec** describes **what** to build for one feature."
>
> 1️⃣ **Skill:** a folder with a `SKILL.md`: a name, a description and step-by-step instructions, plus optional templates or scripts.
>
> 2️⃣ **Shared:** project skills live in `.claude/skills/` and are committed, so the whole team uses the same workflows.
>
> 3️⃣ **Invoking:** Claude picks a skill **automatically** when the description matches the task, or I call it explicitly with **`/skill-name`**.
>
> 4️⃣ **Spec file:** a markdown doc with requirements, design, tasks and acceptance criteria. I draft it in plan mode, review it, commit it, then have Claude implement against it.
>
> 🎯 **Close with:** "Skills give **consistency**; specs give **clarity**. Together they make AI output predictable."

### 🎤 Follow-ups (try first, then click)

<details>
<summary><b>What's the difference between a skill and CLAUDE.md?</b></summary>

**CLAUDE.md** is loaded in **every** session (keep it short: commands, conventions, architecture). A **skill** is loaded **only when a matching task comes up**, so it can hold detailed, task-specific steps without filling the context for every task.

</details>

<details>
<summary><b>How would you write a good skill description?</b></summary>

Say **when** to use it and **what** it covers, using words people actually type: *"Use when adding a REST endpoint to the Express API: routes, controller, service, validation and tests."* Vague descriptions ("API helper") rarely get picked.

</details>

[⬆ Back to contents](#-contents)

</details>

---
---

## Q12. Keeping a Team Aligned with AI-Assisted Development

<details open class="q">
<summary><b>🔽 Click to collapse / expand this question</b></summary>

<sub>🏷️ **AI-assisted development / Teamwork** · ⏱️ 6 min read · 🔗 Builds on: Q10, Q11 · 📅 Asked: 2026-12-16</sub>

> 💬 **The exact question:** *"When several developers work on the same product with AI-assisted development, how do you make sure everyone is on the same page?"*
> **My answer in the interview:** "We have a `CLAUDE.md` file for common context." ✅ Good start. Here's how to make it a **complete** answer.

> ### ⚡ In 10 seconds
> Put the team's knowledge **in the repo**, not in people's heads:
> **shared context** (CLAUDE.md) + **shared workflows** (skills) + **shared guardrails** (settings, hooks) + **shared plans** (specs) + **quality gates that don't trust the AI** (lint, tests, CI, human review).

---

### 🧠 Picture it

> 🎼 An **orchestra** 🎻: every musician (developer + their AI) is skilled, but they stay together because they share **the same sheet music** (CLAUDE.md, skills, specs), **the same conductor** (reviews and CI), and **the same tuning** (lint, format, tests).

---

### 🧱 The 5 layers

| Layer | What we share | How |
|---|---|---|
| 1️⃣ 📄 **Context** | stack, commands, architecture, conventions, "never do X" | **`CLAUDE.md`** committed at the root; smaller ones in sub-folders (`src/api/CLAUDE.md`); personal preferences stay in `~/.claude/CLAUDE.md` |
| 2️⃣ 📒 **Workflows** | *how* we add endpoints, migrations, tests, PRs | **skills** in `.claude/skills/`, subagents in `.claude/agents/`, or a **team plugin** |
| 3️⃣ 🛡️ **Guardrails** | what the AI may and may not do | **`.claude/settings.json`**: permission allow/deny rules (for example, deny reading `.env`), **hooks** (auto-format after edits, block dangerous commands), shared **`.mcp.json`** for tools |
| 4️⃣ 📐 **Intent** | what we're building and why | **spec files**, tickets, architecture decision records (ADRs) in the repo |
| 5️⃣ ✅ **Quality gates** | the same bar for every change, AI-written or not | ESLint + Prettier + TypeScript strict + tests in **CI**, **human code review** on every PR, AI review as an extra pass |

```
repo/
├── CLAUDE.md                  ← 1️⃣ shared context (committed)
├── src/api/CLAUDE.md          ← 1️⃣ area-specific context
├── .claude/
│   ├── settings.json          ← 3️⃣ permissions + hooks (committed)
│   ├── settings.local.json    ← personal, git-ignored
│   ├── skills/                ← 2️⃣ shared workflows
│   └── agents/                ← 2️⃣ shared subagents
├── .mcp.json                  ← 3️⃣ shared tool connections
└── specs/                     ← 4️⃣ feature specs
```

#### 📄 What goes in a good CLAUDE.md

```markdown
# Project: Insight IAS API
## Commands
- Dev: `npm run dev` · Test: `npm test` · Lint: `npm run lint`
## Architecture
- Express: routes → controllers → services → repositories (SQL Server, parameterised queries only)
## Conventions
- TypeScript strict; validate input with zod; throw AppError; never log tokens or passwords
## Don't
- Don't edit generated files in `src/generated/`
- Don't add a dependency without asking
```

> 💡 Keep it **short and specific**: it's loaded in every session. When the AI makes the same mistake twice, **add a line** to CLAUDE.md in the same PR.

#### 🔁 Process habits

- 🧩 **Small PRs**, one feature each. Easier to review AI-written code.
- 👀 **The author owns the code**: "the AI wrote it" is never an excuse. Review your own diff first.
- 📝 Mention AI use in the PR description where it helps reviewers.
- 🗣️ Share good prompts, skills and lessons in retros; turn repeated ones into skills.

---

### 🗣️ Say this in the interview

> 🎬 **Open with:** "The key is putting the team's knowledge **in the repo**, so every developer's AI gets the same context."
>
> 1️⃣ **Context:** a committed **CLAUDE.md** with commands, architecture and conventions, plus smaller ones per folder.
>
> 2️⃣ **Workflows:** shared **skills** for recurring tasks, so everyone adds an endpoint or migration the same way.
>
> 3️⃣ **Guardrails:** a shared **settings.json** with permissions and **hooks**, for example auto-formatting after edits and blocking access to secrets.
>
> 4️⃣ **Intent:** **specs** for features, reviewed before implementation.
>
> 5️⃣ **Quality gates:** lint, type-checks, tests in CI and **human review** on every PR, whether a person or the AI wrote the code.
>
> 🎯 **Close with:** "And we treat CLAUDE.md like code: when the AI repeats a mistake, we fix the instructions in a PR."

### 🎤 Follow-ups (try first, then click)

<details>
<summary><b>Why use hooks if CLAUDE.md already says "run the formatter"?</b></summary>

CLAUDE.md is **guidance**: the model usually follows it, but it isn't guaranteed. A **hook** is a script that **always** runs on an event (like after every file edit), so formatting or safety checks become **deterministic**.

</details>

<details>
<summary><b>How do you stop the AI from leaking secrets or touching production?</b></summary>

Deny rules in `.claude/settings.json` (for example, block reading `.env` files), secrets in a secret manager instead of the repo, no production credentials on dev machines, and hooks that block dangerous commands. Plus CI secret scanning.

</details>

[⬆ Back to contents](#-contents)

</details>

---
---

## Q13. How Do You Use Claude Code in Your Development? (Your Approach)

<details open class="q">
<summary><b>🔽 Click to collapse / expand this question</b></summary>

<sub>🏷️ **AI-assisted development** · ⏱️ 6 min read · 🔗 Builds on: Q10, Q11, Q12 · 📅 Asked: 2026-12-16</sub>

> ### ⚡ In 10 seconds
> **Explore → Plan → Implement → Verify → Review → Commit.**
> I give it context, make it plan first, work in small steps with tests, and **review every line**: the AI is my pair programmer, and **I own the code**.

> ✍️ Adjust the examples to your real experience. Interviewers can tell a lived workflow from a memorised one.

---

### 🧠 Picture it

> 👨‍✈️ I'm the **pilot**, the AI is the **co-pilot**. It handles a lot of the flying, but I set the destination, check the instruments, and I'm responsible for landing safely.

---

### 🔄 My workflow, step by step

| Step | What I do | Claude Code features |
|---|---|---|
| 1️⃣ 🔍 **Explore** | "Read the payment module and explain how webhooks are processed." | `@file` mentions, reading the codebase, subagents for wide searches |
| 2️⃣ 🗺️ **Plan** | ask for a plan or spec **before** any code; challenge it; fix the approach | **plan mode** (Shift+Tab), spec files |
| 3️⃣ 🧪 **Tests first** (when practical) | "Write failing tests for these acceptance criteria." | runs `npm test` itself |
| 4️⃣ 🛠️ **Implement in small steps** | one task at a time, not "build the whole feature" | accept-edits mode once the plan is approved |
| 5️⃣ ✅ **Verify** | tests, lint and type-check must pass; I run the app and try the feature myself | it runs commands and fixes failures |
| 6️⃣ 👀 **Review** | I read the full diff like a teammate's PR: edge cases, security, naming | AI code review as a second pass |
| 7️⃣ 📦 **Commit & PR** | clear commit message, small PR, human review | it can write the commit message / PR description |

---

### 🎯 Where it helps me most

| Task | Example |
|---|---|
| 🗺️ Understanding unfamiliar / legacy code | "Explain how results are calculated in this stored procedure." |
| 🧪 Writing tests | "Add Supertest tests for the 400 and 401 cases." |
| 🔧 Refactoring | "Extract this duplicated validation into middleware, keep behaviour the same." |
| 🐛 Debugging | paste an error or log → it traces the cause through the code |
| 📝 Docs & boilerplate | API docs, migration scripts, typed interfaces from JSON |

---

### 🧠 Habits that make it work well

- 🎯 **Be specific:** files, constraints, what "done" means. Vague prompts give vague code.
- 🧹 **Fresh context per task** (`/clear`) so old conversations don't confuse new work.
- ⏪ **Checkpoints:** if it goes the wrong way, rewind instead of piling on fixes.
- 🌳 **Parallel work:** separate sessions in separate **git worktrees** for independent tasks.
- 🧱 **Teach it once:** when it repeats a mistake, update **CLAUDE.md** or a **skill**.
- 🔐 **Never** paste secrets or production data; keep sensitive files on the deny list.

---

### 🗣️ Say this in the interview

> 🎬 **Open with:** "I use Claude Code like a pair programmer, with a fixed loop: **explore, plan, implement, verify**."
>
> 1️⃣ **Explore:** I first ask it to read and explain the relevant code, so we both share the context.
>
> 2️⃣ **Plan:** for anything non-trivial, I use **plan mode** or a spec and review the approach before any code is written.
>
> 3️⃣ **Implement:** small steps, often **tests first**, and it runs the tests and lint itself.
>
> 4️⃣ **Verify & review:** I read every diff, test the feature myself, and it goes through normal PR review.
>
> 🎯 **Close with:** "It makes me much faster at exploration, tests and refactors, but **I stay accountable** for every line that ships."

### 🎤 Follow-ups (try first, then click)

<details>
<summary><b>What can go wrong with AI-generated code, and how do you guard against it?</b></summary>

- **Plausible but wrong logic and missed edge cases** → guard with tests and acceptance criteria.
- **Invented APIs** → guard with type-checks.
- **Security slips** (no validation, logged secrets) → guard with review checklists and deny rules.
- **Inconsistent style** → guard with lint, hooks and CLAUDE.md.
- **Over-engineering** → I ask for the simplest solution and reject what isn't needed.

</details>

<details>
<summary><b>When do you NOT use it?</b></summary>

For decisions that need **product or business judgment**, for very small edits that are quicker by hand, and when I'm learning a concept I need to understand deeply. Then I write it myself first, and use the AI to review.

</details>

[⬆ Back to contents](#-contents)

</details>

---

<!--
═══════════ TEMPLATE FOR NEW QUESTIONS ═══════════
Insert in prerequisite order (never after a question that depends on it), renumber, update Contents.

## Q<n>. <Short Title>

<details open class="q">
<summary><b>🔽 Click to collapse / expand this question</b></summary>

<sub>🏷️ **<Topic>** · ⏱️ <x> min read · 🔗 Builds on: <Qs or nothing> · 📅 Asked: <date>{ · 🏢 company}</sub>

> ### ⚡ In 10 seconds
> one or two lines

### 🧠 Picture it
> real-life analogy

### 🗣️ Say this in the interview
> 🎬 **Open with:** one sentence
>
> 1️⃣ **Label:** one short sentence   (3–5 points, blank `>` line between them, NEVER one long paragraph)
>
> 🎯 **Close with:** one sentence

### 🔬 See it in code
(small examples, ❌ before / ✅ after where useful)

### 📊 (comparison table if useful)

### 🪤 Traps

### 🎤 Follow-ups (try first, then click)
<details><summary><b>question</b></summary>

answer

</details>

### ✅ Self-check
<details><summary>question</summary>

answer

</details>

📖 **Go deeper:** links

[⬆ Back to contents](#-contents)

</details>
-->
