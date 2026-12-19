# Real Interview Questions

> Every question here was **actually asked** in an interview.
> This is a living doc: it grows as new questions come up.
> Questions are ordered so each one only builds on the ones above it.

## Contents

**Filter by topic:** click a topic to see only its questions.

<details>
<summary><b>JavaScript</b> (9)</summary>

- Q1. [Is everything in JavaScript an object?](#q1-is-everything-in-javascript-an-object)
- Q2. [What is a prototype, and what is the prototype chain?](#q2-what-is-a-prototype-and-what-is-the-prototype-chain)
- Q3. [What is the difference between `prototype` and `__proto__`?](#q3-what-is-the-difference-between-prototype-and-__proto__)
- Q4. [What is a constructor function, and what does `new` do?](#q4-what-is-a-constructor-function-and-what-does-new-do)
- Q5. [Can any object be the prototype of another? (`setPrototypeOf`, `Object.create`, `instanceof`)](#q5-can-any-object-be-the-prototype-of-another-setprototypeof-objectcreate-instanceof)
- Q6. [call, apply and bind](#q6-call-apply-and-bind)
- Q7. [Classes, static methods and prototypes (Fruits)](#q7-classes-static-methods-and-prototypes-fruits)
- Q8. [Arrow functions vs regular functions](#q8-arrow-functions-vs-regular-functions)
- Q9. [Pure functions](#q9-pure-functions)

</details>

<details>
<summary><b>Design principles</b> (2)</summary>

- Q10. [SOLID principles](#q10-solid-principles)
- Q11. [Dependency injection](#q11-dependency-injection)

</details>

<details>
<summary><b>TypeScript</b> (2)</summary>

- Q12. [TypeScript: `type` vs `interface`](#q12-typescript-type-vs-interface)
- Q13. [TypeScript: Record and Omit](#q13-typescript-record-and-omit)

</details>

<details>
<summary><b>React</b> (9)</summary>

- Q14. [Calling a child component's method from the parent](#q14-calling-a-child-components-method-from-the-parent)
- Q15. [Controlled vs uncontrolled components](#q15-controlled-vs-uncontrolled-components)
- Q16. [Lazy loading in React](#q16-lazy-loading-in-react)
- Q17. [Hydration in React](#q17-hydration-in-react)
- Q18. [Reconciliation in React](#q18-reconciliation-in-react)
- Q19. [`useEffect` vs `useLayoutEffect`](#q19-useeffect-vs-uselayouteffect)
- Q20. [How do you optimize React components?](#q20-how-do-you-optimize-react-components)
- Q21. [Rendering a list with lakhs of items in React](#q21-rendering-a-list-with-lakhs-of-items-in-react)
- Q22. [Context API vs Redux: how do you choose?](#q22-context-api-vs-redux-how-do-you-choose)

</details>

<details>
<summary><b>Database</b> (1)</summary>

- Q23. [How do you optimize a slow database query?](#q23-how-do-you-optimize-a-slow-database-query)

</details>

<details>
<summary><b>System design</b> (1)</summary>

- Q24. [Load balancer, circuit breaker and idempotency](#q24-load-balancer-circuit-breaker-and-idempotency)

</details>

<details>
<summary><b>Node.js & backend</b> (2)</summary>

- Q25. [How do you handle millions of requests in Node.js?](#q25-how-do-you-handle-millions-of-requests-in-nodejs)
- Q26. [How do you debug production bugs, and how do you log?](#q26-how-do-you-debug-production-bugs-and-how-do-you-log)

</details>

<details>
<summary><b>AI tools</b> (4)</summary>

- Q27. [Claude Code: modes](#q27-claude-code-modes)
- Q28. [Claude Code: skills and spec files](#q28-claude-code-skills-and-spec-files)
- Q29. [Keeping a team aligned with AI-assisted development](#q29-keeping-a-team-aligned-with-ai-assisted-development)
- Q30. [How you use Claude Code (your approach)](#q30-how-you-use-claude-code-your-approach)

</details>

<details open>
<summary><b>All questions, in reading order</b> (30)</summary>

| # | Question | Topic | Builds on |
|---|---|---|---|
| Q1 | [Is everything in JavaScript an object?](#q1-is-everything-in-javascript-an-object) | JavaScript | none |
| Q2 | [What is a prototype, and what is the prototype chain?](#q2-what-is-a-prototype-and-what-is-the-prototype-chain) | JavaScript | Q1 |
| Q3 | [What is the difference between `prototype` and `__proto__`?](#q3-what-is-the-difference-between-prototype-and-__proto__) | JavaScript | Q2 |
| Q4 | [What is a constructor function, and what does `new` do?](#q4-what-is-a-constructor-function-and-what-does-new-do) | JavaScript | Q2, Q3 |
| Q5 | [Can any object be the prototype of another? (`setPrototypeOf`, `Object.create`, `instanceof`)](#q5-can-any-object-be-the-prototype-of-another-setprototypeof-objectcreate-instanceof) | JavaScript | Q1, Q2, Q4 |
| Q6 | [call, apply and bind](#q6-call-apply-and-bind) | JavaScript | Q1, Q2, Q3 |
| Q7 | [Classes, static methods and prototypes (Fruits)](#q7-classes-static-methods-and-prototypes-fruits) | JavaScript | Q2, Q4, Q6 |
| Q8 | [Arrow functions vs regular functions](#q8-arrow-functions-vs-regular-functions) | JavaScript | Q6, Q7 |
| Q9 | [Pure functions](#q9-pure-functions) | JavaScript | none |
| Q10 | [SOLID principles](#q10-solid-principles) | Design principles | Q7 |
| Q11 | [Dependency injection](#q11-dependency-injection) | Design principles | Q10 |
| Q12 | [TypeScript: `type` vs `interface`](#q12-typescript-type-vs-interface) | TypeScript | Q10 (interfaces) |
| Q13 | [TypeScript: Record and Omit](#q13-typescript-record-and-omit) | TypeScript | Q12 |
| Q14 | [Calling a child component's method from the parent](#q14-calling-a-child-components-method-from-the-parent) | React | none |
| Q15 | [Controlled vs uncontrolled components](#q15-controlled-vs-uncontrolled-components) | React | none |
| Q16 | [Lazy loading in React](#q16-lazy-loading-in-react) | React | none |
| Q17 | [Hydration in React](#q17-hydration-in-react) | React | Q16 (Suspense) |
| Q18 | [Reconciliation in React](#q18-reconciliation-in-react) | React | none |
| Q19 | [`useEffect` vs `useLayoutEffect`](#q19-useeffect-vs-uselayouteffect) | React | Q18 (commit phase) |
| Q20 | [How do you optimize React components?](#q20-how-do-you-optimize-react-components) | React | Q9, Q16, Q18 |
| Q21 | [Rendering a list with lakhs of items in React](#q21-rendering-a-list-with-lakhs-of-items-in-react) | React | Q20 |
| Q22 | [Context API vs Redux: how do you choose?](#q22-context-api-vs-redux-how-do-you-choose) | React | Q9, Q11, Q20 |
| Q23 | [How do you optimize a slow database query?](#q23-how-do-you-optimize-a-slow-database-query) | Database | none |
| Q24 | [Load balancer, circuit breaker and idempotency](#q24-load-balancer-circuit-breaker-and-idempotency) | System design | none |
| Q25 | [How do you handle millions of requests in Node.js?](#q25-how-do-you-handle-millions-of-requests-in-nodejs) | Node.js & backend | Q23, Q24 |
| Q26 | [How do you debug production bugs, and how do you log?](#q26-how-do-you-debug-production-bugs-and-how-do-you-log) | Node.js & backend | Q24, Q25 |
| Q27 | [Claude Code: modes](#q27-claude-code-modes) | AI tools | none |
| Q28 | [Claude Code: skills and spec files](#q28-claude-code-skills-and-spec-files) | AI tools | Q27 |
| Q29 | [Keeping a team aligned with AI-assisted development](#q29-keeping-a-team-aligned-with-ai-assisted-development) | AI tools | Q27, Q28 |
| Q30 | [How you use Claude Code (your approach)](#q30-how-you-use-claude-code-your-approach) | AI tools | Q27–Q29 |

</details>

---

## Q1. Is everything in JavaScript an object?

<details class="q">
<summary>Show answer</summary>

**Short answer**

No, but almost everything is. JavaScript has **7 primitive types**, and **everything else is an object**, including arrays and functions.

| Primitives (not objects) | Objects |
|---|---|
| `string`, `number`, `boolean`, `undefined`, `null`, `bigint`, `symbol` | plain objects, arrays, functions, dates, maps, sets… |
| `'Hello'`, `100`, `true`, `undefined`, `null`, `100n`, `Symbol('id')` | `{}`, `[]`, `function(){}`, `new Date()`, `new Map()` |

```
JavaScript values
├── Primitives (7): string, number, boolean, undefined, null, bigint, symbol
└── Objects
    ├── plain objects   { }
    ├── arrays          [ ]    objects with numbered keys
    ├── functions       f()    objects you can call
    └── Date, Map, Set, ...
```

An **object** is a collection of key-value pairs. The keys are called **properties**:

```js
const user = { name: 'Raaz', age: 25 };
user.name;      // 'Raaz'
user['age'];    // 25
```

A function stored as a property is called a **method**: `{ greet() { ... } }`.

**Arrays are objects** with numbered keys and a `length`:

```js
const numbers = [10, 20, 30];
typeof numbers;            // 'object'
Array.isArray(numbers);    // true  ← the right way to check for an array
numbers[0];                // 10   (keys are '0', '1', '2')
numbers.length;            // 3
```

Because an array is an object, you can add a named property to it. It is **not** an item, so `length` doesn't change:

```js
const arr = [1, 2, 3];
arr.name = 'raaz';

arr.length;        // 3   ← only numbered keys count
arr;               // [ 1, 2, 3, name: 'raaz' ]
Object.keys(arr);  // ['0', '1', '2', 'name']
```

```
arr
┌───────────────────────┐
│ '0'    → 1            │ ┐
│ '1'    → 2            │ ├─ items: counted in length
│ '2'    → 3            │ ┘
│ length → 3            │
│ 'name' → 'raaz'       │ ◀─ named property: NOT an item
└───────────────────────┘
```

**Functions are objects that can be called.** Not every object can be called; that extra ability is what makes something a function:

```js
function greet() {}
typeof greet;              // 'function'
greet.language = 'English'; // functions can have properties too
greet.name;                // 'greet'  (built-in property)
typeof greet.call;         // 'function' (built-in method)
```

Because functions are values, you can **store them in variables**, **pass them** to other functions and **return them** (this is called *first-class functions*):

```js
function run(fn) { return fn(); }
run(() => 'passed');             // 'passed'

function make() { return () => 'made'; }
make()();                        // 'made'
```

**typeof results**

```js
typeof 'hi';          // 'string'
typeof 100;           // 'number'
typeof {};            // 'object'
typeof [];            // 'object'
typeof function(){};  // 'function'
typeof null;          // 'object'  ← an old bug, kept for compatibility
```

**Follow-ups**

- **Every array is an object, but not every object is an array.** Use `Array.isArray()`.
- **Why can `'hello'.toUpperCase()` work if strings aren't objects?** JavaScript briefly wraps the primitive in a `String` object to run the method.
- **Why can functions have properties?** Because a function is an object with one extra ability: it can be called.

</details>

---

## Q2. What is a prototype, and what is the prototype chain?

<details class="q">
<summary>Show answer</summary>

**Short answer**

- A **prototype** is an object that another object can **inherit properties and methods from**.
- Every object has a hidden link (`[[Prototype]]`) to its prototype.
- If a property isn't on the object, JavaScript looks on its prototype, then on *that* object's prototype, and so on until it reaches `null`. This path is the **prototype chain**.
- Inheriting through this link is called **prototypal inheritance**.

**Example**

```js
const parent = { name: 'Raaz', greet() { return 'Hello'; } };
const child = Object.create(parent);   // child's prototype = parent

child.name;          // 'Raaz'  ← not on child, found on parent
Object.keys(child);  // []      ← child has no own properties
```

```
child   { }                        ← child.name? not here...
   │
   │ [[Prototype]]
   ▼
parent  { name: 'Raaz', greet }    ← ...found here
```

- `parent` is the **prototype** of `child`.
- `child` **inherits** `name` from `parent`.
- That is **prototypal inheritance**.

> **Prototype** = the object being inherited from. **Prototypal inheritance** = the mechanism of inheriting through that link.

**Where do `push`, `map`, `filter` come from?**

You never wrote them. They live on **`Array.prototype`**, and every array links to it.

```
        numbers                           user
┌─────────────────────┐         ┌─────────────────────┐
│ 0: 10    1: 20      │         │ name: 'Raaz'        │
│ 2: 30    length: 3  │         └──────────┬──────────┘
└──────────┬──────────┘                    │
           │ [[Prototype]]                 │ [[Prototype]]
           ▼                               │
┌─────────────────────┐                    │
│ Array.prototype     │                    │
│ push, map, filter   │                    │
└──────────┬──────────┘                    │
           │ [[Prototype]]                 │
           ▼                               ▼
┌───────────────────────────────────────────────────────┐
│ Object.prototype  (root)                              │
│ toString, valueOf, hasOwnProperty                     │
└───────────────────────────┬───────────────────────────┘
                            ▼
                           null
```

```js
const numbers = [10, 20, 30];

Object.hasOwn(numbers, 'map');                                   // false: not its own
Object.getPrototypeOf(numbers) === Array.prototype;              // true
Object.getPrototypeOf(Array.prototype) === Object.prototype;     // true
Object.getPrototypeOf(Object.prototype);                         // null: end of the chain

numbers.hasOwnProperty('push');   // false: push isn't on numbers itself
typeof numbers.map;               // 'function': found on Array.prototype
```

How JavaScript looks up `numbers.map`:

1. On `numbers` itself? No.
2. On `Array.prototype`? **Yes**, so use it.
3. (If not, it would check `Object.prototype`.)
4. (If not there either, it reaches `null` and returns `undefined`.)

So arrays also get `Object.prototype` methods like `hasOwnProperty`, **indirectly**, through `Array.prototype`. (`hasOwnProperty` itself lives on `Object.prototype`.)

A plain object's chain is shorter: `{ name } → Object.prototype → null`.

The methods are **shared**, not copied into every array, which saves memory.

**What are `Array` and `Object`?**

| | What it is |
|---|---|
| `Array`, `Object` | built-in **constructor functions** (`typeof Array` → `'function'`) |
| `Array.prototype` | an **object** (actually an array) holding the methods all arrays share: `push`, `pop`, `map`, `filter`, `forEach`, `slice`… |
| `Object.prototype` | the **root** prototype: the end of every normal chain. Holds `toString`, `valueOf`, `hasOwnProperty`, `isPrototypeOf`… |

```js
typeof Array;             // 'function'
typeof Array.prototype;   // 'object'
typeof Object;            // 'function'
typeof Object.prototype;  // 'object'
```

> **In short:**
> 1. `Array` and `Object` are built-in **constructor functions**.
> 2. `Array.prototype` is an **object** holding the methods and properties **arrays** share.
> 3. `Object.prototype` is an **object** holding the methods and properties **ordinary objects** share.
> 4. Every array and object has an **internal link** (`[[Prototype]]`) to its prototype.
>
> These two don't hold *every* method in JavaScript, only the ones for their own type. Strings get theirs from `String.prototype`, functions from `Function.prototype`, and so on.

**The three built-in prototypes to know**

| Prototype | Who inherits from it | Example methods |
|---|---|---|
| `Object.prototype` | ordinary objects (and, at the end of the chain, everything else) | `toString`, `hasOwnProperty` |
| `Array.prototype` | arrays | `map`, `filter`, `push` |
| `Function.prototype` | functions | `call`, `apply`, `bind` |

Functions are objects too (Q1), so they have a chain like arrays do:

```
    numbers                user                 greet  (a function)
       │                     │                     │
       ▼                     │                     ▼
Array.prototype              │             Function.prototype
push, map, filter            │             call, apply, bind
       │                     │                     │
       └─────────────────────┼─────────────────────┘
                             ▼
                     Object.prototype
                             │
                             ▼
                            null
```

```js
function greet() {}
const numbers = [10, 20, 30];
const user = { name: 'Raaz' };

Object.getPrototypeOf(greet) === Function.prototype;               // true
Object.getPrototypeOf(numbers) === Array.prototype;                // true
Object.getPrototypeOf(user) === Object.prototype;                  // true
Object.getPrototypeOf(Function.prototype) === Object.prototype;    // true
```

Fun fact: `Function.prototype` is **itself a function** (`typeof Function.prototype` → `'function'`). Calling it does nothing and returns `undefined`. Just like `Array.prototype` is itself an array.

**What does `Object.getPrototypeOf(x)` do?**

It returns **x's immediate prototype** (one step up the chain, not the whole chain). `Object.getPrototypeOf(numbers) === Array.prototype` is `true` because both are the **same object in memory**.

**Follow-ups**

- **Why does `console.log(Array.prototype)` show `[]`?** Same reason `arr.name = 'raaz'` leaves `arr.length` at 3 (Q1): **named properties are not items**. `Array.prototype` is itself a real, empty array (`Array.isArray(Array.prototype)` → `true`), so it's `[]`, not `{}`. Its methods are named properties, so they don't count as items and the console doesn't list them:

  ```js
  Array.prototype.length;                  // 0
  typeof Array.prototype.push;             // 'function'
  Object.getOwnPropertyNames(Array.prototype);
  // includes 'length', 'constructor', 'push', 'map', 'filter', ...
  ```
- **Why doesn't `console.log(Object.getPrototypeOf(user))` print "Object.prototype"?** The console shows the object's **contents**, not its name. Node prints it as `[Object: null prototype] {}`. Check with `Object.getPrototypeOf(user) === Object.prototype` → `true`.

</details>

---

## Q3. What is the difference between `prototype` and `__proto__`?

<details class="q">
<summary>Show answer</summary>

**Short answer**

- `prototype` is a **special property that constructor functions have**. It's used when you create objects with `new`: every new object links to it and inherits from it.
- `__proto__` is on **every object**. It's **this object's own link** to its prototype. It's a legacy accessor: you can read it, and even **change** it (`obj.__proto__ = other`), though that's slow and discouraged.

```
┌──────────────────────┐   .prototype    ┌──────────────────────┐
│ Person  (function)   │ ──────────────▶ │ Person.prototype     │
│                      │ ◀────────────── │ constructor, greet   │
└──────────┬───────────┘  .constructor   └──────────▲───────────┘
           │ __proto__                              │ __proto__
           ▼                                        │
┌──────────────────────┐                 ┌──────────┴───────────┐
│ Function.prototype   │                 │ user1                │
│ call, apply, bind    │                 │ name: 'Raaz'         │
└──────────────────────┘                 └──────────────────────┘
```

- **Right side:** `user1.__proto__` and `Person.prototype` are the same box.
- **Left side:** the function `Person` is itself an object, so it has its own `__proto__` (`Function.prototype`).

For an instance, both point to the **same object**:

```js
function Person(name) { this.name = name; }
const user1 = new Person('Raaz');

user1.__proto__ === Person.prototype;                // true
Object.getPrototypeOf(user1) === Person.prototype;   // true  ← preferred modern way

const user = {};
user.__proto__ === Object.prototype;                 // true: plain objects too
```

The full chain of `user1`:

```
user1  →  Person.prototype  →  Object.prototype  →  null
```

```js
Object.getPrototypeOf(Person.prototype) === Object.prototype;  // true
```

| | `prototype` | `__proto__` |
|---|---|---|
| Who has it | functions (and classes) | every object |
| Meaning | "what my instances will inherit from" | "what I inherit from" |
| Example | `Person.prototype` | `user1.__proto__` |
| Modern alternative | none (use it directly) | `Object.getPrototypeOf(obj)` |

**A function has both**

A function is also an object, so it has its own `__proto__` too:

```js
Person.prototype;                                     // for instances made with new Person()
Object.getPrototypeOf(Person) === Function.prototype; // the function's own prototype
```

That's where functions get `call`, `apply` and `bind`: from `Function.prototype`.

**What's inside `Person.prototype` at the start?**

One property, `constructor`, pointing back to the function:

```js
Person.prototype.constructor === Person;   // true
user1.constructor === Person;              // true: found on the prototype, not on user1
Object.prototype.constructor === Object;   // true: built-ins work the same way
```

The browser console shows `Person.prototype` as `Person {}`. That's just its display format: `{}` doesn't mean it's empty (`constructor` is there, just hidden).

**Which functions have a `prototype` property?**

| Function type | Has `.prototype`? | Can use `new`? |
|---|---|---|
| Normal function (`function f() {}`) | yes | yes |
| Class | yes | yes (only with `new`) |
| Arrow function | no | no |
| Method shorthand (`{ m() {} }`) | no | no |
| Built-ins `Array`, `Object` | yes | yes (`new Array(3)`, `new Object()`) |

**Follow-ups**

- **Must constructor names start with a capital letter?** No. `function person() {}` works the same. Capitals are only a convention that says "call me with `new`".
- **Why prefer `Object.getPrototypeOf` over `__proto__`?** `__proto__` is a legacy feature, kept for old code.
- **Why don't arrow functions have a `prototype`?** They can't be used with `new`, so there are no instances that would need to link to one.

</details>

---

## Q4. What is a constructor function, and what does `new` do?

<details class="q">
<summary>Show answer</summary>

**Short answer**

A **constructor function** is a normal function used with `new` to create many objects with the same shape, instead of writing the same object literal again and again. It's `new` that turns the call into a constructor call.

`new User('Raaz')` does 4 things:

1. Creates an empty object `{}`.
2. Links its prototype to `User.prototype` (this is what the function's special `prototype` property is for).
3. Runs `User` with `this` = the new object.
4. Returns the new object (unless the function returns another object).

```
new User('Raaz', 25)
  │
  ├─ ① create   {}
  ├─ ② link     {} ──[[Prototype]]──▶ User.prototype
  ├─ ③ run      User with this = {}  →  { name: 'Raaz', age: 25 }
  └─ ④ return   that object          →  user1
```

**Example**

```js
function User(name, age) {
  this.name = name;      // own data for each object
  this.age = age;
}

User.prototype.greet = function () {   // one shared method
  return 'Hello ' + this.name;
};

const user1 = new User('Raaz', 25);
const user2 = new User('Amit', 26);

user1.greet();                  // 'Hello Raaz'
user1.greet === user2.greet;    // true: same shared function
```

**Why put methods on the prototype?**

```js
// ❌ every object gets its own copy of greet
function User(name) {
  this.name = name;
  this.greet = function () { return 'Hello ' + this.name; };
}
```

Putting methods on `User.prototype` means one copy is shared by all users. This saves memory and is how inheritance works.

```
          ┌──────────────────────────┐
          │ User.prototype           │
          │ greet()    ← one copy    │
          └─────▲──────────────▲─────┘
  [[Prototype]] │              │ [[Prototype]]
        ┌───────┴──────┐ ┌─────┴────────┐
        │ user1        │ │ user2        │
        │ name: Raaz   │ │ name: Amit   │
        │ age: 25      │ │ age: 26      │
        └──────────────┘ └──────────────┘
```

**`class` is the same thing, written nicer**

```js
class User {
  constructor(name) { this.name = name; }
  greet() { return 'Hello ' + this.name; }   // stored on User.prototype
}
Object.getPrototypeOf(new User('Raaz')) === User.prototype;  // true
```

Classes are built on the same prototype system, with a few extra rules: they **must** be called with `new`, and their code always runs in **strict mode** (so a detached method gets `this = undefined`).

**Follow-ups**

- **What if you call a constructor without `new`?** `User('Raaz')` runs it as a normal function. `this` is `undefined` in strict mode → error, or the global object in sloppy mode. A `class` throws: "cannot be invoked without 'new'".
- **Output question:**

```js
function Employee(name) { this.name = name; }
Employee.prototype.company = 'Google';

const emp1 = new Employee('Raaz');
const emp2 = new Employee('Amit');
emp1.company = 'Microsoft';

emp1.company;                              // 'Microsoft'
emp2.company;                              // 'Google'
emp1.__proto__ === Employee.prototype;     // true
emp2.__proto__ === Employee.prototype;     // true
```

```
emp1 { name: 'Raaz', company: 'Microsoft' }   ← found on emp1 itself: stop here
emp2 { name: 'Amit' }                         ← not here, go up ──┐
                                                                  ▼
                              Employee.prototype { company: 'Google' }
```

Why: `emp1.company = 'Microsoft'` creates an **own** property on `emp1` that **hides** (shadows) the prototype's value. The prototype isn't changed, so `emp2` still finds `'Google'` there.

**Quick revision (Q1–Q4)**

| Term | Meaning |
|---|---|
| `Object`, `Array` | built-in constructor functions |
| `Object.prototype` | shared methods for all objects |
| `Array.prototype` | shared methods for all arrays |
| `User` | your constructor function |
| `User.prototype` | shared methods for objects made by `new User()` |
| `new User()` | creates an object linked to `User.prototype` |
| `obj.__proto__` / `Object.getPrototypeOf(obj)` | the prototype `obj` inherits from |
| `this` (inside a constructor) | the new object being built |

More: [03-prototypes/learn.md](03-prototypes/learn.md) · practise `myNew` in `03-prototypes/exercise.js`

</details>

---

## Q5. Can any object be the prototype of another? (`setPrototypeOf`, `Object.create`, `instanceof`)

<details class="q">
<summary>Show answer</summary>

**Short answer**

Yes. **Any object** can be another object's prototype: a plain object, an array, a function, or a class instance. Arrays and functions are objects too (Q1).

- `Object.create(proto)` makes a **new** object with `proto` as its prototype. Preferred.
- `Object.setPrototypeOf(obj, proto)` **changes** an existing object's prototype. It works, but it's slow, so avoid it in hot code.

Changing the prototype only changes **where properties are looked up**. It does **not** change what the object is: a plain object doesn't become an array or a function.

**Array → array**

```js
const arr1 = [10, 20];
const arr2 = [30, 40];
Object.setPrototypeOf(arr1, arr2);

arr2.label = 'from arr2';
arr1.label;               // 'from arr2'  ← inherited
arr1.length;              // 2            ← own property, never inherited
arr1 instanceof Array;    // true         ← Array.prototype is still in the chain
```

```
arr1  [10, 20]           own: 0, 1, length
  │
  ▼
arr2  [30, 40]           own: 0, 1, length, label
  │
  ▼
Array.prototype          push, map, ...
  │
  ▼
Object.prototype ──▶ null
```

Indexes are just keys, so they **are** inherited when the parent has them:

```js
const a = [1, 2];
const b = [7, 8, 9];
Object.setPrototypeOf(a, b);

a[2];       // 9  ← a has no index 2, found on b
a.length;   // 2  ← a's own length
```

`arr1[2]` above was `undefined` only because `arr2` has no index 2 either. Inherited indexes **don't** increase the child's `length`.

**Object → object** and **function → function**

```js
const obj1 = { name: 'Raaz' };
const obj2 = { age: 25 };
Object.setPrototypeOf(obj1, obj2);
obj1.age;                 // 25

function func1() { return 'I am func1'; }
function func2() {}
func2.helper = () => 'from func2';
Object.setPrototypeOf(func1, func2);
func1.helper();           // 'from func2'
func1();                  // 'I am func1' ← still callable
```

```
obj1 ──▶ obj2 ──▶ Object.prototype ──▶ null

func1 ──▶ func2 ──▶ Function.prototype ──▶ Object.prototype ──▶ null
```

**Object → function**

```js
function parent() {}
const child = { age: 25 };
Object.setPrototypeOf(child, parent);

child.name;          // 'parent'     ← inherited from the function
typeof child.call;   // 'function'   ← inherited from Function.prototype
child();             // ❌ TypeError: child is not a function
```

`child` can **read** the function's properties, but it can't be **called**. Being callable is part of what a function *is*, not something inherited.

**Object ↔ array: you can replace `Array.prototype` in the chain**

```
Normal array:                    arr ──▶ Array.prototype ──▶ Object.prototype ──▶ null
                                                (push, map ✓)

After setPrototypeOf(arr, obj):  arr ──▶ obj ──▶ Object.prototype ──▶ null
                                        (Array.prototype is gone: arr.push → undefined)
```

```js
// array inherits from an object
const arr = [10, 20];
Object.setPrototypeOf(arr, { name: 'Raaz' });
arr.name;                // 'Raaz'
arr.push;                // undefined ← no Array.prototype any more
Array.isArray(arr);      // true      ← still a real array
arr instanceof Array;    // false     ← Array.prototype not in its chain

// object inherits from an array
const obj = { name: 'Raaz' };
Object.setPrototypeOf(obj, [10, 20, 30]);
obj[0];                  // 10        ← inherited index
obj.length;              // 3         ← the parent array's length
typeof obj.push;         // 'function'
Array.isArray(obj);      // false     ← not a real array
obj instanceof Array;    // true
```

**All 9 combinations are allowed.** Only the reachable methods change, never the type:

| Child ↓ · Prototype → | object | array | function |
|---|---|---|---|
| **object** | normal | gets indexes, `push`, `map`; `instanceof Array` true, `Array.isArray` false | gets `call`, `bind`; still **not callable** |
| **array** | **loses** `push`, `map`; `Array.isArray` true, `instanceof Array` false | normal | loses `map`, gets `bind`; `instanceof Function` true |
| **function** | **loses** `call`, `bind`; still callable; `instanceof Function` false | gets indexes, loses `call`; `instanceof Array` true | normal |

**Output question**

```js
const arr = [100, 200];
Object.setPrototypeOf(arr, { 2: 300, name: 'Raaz' });

arr[0];           // 100        own
arr[2];           // 300        inherited index
arr.length;       // 2          own; inherited indexes don't count
typeof arr.map;   // 'undefined' Array.prototype is no longer in the chain
```

**What does `instanceof` check?**

`x instanceof Y` walks up `x`'s prototype chain and asks: **is `Y.prototype` anywhere on it?**

```js
const fake = Object.setPrototypeOf({}, Array.prototype);

fake instanceof Array;   // true  ← Array.prototype is in its chain
Array.isArray(fake);     // false ← it's not a real array
fake.length;             // 0     ← inherited Array.prototype.length, not its own
```

| Check | What it really asks |
|---|---|
| `x instanceof Array` | is `Array.prototype` somewhere in x's chain? |
| `Array.isArray(x)` | is x **actually** an array? |

That's why `Array.isArray()` is the reliable check for arrays.

**Rules to remember**

1. Prototype lookup works for normal **and** indexed properties.
2. Own properties win over inherited ones (shadowing).
3. Changing a prototype doesn't change the object's type.
4. Inheriting from a function doesn't make an object callable.
5. `instanceof` and `Array.isArray()` check different things. Even `typeof fn === 'function'` can be true while `fn instanceof Function` is false.
6. Prototype loops aren't allowed.

**Follow-ups**

- **Should you do this in real code?** No. It removes built-in methods and slows the object down. It's for understanding how lookup works.
- **Can you make a loop?** No. `Object.setPrototypeOf(obj2, obj1)` when `obj1` already inherits from `obj2` throws `TypeError: Cyclic __proto__ value`.
- **Same property on both?** The child's own one wins: that's **shadowing** (see the Employee question in Q4).
- **Can I set `fn.name` on a function?** No. `name` is read-only. `parent.name = 'x'` is silently ignored, or throws a `TypeError` in strict mode. You can see why:

  ```js
  Object.getOwnPropertyDescriptor(parent, 'name');
  // { value: 'parent', writable: false, enumerable: false, configurable: true }
  ```
- **`Object.create` vs `setPrototypeOf`?** `Object.create` sets the link once, at creation: fast and clear. `setPrototypeOf` changes a live object, which makes engines drop their optimisations for it.
- **`Object.create(null)`?** Makes an object with **no prototype at all**: no `toString`, no `hasOwnProperty`. Useful as a pure dictionary.

More: [03-prototypes/learn.md](03-prototypes/learn.md)

</details>

---
## Q6. call, apply and bind

<details class="q">
<summary>Show answer</summary>

**Short answer**

All three let you choose what `this` is inside a function.

- `call`: runs the function **now**, arguments passed one by one.
- `apply`: runs the function **now**, arguments passed as an **array**.
- `bind`: does **not** run it. It returns a **new function** with `this` fixed, to call later.

**First: what is `this`?**

`this` is the object that calls the function: whatever is **before the dot**. It depends on **how the function is called**, not where it is written.

```js
const user = {
  name: 'Raaz',
  greet: function (greeting) { return greeting + ', ' + this.name; },
};

user.greet('Hi');           // 'Hi, Raaz'  → this = user

const greet = user.greet;   // copied without the object
greet('Hi');                // ❌ this is undefined in strict mode → error
                            //    (in non-strict browser code it's window)
```

```
user.greet('Hi')   →  user is before the dot   →  this = user
greet('Hi')        →  nothing before the dot   →  this = undefined
```

`this` gets lost in callbacks and timers. `call`, `apply` and `bind` fix that.

**Syntax**

```js
fn.call(thisValue, arg1, arg2);
fn.apply(thisValue, [arg1, arg2]);       // array or array-like
const bound = fn.bind(thisValue, arg1);  // call bound(arg2) later
```

All three live on `Function.prototype`, which is why every function has them. When you write `greet.call(user)`:

```
greet.call
  ① own property of greet?        no   (Object.hasOwn(greet, 'call') → false)
  ② on Function.prototype?        yes  → run it with this = user
```

This is the same prototype lookup as `numbers.map` in Q2.

**Example**

```js
const admin = { name: 'Admin' };

user.greet.call(admin, 'Hello');     // 'Hello, Admin'
user.greet.apply(admin, ['Hello']);  // 'Hello, Admin'

const greetAdmin = user.greet.bind(admin);
greetAdmin('Hey');                   // 'Hey, Admin'

setTimeout(user.greet.bind(user, 'Hi'), 1000);  // keeps this = user
```

```
greet.call(admin, 'Hi')      ──▶  runs now      ──▶  'Hi, Admin'
greet.apply(admin, ['Hi'])   ──▶  runs now      ──▶  'Hi, Admin'
greet.bind(admin)            ──▶  new function  ──▶  call it later: fn('Hi')
```

| | Runs immediately? | Arguments | Returns |
|---|---|---|---|
| `call` | yes | `a, b` | the result |
| `apply` | yes | `[a, b]` | the result |
| `bind` | no | `a, b` (can pre-fill) | a new function |

**Common uses**

- Keep `this` in callbacks: `setTimeout(this.tick.bind(this), 1000)`.
- Borrow a method: `Array.prototype.slice.call(arguments)`.
- Pre-fill arguments: `const double = multiply.bind(null, 2)`, or:

```js
function introduce(city, country) { return this.name + ' lives in ' + city + ', ' + country; }
const fromHyd = introduce.bind({ name: 'Raaz' }, 'Hyderabad');
fromHyd('India');   // 'Raaz lives in Hyderabad, India'
```

**Follow-ups**

- **What if you bind twice?** The first `bind` wins. A bound function's `this` can't be changed again.
- **Is `apply` still needed?** Rarely. `Math.max.apply(null, arr)` is now `Math.max(...arr)`.
- **How does `call` work inside?** It temporarily puts the function on the object, calls it with a dot, then removes it:

```js
Function.prototype.myCall = function (ctx, ...args) {
  ctx = ctx ?? globalThis;
  const key = Symbol();
  ctx[key] = this;            // this = the function
  const result = ctx[key](...args);
  delete ctx[key];
  return result;
};
```

More: [02-this-call-apply-bind/learn.md](02-this-call-apply-bind/learn.md)

</details>

---

## Q7. Classes, static methods and prototypes (Fruits)

<details class="q">
<summary>Show answer</summary>

**The question:** Create a `Fruits` class with `getTaste` and `getColor`. Make one static. Call them correctly. Then call a function without creating an object.

**Short answer**

- `getColor` is an **instance** method: it needs one fruit's data (`this.color`). Call it on an object: `apple.getColor()`.
- `getTaste` is **static**: it's a general lookup. Call it on the class: `Fruits.getTaste('lemon')`.
- Instance methods are stored once on `Fruits.prototype` and shared. Static methods are stored on `Fruits` itself.

**Code**

```js
class Fruits {
  constructor(name, color) {
    this.name = name;
    this.color = color;
  }

  getColor() {                      // instance method
    return `${this.name} is ${this.color}`;
  }

  static getTaste(name) {           // static method
    const tastes = { apple: 'sweet', lemon: 'sour' };
    return tastes[name.toLowerCase()] ?? 'unknown';
  }
}

const apple = new Fruits('Apple', 'red');
apple.getColor();          // 'Apple is red'
Fruits.getTaste('Lemon');  // 'sour'

apple.getTaste('Lemon');   // ❌ TypeError: not a function
Fruits.getColor();         // ❌ TypeError: not a function
```

**Where each method lives**

```
┌───────────────────────┐   .prototype    ┌───────────────────────┐
│ Fruits  (class)       │ ──────────────▶ │ Fruits.prototype      │
│ static getTaste()     │                 │ getColor()            │
└───────────────────────┘                 └───────────▲───────────┘
  Fruits.getTaste()  ✓                                │ [[Prototype]]
  apple.getTaste()   ✗                    ┌───────────┴───────────┐
                                          │ apple                 │
                                          │ name, color           │
                                          └───────────────────────┘
                                            apple.getColor()   ✓
                                            Fruits.getColor()  ✗
```

**What is a prototype?**

Every object has a hidden link to another object, its **prototype**. If a property isn't on the object, JavaScript looks it up on the prototype, then on that one's prototype, and so on (the **prototype chain**).

```
apple { name, color }  →  Fruits.prototype { getColor }  →  Object.prototype { toString }  →  null
```

So `apple.getColor()` works even though `getColor` isn't inside `apple`. All fruits share that one copy.

**Same thing without `class` syntax**

```js
function Fruits(name, color) {
  this.name = name;
  this.color = color;
}

Fruits.prototype.getColor = function () {    // instance method → on the prototype
  return `${this.name} is ${this.color}`;
};

Fruits.getTaste = function (name) { /* ... */ };  // static → on the function itself
```

`class` is just a nicer way to write this.

**Calling without creating an object**

```js
Fruits.getTaste('apple');                                            // 1. static method
Fruits.prototype.getColor.call({ name: 'Banana', color: 'yellow' }); // 2. borrow with call → 'Banana is yellow'
```

**Follow-ups**

- **Can you call a class without `new`?** No: `TypeError: Class constructor Fruits cannot be invoked without 'new'`.
- **Are static methods inherited?** Yes. `class Citrus extends Fruits {}` → `Citrus.getTaste()` works.
- **When should a method be static?** When it doesn't use `this` (helpers, factories like `User.fromJSON()`).
- **`prototype` vs `__proto__`?** `Fruits.prototype` is what new objects link to; `apple.__proto__` is the link itself. They point to the same object.

More: [03-prototypes/learn.md](03-prototypes/learn.md)

</details>

---

## Q8. Arrow functions vs regular functions

<details class="q">
<summary>Show answer</summary>

**Short answer**

The main difference is `this`. A regular function gets `this` from **how it's called**. An arrow function has **no `this` of its own**: it uses `this` from where it was written, and `call`/`apply`/`bind` can't change it.

| | Regular function | Arrow function |
|---|---|---|
| `this` | set by the call | taken from the outer scope |
| `call` / `apply` / `bind` change `this` | yes | no |
| `arguments` object | yes | no (use `...args`) |
| Can use `new` | yes | no |
| Has `prototype` | yes | no |
| Hoisted | yes (declarations) | no (it's a `const`) |
| Implicit return | no | yes: `x => x * 2` |

**Example**

```js
const user = {
  name: 'Raaz',
  regular() { return this.name; },  // 'Raaz'
  arrow: () => this.name,           // undefined: this is not user

  later() {
    setTimeout(function () { console.log(this.name); }, 0);  // undefined
    setTimeout(() => console.log(this.name), 0);             // 'Raaz'
  },
};
```

```
user.later()  →  inside later(), this = user
  │
  ├── function () { this.name }   has its own this (set by setTimeout)  →  undefined
  └── () => this.name             no own this, borrows later()'s this   →  'Raaz'
```

**When to use which**

- Arrow: callbacks (`map`, `then`, `setTimeout`), React handlers.
- Regular: object methods, constructors, anything that needs its own `this`.

**Follow-ups**

- **Output of `const o = { a: 10, f: () => this.a }; o.f()`?** `undefined`.
- **Can `call`/`apply`/`bind` change an arrow's `this`?** No. `const f = () => this; f.call(user) === user` → `false`.
- **Returning an object from an arrow?** Wrap it: `() => ({ id: 1 })`.

More: [02-this-call-apply-bind/learn.md](02-this-call-apply-bind/learn.md)

</details>

---

## Q9. Pure functions

<details class="q">
<summary>Show answer</summary>

**Short answer**

A pure function:

1. Always returns the **same output for the same input**.
2. Has **no side effects**: it doesn't change anything outside itself.

**Example**

```js
// Pure
const add = (a, b) => a + b;
const addItem = (cart, item) => [...cart, item];   // returns a new array

// Impure
let total = 0;
const addToTotal = (x) => (total += x);            // changes outside state
const addItemBad = (cart, item) => cart.push(item); // mutates the argument
const now = () => Date.now();                      // different every time
```

```
           ┌────────────┐
 input ──▶ │  pure fn   │ ──▶ output     same input → same output, nothing else touched
           └────────────┘

           ┌────────────┐
 input ──▶ │ impure fn  │ ──▶ output
           └─────┬──────┘
                 ▼
     touches the outside world: API, DB, globals, DOM, Date.now()
```

Side effects include: changing globals or arguments, API/DB calls, `console.log`, DOM updates, timers.

**Follow-up: an API call that always returns 100. Is it pure?**

**No.**

- The network request **is** a side effect (the server receives it, logs it, may rate-limit it).
- The result depends on an **outside server**, not on the inputs. "Always 100" isn't guaranteed.
- It can **fail** (network error), and it returns a new Promise each time.

To keep logic pure, do the API call outside and pass the value in:

```js
const calculateTotal = (price, qty) => price * qty;   // pure

async function checkout(qty) {
  const price = await getPrice();                     // side effect here
  return calculateTotal(price, qty);
}
```

**Why it matters:** pure functions are easy to test, can be cached (memoized), and React reducers and render functions must be pure.

**Follow-ups**

- **Pure vs idempotent?** Idempotent means repeating it gives the same end state (like HTTP `GET`), but it can still have side effects. Pure means no side effects at all.
- **Is `console.log` impure?** Strictly, yes.

More: [05-functional/learn.md](05-functional/learn.md)

</details>

---

## Q10. SOLID principles

<details class="q">
<summary>Show answer</summary>

**Short answer**

SOLID is five design principles that keep code easy to change, test and extend.

| | Principle | Meaning |
|---|---|---|
| S | Single Responsibility | a class should have one job (one reason to change) |
| O | Open/Closed | add new behaviour by adding code, not editing working code |
| L | Liskov Substitution | a child class must work anywhere its parent works |
| I | Interface Segregation | many small interfaces, not one big one |
| D | Dependency Inversion | depend on abstractions, not concrete classes |

**Basics you need first**

- **Abstraction:** hide *how* something works and show only *what* it does. `gateway.charge(500)` hides all the payment provider's details.
- **Interface:** the list of methods a class promises to have. TypeScript checks it; plain JS just trusts that the method exists ("duck typing").

```ts
interface PaymentGateway {
  charge(amount: number): Promise<string>;
}
```

- **Coupling:** how much one piece depends on another (want low). **Cohesion:** how focused one piece is (want high).

---

**S: Single Responsibility**

```js
// ❌ one class does validation, database, email
class UserService {
  register(data) { validate(data); db.insert(data); smtp.send(data.email); }
}

// ✅ split by job; UserService only coordinates
class UserValidator  { validate(data) {} }
class UserRepository { create(user) {} }
class EmailService   { sendWelcome(email) {} }
```

You already do this with layers, each with one job:

```
route  ──▶  controller  ──▶  service   ──▶  repository  ──▶  DB
(URL)       (req / res)      (business      (data access)
                              rules)
```

**O: Open/Closed**

```js
// ❌ every new provider means editing this function
function pay(method, amount) {
  if (method === 'razorpay') { /* ... */ }
  else if (method === 'stripe') { /* ... */ }
}

// ✅ add a provider by adding a class, no edits to pay()
const gateways = { razorpay: new RazorpayGateway(), stripe: new StripeGateway() };
const pay = (method, amount) => gateways[method].charge(amount);
```

**L: Liskov Substitution**

```js
// ❌ Penguin breaks the promise "every Bird can fly"
class Bird { fly() {} }
class Penguin extends Bird { fly() { throw new Error("Can't fly"); } }

// ✅ only birds that fly get fly()
class Bird { eat() {} }
class FlyingBird extends Bird { fly() {} }
class Penguin extends Bird { swim() {} }
```

Warning sign: a child method that throws "not supported".

**I: Interface Segregation**

```ts
// ❌ UPI is forced to implement subscriptions it doesn't support
interface PaymentGateway { charge(): void; refund(): void; createSubscription(): void; }

// ✅ small interfaces; implement only what you support
interface Chargeable { charge(): void; }
interface Refundable { refund(): void; }
class UpiGateway implements Chargeable, Refundable {}
```

**D: Dependency Inversion**

```js
// ❌ business logic tied to Razorpay and MySQL
class OrderService {
  placeOrder(order) { razorpay.charge(order.amount); mysql.insert(order); }
}

// ✅ depends on abstractions passed in from outside
class OrderService {
  constructor({ paymentGateway, orderRepo }) {
    this.paymentGateway = paymentGateway;
    this.orderRepo = orderRepo;
  }
  async placeOrder(order) {
    await this.paymentGateway.charge(order.amount);
    return this.orderRepo.save(order);
  }
}
```

```
❌  OrderService ──▶ Razorpay            (welded to one provider)

✅  OrderService ──▶ PaymentGateway      (abstraction: "has charge()")
                        ▲        ▲
                   Razorpay    Stripe    (either one plugs in)
```

Now you can switch providers or pass fakes in tests without touching `OrderService`.

**Project example to mention:** in Insight IAS, the order service only calls `paymentGateway.charge()`, so the payment provider can change without touching order logic. *(Adjust to what you actually built.)*

**Follow-ups**

- **Most useful day to day?** S and D: clean layers and injected dependencies make code testable.
- **Can SOLID be overused?** Yes. Too many tiny classes make simple code hard to read. Apply it where change is likely.
- **Composition or inheritance?** Prefer composition; deep inheritance often breaks Liskov.

More: [25-testing-quality/learn.md](25-testing-quality/learn.md), section 8

</details>

---

## Q11. Dependency injection

<details class="q">
<summary>Show answer</summary>

**Short answer**

Dependency injection means a class **receives** its dependencies from outside instead of **creating** them itself. This makes code easy to swap and easy to test. It's how you apply the "D" in SOLID.

**Example**

```js
// ❌ creates its own dependencies: can't test without a real DB and email server
class UserService {
  async register(data) {
    const user = await new MongoUserRepo().create(data);
    await new SendGridMailer().send(user.email, 'Welcome');
  }
}

// ✅ dependencies are passed in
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

// production
new UserService({ userRepo: new MongoUserRepo(), mailer: new SesMailer() });

// unit test
const mailer = { send: jest.fn() };
new UserService({ userRepo: { create: async (d) => d }, mailer });
```

```
❌ Without DI                        ✅ With DI
UserService                          app.js / test file
  ├── new MongoUserRepo()              ├── creates repo   (real or fake)
  └── new SendGridMailer()             ├── creates mailer (real or fake)
                                       └──▶ new UserService({ userRepo, mailer })
```

**Ways to inject**

- **Constructor** (most common): `new UserService({ repo })`
- **Function parameter:** `createUser(data, { repo })`
- **Setter:** `service.setMailer(m)` (rare)

**Follow-ups**

- **What is a DI container?** A library that creates and wires dependencies for you (NestJS, Angular, InversifyJS).
- **Is there DI in React?** Yes. Context and props pass dependencies in instead of importing them.
- **Is `require('./db')` inside a service DI?** No, that's a hard-wired dependency.

More: [25-testing-quality/learn.md](25-testing-quality/learn.md), section 9

</details>

---

## Q12. TypeScript: `type` vs `interface`

<details class="q">
<summary>Show answer</summary>

**Short answer**

Both describe the shape of an object, and for plain objects they're mostly interchangeable. The differences:

- `interface` is **only for object shapes**. It's extended with `extends`, and it can be **reopened** (declaration merging).
- `type` can name **anything**: unions, primitives, tuples, functions, mapped and conditional types. It **can't** be reopened.

My rule: `interface` for object shapes and contracts (API models, classes that `implements` it), `type` for unions and anything computed. Most important: be consistent across the team.

**Example**

```ts
// Both work for objects
interface User { id: number; name: string }
type UserT = { id: number; name: string };

// Extending
interface Admin extends User { role: 'admin' }
type AdminT = UserT & { role: 'admin' };        // & = intersection

// Only `type` can do these
type Status = 'active' | 'blocked';              // union
type Id = string | number;
type Point = [number, number];                   // tuple
type Handler = (e: Event) => void;               // function
```

| | `interface` | `type` |
|---|---|---|
| Object shapes | ✓ | ✓ |
| Unions, primitives, tuples | ✗ | ✓ |
| Extend | `extends` | `&` (intersection) |
| Declaration merging | ✓ | ✗ (duplicate name → error) |
| `class X implements ...` | ✓ | ✓ (object types only) |
| Mapped / conditional types | ✗ | ✓ |

**Declaration merging**

```
interface User { id: number }      ┐
interface User { name: string }    ┘──▶  User = { id: number; name: string }

type User = { id: number }
type User = { name: string }       ──▶  ❌ Error: Duplicate identifier 'User'
```

Real use: adding a field to a library's type, like `req.user` in Express:

```ts
declare global {
  namespace Express {
    interface Request { user?: { id: string; role: string } }
  }
}
```

**Follow-ups**

- **What happens on a conflict?** `interface B extends A` with an incompatible property → a clear error right there. `type B = A & { ... }` with a conflicting property silently makes that property `never`.
- **Which for React props?** Either. Pick one and stay consistent.
- **Any performance difference?** In very large codebases, `extends` is checked faster than big intersections. Rarely matters.

More: [20-typescript/learn.md](20-typescript/learn.md), section 3

</details>

---
## Q13. TypeScript: Record and Omit

<details class="q">
<summary>Show answer</summary>

**Short answer**

Both are built-in utility types that create new types from existing ones.

- `Record<Keys, Value>` builds an object type: these keys, each with this value type.
- `Omit<Type, Keys>` copies a type **without** some keys.

**Record**

```ts
type Role = 'admin' | 'teacher' | 'student';

const permissions: Record<Role, string[]> = {
  admin:   ['read', 'write', 'delete'],
  teacher: ['read', 'write'],
  student: ['read'],
};
// Missing a role, or adding an unknown one → compile error

const scores: Record<string, number> = { math: 90, english: 85 };
```

**Omit**

```ts
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

type PublicUser = Omit<User, 'password'>;       // id, name, email
type NewUser    = Omit<User, 'id'>;             // name, email, password
type Preview    = Omit<User, 'email' | 'password'>;
```

```
User                        { id, name, email, password }
Omit<User, 'password'>   →  { id, name, email }
Pick<User, 'id' | 'name'> → { id, name }

Record<Role, string[]>   →  { admin: string[], teacher: string[], student: string[] }
```

**Related utility types**

| Type | Does |
|---|---|
| `Pick<User, 'id' \| 'name'>` | keep only these keys |
| `Partial<User>` | make all keys optional |
| `Readonly<User>` | make all keys read-only |

Combined example: `Partial<Omit<User, 'id'>>` for an update payload.

**Follow-ups**

- **How are they built?** `Record<K, T> = { [P in K]: T }` and `Omit<T, K> = Pick<T, Exclude<keyof T, K>>`.
- **Omit vs Pick?** Omit removes keys; Pick keeps only listed keys. Pick is safer for API responses: a new secret field won't leak.
- **Gotcha:** `Omit` doesn't error on a misspelled key, and types don't remove data at runtime; you must still strip `password` in code.

More: [20-typescript/learn.md](20-typescript/learn.md), section 8

</details>

---

## Q14. Calling a child component's method from the parent

<details class="q">
<summary>Show answer</summary>

**Short answer**

- **Preferred:** control the child with props (lift state up), because React is declarative.
- **When you need a command** (focus, reset, play, scroll): use a ref.
  - The parent creates `useRef`.
  - The child uses `forwardRef` + `useImperativeHandle` to expose specific methods.
  - The parent calls `ref.current.method()`.

**Example**

```jsx
import { forwardRef, useImperativeHandle, useRef, useState } from 'react';

const Counter = forwardRef(function Counter(props, ref) {
  const [count, setCount] = useState(0);

  useImperativeHandle(ref, () => ({
    reset() { setCount(0); },
    increment() { setCount(c => c + 1); },
  }), []);

  return <p>Count: {count}</p>;
});

function Parent() {
  const counterRef = useRef(null);
  return (
    <>
      <Counter ref={counterRef} />
      <button onClick={() => counterRef.current.increment()}>+1</button>
      <button onClick={() => counterRef.current.reset()}>Reset</button>
    </>
  );
}
```

```
┌─────────────── Parent ───────────────┐
│ counterRef = useRef(null)            │
│ onClick → counterRef.current.reset() │
└──────────────────┬───────────────────┘
                   │ ref
                   ▼
┌─────────────── Counter ──────────────┐
│ useImperativeHandle(ref, () => ({    │
│   reset, increment                   │  ← only these are exposed
│ }))                                  │
│ count state stays private            │
└──────────────────────────────────────┘
```

In **React 19**, `ref` is a normal prop, so `forwardRef` isn't needed. For a **class** child component, a ref gives you the instance directly: `ref.current.method()`.

**Communication summary**

| Direction | Use |
|---|---|
| Parent → child (data) | props |
| Child → parent | callback props: `onChange={handleChange}` |
| Parent → child (command) | ref + `useImperativeHandle` |
| Between siblings | lift state to the parent, or Context |

**Follow-ups**

- **Why not pass the ref straight to the DOM element?** That exposes the whole DOM node. `useImperativeHandle` exposes only what you choose.
- **Gotcha:** `ref.current` is `null` until the child mounts. Call it in event handlers or effects.

More: [16-react-advanced/learn.md](16-react-advanced/learn.md), section 11

</details>

---

## Q15. Controlled vs uncontrolled components

<details class="q">
<summary>Show answer</summary>

**Short answer**

- **Controlled:** React state holds the input's value. You pass `value` and update it in `onChange`. React is the **single source of truth**.
- **Uncontrolled:** the **DOM** holds the value. You give an optional `defaultValue` and read the value when you need it, with a `ref` or `FormData`.

```
Controlled:    user types ─▶ onChange ─▶ setState ─▶ re-render ─▶ input shows the state value
               (React state = source of truth)

Uncontrolled:  user types ─▶ the DOM input keeps the value itself
               on submit  ─▶ read it: ref.current.value  /  FormData
```

**Example**

```jsx
// Controlled
function NameForm() {
  const [name, setName] = useState('');
  return (
    <>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      {name.length < 3 && <p>Too short</p>}        {/* live validation is easy */}
    </>
  );
}

// Uncontrolled
function NameFormUncontrolled() {
  const inputRef = useRef(null);
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(inputRef.current.value);            // read only when needed
  };
  return (
    <form onSubmit={handleSubmit}>
      <input defaultValue="Raaz" ref={inputRef} />
      <button>Save</button>
    </form>
  );
}
```

| | Controlled | Uncontrolled |
|---|---|---|
| Value lives in | React state | the DOM |
| Set initial value | `value` | `defaultValue` |
| Read value | from state, any time | `ref` or `FormData`, when needed |
| Re-renders on each key | yes | no |
| Best for | live validation, formatting, dependent fields | simple forms, file inputs, many fields |

**Follow-ups**

- **Warning "changing an uncontrolled input to be controlled"?** The `value` started as `undefined`, then became a string. Always give a defined value: `value={name ?? ''}`.
- **`value` without `onChange`?** The input becomes read-only, and React warns.
- **File inputs?** Always uncontrolled: `<input type="file" ref={fileRef} />`.
- **React Hook Form?** Uses uncontrolled inputs + refs, so typing doesn't re-render the whole form. Good for big forms.

More: [13-react/learn.md](13-react/learn.md), section 14

</details>

---
## Q16. Lazy loading in React

<details class="q">
<summary>Show answer</summary>

**Short answer**

Lazy loading means loading a component's code **only when it's needed**, instead of in the first bundle. This makes the first page load faster.

In React you use:
- `React.lazy()` with a dynamic `import()` to load the component.
- `<Suspense>` to show a fallback (like a spinner) while it loads.

The bundler (Vite/webpack) automatically puts that component in a **separate file (chunk)**.

```
Without lazy:
  first load ──▶ main.js [ Home + Courses + Admin ]       one big file, slow start

With lazy:
  first load ──▶ main.js [ Home ]                          small, fast start
  user opens /admin ──▶ Admin.chunk.js downloads
                        ──▶ <Suspense> shows fallback ──▶ Admin renders
```

**Syntax**

```jsx
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./Dashboard'));   // must be a default export

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Dashboard />
    </Suspense>
  );
}
```

**Implementation 1: per route (most common)**

```jsx
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Home    = lazy(() => import('./pages/Home'));
const Courses = lazy(() => import('./pages/Courses'));
const Admin   = lazy(() => import('./pages/Admin'));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Spinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
```

A student never downloads the Admin code unless they open `/admin`.

**Implementation 2: on demand (load when the user clicks)**

```jsx
const ReportModal = lazy(() => import('./ReportModal'));

function Page() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Show report</button>
      {open && (
        <Suspense fallback={<Spinner />}>
          <ReportModal onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
```

The modal's code downloads only on the first click.

**Named exports**

`lazy` expects a default export. For a named export:

```jsx
const BarChart = lazy(() =>
  import('./Charts').then((module) => ({ default: module.BarChart }))
);
```

**Handling load errors**

If the chunk fails to download (network issue), the error goes to the nearest **Error Boundary** (here, from the `react-error-boundary` package):

```jsx
<ErrorBoundary fallback={<p>Couldn't load. Please refresh.</p>}>
  <Suspense fallback={<Spinner />}>
    <Dashboard />
  </Suspense>
</ErrorBoundary>
```

**How it works**

1. `import('./Dashboard')` returns a Promise; the bundler makes `Dashboard` a separate chunk.
2. On first render, the lazy component isn't loaded yet, so React shows the nearest `<Suspense>` fallback.
3. When the chunk arrives, React renders the real component. Later renders use the cached module.

**Follow-ups**

- **Where should you declare `lazy`?** At the top level of the file, never inside a component, or it reloads and loses state on every render.
- **When not to lazy-load?** Small components, and anything visible on first load (above the fold). Splitting them adds extra requests.
- **Can you preload?** Yes. Call the import early, e.g. `onMouseEnter={() => import('./Dashboard')}`.
- **Next.js?** Use `dynamic(() => import('./Chart'), { ssr: false })`.
- **Lazy-loading images?** Use `<img loading="lazy">`, which is built into the browser.

More: [16-react-advanced/learn.md](16-react-advanced/learn.md), sections 6 and 11

</details>

---

## Q17. Hydration in React

<details class="q">
<summary>Show answer</summary>

**Short answer**

With server-side rendering (SSR), the server sends ready-made HTML, so the page shows quickly but isn't interactive yet. **Hydration** is when React loads in the browser, matches its components to that HTML, and attaches event handlers and state, without rebuilding the DOM.

```
 Server                         Browser
 ──────                         ───────
 render <App/> → HTML  ───────▶ ① shows the HTML      visible, NOT clickable
                                ② downloads the JS
                                ③ hydrateRoot()       React matches the HTML,
                                                      attaches events + state
                                ④ interactive ✓
```

```js
// Client-side rendering: build the DOM from scratch
createRoot(document.getElementById('root')).render(<App />);

// SSR: reuse the server HTML
hydrateRoot(document.getElementById('root'), <App />);
```

**Hydration mismatch**

If the server HTML differs from the first browser render, React warns.

| Cause | Fix |
|---|---|
| `Date.now()`, `Math.random()` during render | set them in `useEffect`, or pass them from the server |
| `window`, `localStorage` during render | read them in `useEffect` |
| invalid HTML (`<div>` inside `<p>`) | fix the markup |

**Follow-ups**

- **Why SSR + hydration instead of plain CSR?** A faster first paint and better SEO. The cost: the page looks ready before it's interactive.
- **Selective hydration (React 18):** with `<Suspense>`, parts of the page hydrate separately, and the part the user clicks goes first.
- **Server Components:** they run only on the server, send no JS and need no hydration. Only `'use client'` components hydrate.

More: [16-react-advanced/learn.md](16-react-advanced/learn.md), section 10

</details>

---

## Q18. Reconciliation in React

<details class="q">
<summary>Show answer</summary>

**Short answer**

Reconciliation is how React updates the screen. When state changes, React builds a **new virtual DOM tree**, **compares** it with the previous one (diffing), and applies **only the differences** to the real DOM.

To keep the comparison fast, React follows 3 rules:

1. **Different element type** (`<div>` → `<span>`, `<AdminPanel>` → `<UserPanel>`): throw away the old subtree and build a new one. Its state is lost.
2. **Same type:** keep the DOM node and only update what changed (attributes, text). A component keeps its state and re-renders with the new props.
3. **Lists:** match children by `key`.

```
state change
   │
   ▼
Render phase    new virtual tree ──compare──▶ old virtual tree     pure, can be paused
   │            → list of minimal changes
   ▼
Commit phase    apply only those changes to the real DOM           synchronous
   │
   ▼
useLayoutEffect ──▶ browser paints ──▶ useEffect
```

**Keys in lists**

```
Before                      After
<li key="a">A</li>          <li key="c">C</li>   ← new key: insert only this one
<li key="b">B</li>          <li key="a">A</li>   ← same key: reuse, just move
                            <li key="b">B</li>   ← same key: reuse
```

With `key={index}`, adding an item at the top changes every index, so React thinks every row changed. Rows re-render, and input state can end up on the wrong row. Use a stable id.

**Example: type change resets state**

```jsx
{isAdmin ? <AdminPanel /> : <UserPanel />}   // different types → old one unmounts, state lost

<ProfileForm key={userId} />                 // trick: a new key forces a fresh component
```

**Fiber**

Since React 16, the reconciler is called **Fiber**. It splits rendering into small units of work, so React can **pause, prioritise and resume** it. Urgent updates (typing) can go before slow ones (a big list). This is what makes concurrent features like `useTransition` possible.

**Follow-ups**

- **Virtual DOM vs reconciliation vs Fiber?** Virtual DOM = the JS copy of the UI. Reconciliation = the comparing process. Fiber = the engine that runs it.
- **Is the virtual DOM faster than the real DOM?** Not by itself. It lets you write UI declaratively while React keeps real DOM updates to a minimum.

More: [16-react-advanced/learn.md](16-react-advanced/learn.md), section 2 · [13-react/learn.md](13-react/learn.md), sections 3–4

</details>

---
## Q19. `useEffect` vs `useLayoutEffect`

<details class="q">
<summary>Show answer</summary>

**Short answer**

Both run after React updates the DOM. The difference is **when**:

- `useEffect` runs **after the browser paints**. It doesn't block the screen. Use it for almost everything: data fetching, subscriptions, timers, logging.
- `useLayoutEffect` runs **after the DOM update but before the paint**, synchronously. Use it only when you must **measure the layout and fix it before the user sees it** (no flicker).

```
render ─▶ React updates DOM ─▶ useLayoutEffect ─▶ browser paints ─▶ useEffect
                               (blocks the paint)   (user sees it)    (after paint)
```

**Example: position a tooltip without a flicker**

```jsx
function Tooltip({ targetTop, children }) {
  const ref = useRef(null);
  const [top, setTop] = useState(0);

  useLayoutEffect(() => {
    const { height } = ref.current.getBoundingClientRect();   // measure
    setTop(targetTop - height - 8);                           // fix before paint
  }, [targetTop]);

  return <div ref={ref} style={{ position: 'absolute', top }}>{children}</div>;
}
```

With `useEffect`, the user would first see the tooltip at `top: 0`, then see it jump.

| | `useEffect` | `useLayoutEffect` |
|---|---|---|
| Runs | after paint | before paint |
| Blocks the screen | no | yes (keep it short) |
| Use for | fetching, subscriptions, timers | measuring DOM, scroll position, avoiding flicker |
| Default choice | ✓ | only when you see a flicker |

**Follow-ups**

- **SSR?** `useLayoutEffect` doesn't run on the server (there's no layout there). Older React versions printed a warning.
- **Why does my effect run twice in development?** Strict Mode mounts, unmounts and mounts again to catch missing cleanups. It doesn't happen in production.
- **`useInsertionEffect`?** Runs even earlier; meant for CSS-in-JS libraries, not app code.

More: [16-react-advanced/learn.md](16-react-advanced/learn.md), section 3

</details>

---
## Q20. How do you optimize React components?

<details class="q">
<summary>Show answer</summary>

**Short answer**

**Measure first, then fix the cause.** Most slowness is **re-rendering too much** or **doing too much work per render**.

1. **Measure:** React DevTools Profiler shows which components render, how often, and how long.
2. **Re-render less:**
   - keep state close to where it's used, so a change doesn't re-render the whole page
   - `React.memo` for children that get the same props
   - `useCallback` / `useMemo` to keep the props of those memo children stable
   - split big Contexts; use stable `key`s
3. **Do less per render:** `useMemo` for expensive calculations; `useTransition` / `useDeferredValue` for heavy updates.
4. **Load less:** lazy loading (Q16), lazy images, smaller libraries.
5. **Long lists:** render only the visible rows (virtualization).

**Why components re-render**

```
setCount() in App
      │
      ▼
┌────────────────── App ──────────────────┐
│   Header      Sidebar      Counter      │   all children re-render by default,
└─────────────────────────────────────────┘   even if their props didn't change

With memo(Header), memo(Sidebar) and stable props:
   App ──▶ Header    skipped ✓
       ──▶ Sidebar   skipped ✓
       ──▶ Counter   re-renders (it uses count)
```

**Example**

```jsx
const Row = memo(function Row({ item, onSelect }) {
  return <li onClick={() => onSelect(item.id)}>{item.name}</li>;
});

function List({ items, query }) {
  const [selected, setSelected] = useState(null);

  // same function on every render → Row's memo can skip
  const handleSelect = useCallback((id) => setSelected(id), []);

  // filter only when items or query change
  const visible = useMemo(
    () => items.filter((i) => i.name.includes(query)),
    [items, query]
  );

  return <ul>{visible.map((i) => <Row key={i.id} item={i} onSelect={handleSelect} />)}</ul>;
}
```

Without `useCallback`, `handleSelect` is a **new function on every render**, so `memo` sees a "changed" prop and re-renders every row anyway.

| Common mistake | Fix |
|---|---|
| Inline `{}` / `() => {}` props to a memo child | `useMemo` / `useCallback`, or move it outside |
| State too high (typing re-renders the whole page) | move the state down into the component that uses it |
| One big Context with many values | split it; memoize the `value` |
| `key={index}` in a changing list | `key={item.id}` |
| Heavy calculation on every render | `useMemo` |

**Follow-ups**

- **Should you memo everything?** No. Memo has a cost (comparing props, memory). Add it where the profiler shows wasted renders.
- **React Compiler?** It memoizes automatically at build time, so most manual `useMemo`/`useCallback` isn't needed when it's enabled.
- **`useTransition`?** Marks an update as non-urgent, so typing stays smooth while a big list re-renders.

More: [16-react-advanced/learn.md](16-react-advanced/learn.md), sections 4–6

</details>

---
## Q21. Rendering a list with lakhs of items in React

<details class="q">
<summary>Show answer</summary>

**Short answer**

Never put lakhs of elements in the DOM. The browser would freeze. Combine these:

1. **Don't load it all:** server-side pagination or infinite scroll; filter and sort on the server.
2. **Virtualization (windowing):** render only the ~20 rows that are visible, plus a few extra, and swap them as the user scrolls. Libraries: TanStack Virtual, react-window, react-virtuoso.
3. **Cheap rows:** `React.memo` rows, `key={item.id}`, stable callbacks (Q20).
4. **Fast typing:** debounce the search box; `useDeferredValue` for the filtered list.
5. **Heavy sorting/filtering in the browser:** move it to a Web Worker.

**How virtualization works**

```
1,00,000 items in data
┌──────────────────────────────┐
│ row 1 … row 980              │   NOT in the DOM (just empty space)
├──────────────────────────────┤
│ row 981                      │ ┐
│ row 982                      │ │  ~20 visible rows:
│ …                            │ │  the ONLY ones rendered
│ row 1000                     │ ┘
├──────────────────────────────┤
│ row 1001 … row 1,00,000      │   NOT in the DOM (just empty space)
└──────────────────────────────┘
DOM nodes: ~25 instead of 1,00,000
```

**Example: the idea in a few lines**

```jsx
function VirtualList({ items, rowHeight = 40, height = 600 }) {
  const [scrollTop, setScrollTop] = useState(0);

  const start = Math.floor(scrollTop / rowHeight);                       // first visible row
  const end = Math.min(items.length, start + Math.ceil(height / rowHeight) + 5);

  return (
    <div style={{ height, overflowY: 'auto' }} onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}>
      <div style={{ height: items.length * rowHeight, position: 'relative' }}>  {/* full height → real scrollbar */}
        {items.slice(start, end).map((item, i) => (
          <div key={item.id} style={{ position: 'absolute', top: (start + i) * rowHeight, height: rowHeight }}>
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}
```

In real projects, use a library. With TanStack Virtual:

```jsx
const virtualizer = useVirtualizer({
  count: items.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 40,
});
// render virtualizer.getVirtualItems(), each positioned at item.start
```

**Follow-ups**

- **Rows with different heights?** Libraries measure each row after it renders (e.g. `measureElement` in TanStack Virtual).
- **Pagination vs infinite scroll vs virtualization?** Pagination: users jump to pages, simplest. Infinite scroll: feeds. Virtualization: when many rows are already loaded. Infinite scroll + virtualization is common.
- **Downside?** `Ctrl+F` can't find rows that aren't rendered, and screen readers need care.
- **Big tables?** TanStack Table + TanStack Virtual, or a grid like AG Grid, which virtualizes for you.

More: [16-react-advanced/learn.md](16-react-advanced/learn.md), section 7

</details>

---
## Q22. Context API vs Redux: how do you choose?

<details class="q">
<summary>Show answer</summary>

**Short answer**

- **Context** passes a value down the tree without prop drilling. It's a **delivery mechanism**, not a full state manager: when its value changes, **every component that uses it re-renders**.
- **Redux Toolkit** is a **central store** with actions and reducers. Components read with selectors and re-render **only when the part they selected changes**. It also gives DevTools (time travel) and middleware.

How I choose:

- **Context** (+ `useState`/`useReducer`): small global data that **rarely changes**: theme, logged-in user, language.
- **Redux Toolkit:** a large app with a lot of shared state that **changes often**, complex update logic, many developers.
- **Data from an API:** neither. Use RTK Query or TanStack Query (caching, refetching, loading states).

```
Is it data from an API?
  ├─ yes ─▶ RTK Query / TanStack Query
  └─ no ──▶ Needed by many distant components?
              ├─ no ──▶ local useState, or lift state up
              └─ yes ─▶ Changes often, or complex logic?
                          ├─ no ──▶ Context
                          └─ yes ─▶ Redux Toolkit (or Zustand)
```

**The re-render difference**

```
Context value { user, theme, cart }: only cart changed
  ├─ Header    uses user    re-renders  ✗ wasted
  ├─ ThemeBtn  uses theme   re-renders  ✗ wasted
  └─ Cart      uses cart    re-renders  ✓

Redux store: only cart changed
  ├─ Header    useSelector(s => s.user)    skipped  ✓
  ├─ ThemeBtn  useSelector(s => s.theme)   skipped  ✓
  └─ Cart      useSelector(s => s.cart)    re-renders ✓
```

**Example**

```jsx
// Context
const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const value = useMemo(() => ({ user, setUser }), [user]);   // avoid a new object every render
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

const { user } = useContext(AuthContext);
```

```js
// Redux Toolkit
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addItem(state, action) { state.items.push(action.payload); },  // Immer turns this into a new state
  },
});
export const { addItem } = cartSlice.actions;
const store = configureStore({ reducer: { cart: cartSlice.reducer } });

// in a component
const count = useSelector((s) => s.cart.items.length);
const dispatch = useDispatch();
dispatch(addItem(course));
```

| | Context | Redux Toolkit |
|---|---|---|
| What it is | a way to pass values down | a state management library |
| Re-renders | all consumers | only components whose selected data changed |
| Setup | built in, tiny | a package, slices, store |
| DevTools / middleware | no | yes |
| Best for | theme, auth, language | large, frequently changing shared state |

**Follow-ups**

- **Reducers must be pure (Q9).** Immer lets you write `state.items.push()` while still producing a new state object.
- **Fixing Context re-renders?** Split it into several contexts, memoize the value, or move to a store with selectors.
- **Zustand?** A small store with selectors and very little boilerplate; a middle ground.
- **Context is a form of dependency injection (Q11):** components receive values instead of importing them.

More: [13-react/learn.md](13-react/learn.md), sections 12–13 · [16-react-advanced/learn.md](16-react-advanced/learn.md), section 9

</details>

---
## Q23. How do you optimize a slow database query?

<details class="q">
<summary>Show answer</summary>

**Short answer**

1. **Find it:** slow query log, APM, Query Store (SQL Server), profiler (MongoDB).
2. **Read the execution plan:** SQL Server *actual execution plan* + `SET STATISTICS IO ON`; MongoDB `.explain('executionStats')`. Look for full scans.
3. **Fix the cause:**
   - add an **index** for the `WHERE` and `ORDER BY` columns (compound, in the right order)
   - select **only the columns you need** (a covering index can then answer alone)
   - keep conditions **index-friendly**: no functions on the indexed column
   - remove **N+1** queries (one query per row)
   - paginate with **keyset**, not a big `OFFSET`
   - **cache** hot, rarely-changing results
4. **Measure again.** Compare reads and time before vs after.

**Why an index helps**

```
Without index (full scan)
  WHERE email = 'a@x.com'  ──▶ check row 1, 2, 3, … 10,00,000         slow, O(n)

With an index on email (B-tree, kept sorted)
  WHERE email = 'a@x.com'  ──▶ root ─▶ branch ─▶ leaf ─▶ row            ~3–4 steps
```

**Example: SQL Server**

```sql
-- ❌ function on the column → index can't be used; SELECT * reads everything
SELECT * FROM Orders WHERE YEAR(CreatedAt) = 2026 AND Status = 'PAID';

-- ✅ index + range condition + only needed columns
CREATE INDEX IX_Orders_Status_CreatedAt ON Orders (Status, CreatedAt) INCLUDE (Total);

SELECT Id, Total FROM Orders
WHERE Status = 'PAID' AND CreatedAt >= '2026-01-01' AND CreatedAt < '2027-01-01';
```

**Example: MongoDB**

```js
db.orders.createIndex({ status: 1, createdAt: -1 });

db.orders.find({ status: 'PAID' }).sort({ createdAt: -1 }).limit(20).explain('executionStats');
// good: IXSCAN (not COLLSCAN), totalDocsExamined close to nReturned
```

**N+1 queries**

```js
// ❌ 1 query for orders + 1 query per order = 101 queries
const orders = await Order.find();
for (const o of orders) o.user = await User.findById(o.userId);

// ✅ 2 queries in total
const orders = await Order.find().lean();
const users = await User.find({ _id: { $in: orders.map((o) => o.userId) } }).lean();
```

**Pagination**

```sql
-- ❌ reads and throws away 1,00,000 rows
SELECT Id, Title FROM Posts ORDER BY Id OFFSET 100000 ROWS FETCH NEXT 20 ROWS ONLY;

-- ✅ keyset: continue after the last id the user saw
SELECT TOP 20 Id, Title FROM Posts WHERE Id > @lastId ORDER BY Id;
```

**Follow-ups**

- **Can you have too many indexes?** Yes. Each one slows down inserts/updates and uses storage. Index for your real query patterns.
- **Compound index order?** Equality columns first, then sort, then range (MongoDB calls it the **ESR** rule). A compound index only helps queries that use its leftmost columns.
- **Clustered vs non-clustered (SQL Server)?** Clustered = the table itself is stored in that order (one per table). Non-clustered = a separate sorted structure that points to the rows.
- **Still slow after indexing?** Cache (Redis), denormalize, read replicas, or archive old data.

*Prepare one real example from your SQL Server work: the query, what the plan showed, what you changed, and the before/after time.*

More: [22-sql/learn.md](22-sql/learn.md), sections 7 and 13 · [21-mongodb/learn.md](21-mongodb/learn.md), sections 7–10

</details>

---
## Q24. Load balancer, circuit breaker and idempotency

<details class="q">
<summary>Show answer</summary>

**Short answer**

- **Load balancer:** spreads requests across several servers and skips unhealthy ones.
- **Circuit breaker:** when a service you call keeps failing, stop calling it for a while and **fail fast**, so you don't go down with it.
- **Idempotency:** doing the same request **many times has the same effect as doing it once**, so retries are safe.

---

**1. Load balancer**

```
                       ┌──▶ Server 1   ✓ healthy
Clients ──▶ Load  ─────┼──▶ Server 2   ✓ healthy
            balancer   └──▶ Server 3   ✗ failed health check → gets no traffic
```

- **Algorithms:** round robin (take turns), least connections (least busy server), IP hash (same user → same server).
- **L4 vs L7:** L4 routes by IP/port; L7 understands HTTP and can route by path or header (`/api` → API servers).
- **Examples:** Nginx, AWS Application Load Balancer.
- Servers must be **stateless**: keep sessions in Redis or use JWT, because the next request may hit another server.

```nginx
upstream api {
  least_conn;
  server 10.0.0.1:3000;
  server 10.0.0.2:3000;
}
server {
  listen 80;
  location / { proxy_pass http://api; }
}
```

---

**2. Circuit breaker**

Without one, a dead payment API makes every request wait for a timeout. Threads, connections and memory pile up, and your app goes down too.

```
          too many failures
CLOSED ──────────────────────▶ OPEN
(calls go through)              (fail fast, don't call)
   ▲                               │
   │ test call succeeds            │ cooldown ends
   │                               ▼
   └─────────────────────────  HALF-OPEN
                               (let a test call through;
                                if it fails → OPEN again)
```

```js
class CircuitBreaker {
  constructor(fn, { threshold = 5, cooldownMs = 10_000 } = {}) {
    Object.assign(this, { fn, threshold, cooldownMs, failures: 0, openedAt: 0 });
  }

  async call(...args) {
    const open = this.failures >= this.threshold;
    if (open && Date.now() - this.openedAt < this.cooldownMs) {
      throw new Error('Circuit open: failing fast');           // OPEN
    }
    try {
      const result = await this.fn(...args);                   // CLOSED, or HALF-OPEN test
      this.failures = 0;                                       // success → CLOSED
      return result;
    } catch (err) {
      this.failures++;
      if (this.failures >= this.threshold) this.openedAt = Date.now();  // → OPEN
      throw err;
    }
  }
}

const payments = new CircuitBreaker(callPaymentProvider, { threshold: 5, cooldownMs: 30_000 });
```

While open, return a **fallback**: cached data, "try again later", or queue the work. In production, use a library like `opossum`.

---

**3. Idempotency**

Networks retry: a user double-clicks "Pay", or the client times out and sends again. Without idempotency, the card is charged twice.

| Method | Idempotent? |
|---|---|
| `GET`, `PUT`, `DELETE` | yes |
| `POST` | no (each call creates something) |
| `PATCH` | not guaranteed |

Make a `POST` safe with an **Idempotency-Key**:

```
Client ── POST /payments  (Idempotency-Key: abc-123) ──▶ Server
          key is new  ──▶ charge, save the result under abc-123 ──▶ 201

Client ── retry with the same key abc-123 ──────────────▶ Server
          key seen    ──▶ return the saved result, NO new charge ──▶ 201
```

```js
app.post('/payments', async (req, res) => {
  const key = req.get('Idempotency-Key');
  if (!key) return res.status(400).json({ message: 'Idempotency-Key required' });

  const saved = await IdempotencyKey.findOne({ key });
  if (saved) return res.status(saved.status).json(saved.body);   // replay, no new charge

  const payment = await chargeCard(req.body);
  await IdempotencyKey.create({ key, status: 201, body: payment }); // unique index on key
  res.status(201).json(payment);
});
```

**Follow-ups**

- **Two identical requests at the same moment?** Insert the key **first** (status "processing") with a **unique index**. The second insert fails, so you return `409` or wait.
- **Webhooks?** Providers resend events. Save each event id with a unique index and skip ones you've seen.
- **How do the three work together?** The load balancer spreads the load, the circuit breaker protects you when a dependency fails, and idempotency makes retries safe.
- **Retries?** Use exponential backoff + jitter, and retry only idempotent operations.

More: [23-system-design/learn.md](23-system-design/learn.md), sections 3, 8, 9 · [18-express-api/learn.md](18-express-api/learn.md), section 12

</details>

---
## Q25. How do you handle millions of requests in Node.js?

<details class="q">
<summary>Show answer</summary>

**Short answer**

First ask: **millions per day or per second?** 1 million per day is only ~12 requests per second on average. Plan for the **peak**.

Node handles many requests on one thread because it **never waits on I/O**: it starts a DB call, serves other requests, and continues when the result arrives. To scale it:

1. **Never block the event loop:** async I/O only; CPU-heavy work goes to worker threads or a queue.
2. **Use every CPU core:** cluster mode or PM2 (`pm2 start app.js -i max`), or one container per core.
3. **Scale out:** many **stateless** instances behind a load balancer (Q24). Sessions go in Redis, or use JWT.
4. **Cache:** CDN for static files, Redis for hot data, HTTP cache headers.
5. **Protect the database:** indexes (Q23), connection pooling, read replicas.
6. **Queue slow work:** emails, PDFs, video → BullMQ/SQS + workers; reply `202 Accepted` right away.
7. **Protect the system:** rate limiting, timeouts, circuit breakers, autoscaling.
8. **Measure:** load test (k6, autocannon); watch p95/p99 latency, error rate, event-loop lag.

**One thread, many requests**

```
req A ──▶ start DB query ──── (thread is free, serves others) ────▶ result ──▶ respond A
req B ──▶ start DB query ──── (thread is free, serves others) ────▶ result ──▶ respond B
req C ──▶ read cache ──▶ respond C
          the OS and libuv do the waiting, not the JS thread
```

**The architecture**

```
Users
  │
  ▼
CDN  (static files, cached pages)
  │
  ▼
Load balancer
  ├──▶ Node instance 1 ┐
  ├──▶ Node instance 2 ├── stateless; each uses all cores (cluster / PM2)
  └──▶ Node instance N ┘
          │
          ├──▶ Redis        cache, sessions, rate-limit counters
          ├──▶ Queue ──▶ Workers      emails, PDFs, heavy jobs
          └──▶ DB primary (writes) + read replicas (reads)
```

**Example: don't block, offload**

```js
// ❌ blocks the event loop: every other user waits
app.get('/report', (req, res) => {
  const data = fs.readFileSync('big.csv');      // sync I/O
  res.json(heavyCalculation(data));             // CPU-heavy on the main thread
});

// ✅ queue it and reply immediately
app.get('/report', async (req, res) => {
  await reportQueue.add('build', { userId: req.user.id });
  res.status(202).json({ message: 'Your report is being prepared' });
});
```

**Example: use all cores**

```js
const cluster = require('node:cluster');
const os = require('node:os');

if (cluster.isPrimary) {
  for (let i = 0; i < os.availableParallelism(); i++) cluster.fork();
  cluster.on('exit', () => cluster.fork());    // replace a crashed worker
} else {
  require('./server');                          // every worker runs the app on the same port
}
```

**Follow-ups**

- **Cluster vs worker threads?** Cluster = more processes, to serve more requests. Worker threads = run CPU-heavy work inside one process without blocking it.
- **What usually breaks first?** The database, not Node. That's why caching, indexes and replicas matter.
- **How do you know it's working?** Load test before launch; in production, monitor p99 latency, error rate, CPU, memory, event-loop lag and DB connections.

More: [17-node-advanced/learn.md](17-node-advanced/learn.md), sections 1–4 · [23-system-design/learn.md](23-system-design/learn.md), section 13

</details>

---
## Q26. How do you debug production bugs, and how do you log?

<details class="q">
<summary>Show answer</summary>

**Short answer**

**Debugging steps**

1. **Check the impact first.** If it's severe, roll back or switch off the feature flag. Stop the damage, then investigate.
2. **Gather evidence:** the error tracker (Sentry) stack trace, logs filtered by **request id** or user, and dashboards. Did errors start right after a deploy?
3. **Reproduce** it locally or in staging with the same input and data.
4. **Fix it and add a test** that fails without the fix. Deploy and watch the metrics.
5. **Post-mortem:** record the root cause, and add the alert or log that would have caught it sooner.

```
Alert / user report
      │
      ▼
Severe? ── yes ──▶ roll back / feature flag off   (stop the damage first)
      │
      ▼
Evidence: Sentry stack trace + logs by requestId + dashboards (last deploy?)
      │
      ▼
Reproduce ──▶ Fix + regression test ──▶ Deploy ──▶ Watch metrics
      │
      ▼
Post-mortem: root cause, better alerts and logs
```

**How I log**

- **Structured JSON logs** (pino or winston), not `console.log` strings, so they can be searched and filtered.
- **Levels:** `error`, `warn`, `info`, `debug`. Debug is off in production.
- **A request id on every log line**, also passed to other services, so one request can be traced end to end.
- **Useful context:** user id, route, status code, duration.
- **Never log secrets or personal data:** passwords, tokens, card numbers. Redact them.
- **Send logs to one place:** ELK/OpenSearch, CloudWatch, Datadog or Loki, with alerts and a retention period.
- **Errors go to Sentry**, with source maps for readable stack traces.

**Example**

```js
const pino = require('pino');
const { randomUUID } = require('node:crypto');

const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  redact: ['req.headers.authorization', '*.password'],
});

// give every request an id and a logger that includes it
app.use((req, res, next) => {
  req.id = req.get('x-request-id') || randomUUID();
  req.log = logger.child({ requestId: req.id });
  res.set('x-request-id', req.id);
  next();
});

// central error handler
app.use((err, req, res, next) => {
  req.log.error({ err, path: req.path, userId: req.user?.id }, 'request failed');
  res.status(500).json({ message: 'Something went wrong', requestId: req.id });
});
```

One log line, easy to search by `requestId`:

```json
{"level":50,"requestId":"7f3c9a","userId":"u_42","path":"/payments","msg":"request failed","err":{"type":"TimeoutError","message":"Payment provider timed out"}}
```

**Logs, metrics and traces**

| | Answers | Tools |
|---|---|---|
| Logs | what happened? | pino + ELK / CloudWatch |
| Metrics | how much, how fast? (error rate, p99 latency) | Prometheus + Grafana, CloudWatch |
| Traces | where did the time go, across services? | OpenTelemetry, Jaeger, Datadog |

**Follow-ups**

- **A bug you can't reproduce?** Compare a failing request with a working one; check environment differences (data, config, versions, time zone); add targeted logs temporarily.
- **Frontend production errors?** Error boundaries + Sentry, with source maps uploaded privately.
- **Can you log too much?** Yes: cost and noise. Sample debug logs and set a retention period.

*Prepare one real incident: what broke, how you found the cause, the fix, and what you changed afterwards.*

More: [17-node-advanced/learn.md](17-node-advanced/learn.md), sections 9 and 12 · [26-devops-aws/learn.md](26-devops-aws/learn.md), section 10

</details>

---
## Q27. Claude Code: modes

<details class="q">
<summary>Show answer</summary>

**Short answer**

Claude Code is Anthropic's coding agent: it reads the codebase, edits files and runs commands. Its **permission modes** control how much it can do without asking. Press **Shift+Tab** to switch.

| Mode | Behaviour | Use it for |
|---|---|---|
| Default | asks before editing files or running commands | normal work |
| Accept edits | edits files without asking; still asks for risky commands | when the plan is approved |
| Plan mode | read-only: explores and proposes a plan, no changes | any non-trivial task (start here) |
| Auto | a safety check decides which actions can run without asking | long tasks |
| Bypass permissions | never asks (`--dangerously-skip-permissions`) | only inside a sandbox/container |

```bash
claude --permission-mode plan   # start in plan mode
claude -p "fix lint errors"     # headless: run once, print result (scripts, CI)
```

It also runs in VS Code/JetBrains, a desktop app and the web.

**Follow-ups**

- **Why plan mode first?** Fixing a plan is cheaper than fixing code.
- **Is bypass safe?** Only in an isolated environment with no secrets.

*Claude Code changes often. Check `/help` for the latest.*

</details>

---

## Q28. Claude Code: skills and spec files

<details class="q">
<summary>Show answer</summary>

**Short answer**

- A **skill** is a reusable set of instructions for one kind of task, saved as a `SKILL.md` file. It answers "**how** do we do this?"
- A **spec file** is a written plan for one feature: requirements, design, tasks. It answers "**what** are we building?"

**Skill**

```
.claude/skills/api-endpoint/SKILL.md
```

```markdown
---
name: api-endpoint
description: Use when adding a REST endpoint to the Express API.
---
1. Route in src/routes with auth + zod validation.
2. Business logic in src/services, not the controller.
3. Throw AppError for errors.
4. Add Supertest tests for 200, 400 and 401.
```

- Project skills (`.claude/skills/`) are committed and shared with the team; personal ones go in `~/.claude/skills/`.
- **How to invoke:**
  - Claude uses it **automatically** when your request matches its description.
  - You can call it directly with **`/api-endpoint`**.
- Only the name and description are loaded up front, so a clear description matters.

```
session start ──▶ only each skill's name + description are loaded

"add a GET /courses endpoint" ──▶ matches the description? ──▶ full SKILL.md loads ──▶ steps followed
/api-endpoint ───────────────────────────────────────────────▶ full SKILL.md loads ──▶ steps followed
```

**Spec file**

A practice called *spec-driven development*, not a special file type.

```markdown
# Spec: Retry failed payment webhooks
## Requirements
- Retry 5 times with backoff; processing must be idempotent
## Acceptance criteria
- A duplicate event doesn't enrol the student twice
## Tasks
1. Migration  2. Queue + worker  3. Tests
```

Workflow:
1. Draft the spec in plan mode.
2. Review it and commit it.
3. Ask Claude: "implement @specs/webhook-retry.md".
4. Check the result against the acceptance criteria.

**Skill vs other features**

| | What it is |
|---|---|
| `CLAUDE.md` | project context loaded in **every** session |
| Skill | instructions loaded **only when needed** |
| Hook | a script that **always** runs on an event (e.g. format after edit) |
| MCP server | connects Claude to external tools (Jira, DB) |

</details>

---

## Q29. Keeping a team aligned with AI-assisted development

<details class="q">
<summary>Show answer</summary>

**The question:** When several developers use AI on the same product, how do you keep everyone on the same page?

**Short answer**

Keep the team's knowledge **in the repo**, so everyone's AI works from the same rules:

1. **Shared context:** a committed `CLAUDE.md` with commands, architecture and conventions (smaller ones per folder if needed).
2. **Shared workflows:** skills for recurring tasks (new endpoint, migration, tests).
3. **Shared guardrails:** `.claude/settings.json` with permission rules and hooks (e.g. auto-format after edits, block reading `.env`).
4. **Shared plans:** spec files reviewed before implementation.
5. **Same quality gates:** lint, type-check, tests in CI and human code review for every PR, whoever wrote the code.

```
repo/
├── CLAUDE.md               shared context
├── .claude/settings.json   permissions + hooks
├── .claude/skills/         shared workflows
└── specs/                  feature specs
```

**Example CLAUDE.md**

```markdown
## Commands
- Dev: npm run dev · Test: npm test · Lint: npm run lint
## Conventions
- routes → controllers → services; validate with zod; throw AppError
## Don't
- Don't add dependencies without asking
```

**Follow-ups**

- **Why hooks if CLAUDE.md already says "run the formatter"?** CLAUDE.md is guidance; a hook always runs.
- **Keeping CLAUDE.md useful?** Keep it short, and update it when the AI repeats a mistake.

</details>

---

## Q30. How you use Claude Code (your approach)

<details class="q">
<summary>Show answer</summary>

**Short answer**

I use it like a pair programmer, in a fixed loop:

1. **Explore:** ask it to read and explain the relevant code first.
2. **Plan:** for anything non-trivial, use plan mode or a spec, and review the approach before any code is written.
3. **Implement:** small steps, often tests first. It runs tests and lint itself.
4. **Verify:** I read every diff, run the feature myself, and it goes through normal PR review.

```
Explore ──▶ Plan ──▶ Implement ──▶ Verify ──▶ PR review ──▶ ship
                         ▲            │
                         └── fix ◀────┘   (tests fail or diff looks wrong)
```

I stay responsible for every line that ships.

**Where it helps most:** understanding legacy code, writing tests, refactoring, debugging from error logs, docs and boilerplate.

**Good habits**

- Be specific: files, constraints, what "done" means.
- Start fresh (`/clear`) for each new task.
- Update `CLAUDE.md` or a skill when it repeats a mistake.
- Never paste secrets or production data.

**Follow-ups**

- **What can go wrong with AI code?** Wrong logic, missed edge cases, invented APIs, security gaps. Tests, type-checks and review catch these.
- **When don't you use it?** Small edits that are faster by hand, and decisions that need product judgment.

*Adjust this to how you actually work.*

</details>

---

<!--
TEMPLATE FOR NEW QUESTIONS
Insert in prerequisite order, renumber, and update Contents.

## Q<n>. <Title>

<details class="q">
<summary>Show answer</summary>

**Short answer**

2–4 sentences or a few bullets.

**Example**

one code block

(optional) one small table

**Follow-ups**

- **Question?** One-line answer.

More: link

</details>
-->
