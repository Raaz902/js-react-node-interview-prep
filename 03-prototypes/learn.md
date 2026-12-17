# Prototypes & Inheritance

> **In one line:** every object has a hidden link to another object (its *prototype*). If a property isn't found on the object, JS looks it up on the prototype.

---

## 1. The big idea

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

---

## 2. The prototype chain ⛓️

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

### Reading looks up the chain. Writing does not.

```js
dog.eats = false;   // creates an OWN property on dog
animal.eats;        // still true
```

---

## 3. Constructor functions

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

---

## 4. What does `new` do? (interview favourite)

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

---

## 5. `prototype` vs `__proto__` 🤯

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

---

## 6. `Object.create`

Make an object with a prototype you choose:

```js
const proto = { hello() { return 'hello!'; } };
const obj = Object.create(proto);
obj.hello(); // 'hello!'

const bare = Object.create(null); // no prototype at all, not even toString
```

---

## 7. Classes = prototypes with nicer syntax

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

### Constructor with `extends`

If the child has a constructor, call `super()` **before** using `this`:

```js
class Dog extends Animal {
  constructor(name, breed) {
    super(name);        // runs Animal's constructor
    this.breed = breed; // ✅ now `this` exists
  }
}
```

---

## 8. Checking things

```js
d instanceof Dog;     // true
d instanceof Animal;  // true: walks up the chain
```

`instanceof` asks: *"Is `Dog.prototype` anywhere in `d`'s chain?"*

| Check | Looks at |
|---|---|
| `obj.hasOwnProperty('x')` / `Object.hasOwn(obj, 'x')` | only the object itself |
| `'x' in obj` | the object **and** its whole chain |

---

## 9. Watch out: shared state

```js
function Cart() {}
Cart.prototype.items = [];  // ❌ one array shared by ALL carts

const c1 = new Cart();
const c2 = new Cart();
c1.items.push('apple');
c2.items; // ['apple'] 😱
```

✅ **Data goes in the constructor (`this.items = []`). Methods go on the prototype.**

---

## ✅ Key takeaways

- Every object links to a **prototype**; lookups walk up the **chain** until `null`.
- Methods live on the prototype so they're **shared**, not copied.
- `new` = create object → link prototype → run constructor → return.
- `class` / `extends` / `super` are nicer syntax over the same prototypes.
- `prototype` (on functions) ≠ `__proto__` (on objects).

## 🗣️ How to answer "Explain prototypal inheritance"

> "Every JavaScript object has an internal link to another object called its prototype. When you access a property that doesn't exist on the object, JS looks it up the prototype chain until it finds it or reaches `null`. Classes are syntax on top of this: methods defined in a class live on its prototype and are shared by all instances."

---

➡️ **Next:** `questions.md`, then `exercise.js`.
