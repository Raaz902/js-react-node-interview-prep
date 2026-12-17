# Prototypes & Inheritance: What does this print?

### Q1. Own vs inherited

```js
function Person(name) { this.name = name; }
Person.prototype.hi = function () { return 'hi ' + this.name; };
const p = new Person('Sam');

console.log(p.hi(), p.hasOwnProperty('hi'), 'hi' in p);
console.log(Object.getPrototypeOf(p) === Person.prototype);
console.log(Object.getPrototypeOf(Person.prototype) === Object.prototype);
```

<details><summary>Answer</summary>

`hi Sam false true`, `true`, `true`.

`hi` lives on `Person.prototype`, not on `p`, so `hasOwnProperty` is false but `in` (which checks the whole chain) is true. The chain is `p → Person.prototype → Object.prototype → null`.
</details>

### Q2. Replacing the prototype

```js
function A() {}
const a1 = new A();
A.prototype = { x: 1 };
const a2 = new A();
console.log(a1.x, a2.x, a1 instanceof A, a2 instanceof A);
```

<details><summary>Answer</summary>

`undefined 1 false true`. `a1` stays linked to the *old* prototype object. `instanceof` checks against the *current* `A.prototype`, which `a1` no longer has in its chain.
</details>

### Q3. Shared state on the prototype

```js
function Cart() {}
Cart.prototype.items = [];
const c1 = new Cart();
const c2 = new Cart();
c1.items.push('apple');
console.log(c2.items);
```

<details><summary>Answer</summary>

`['apple']`. The array is on the prototype, so all instances share one array. Mutable state belongs in the constructor (`this.items = []`); only methods go on the prototype.
</details>

### Q4. Classes are prototypes underneath

```js
class Animal { speak() { return 'generic'; } }
class Dog extends Animal { speak() { return 'woof + ' + super.speak(); } }
console.log(new Dog().speak());
console.log(typeof Dog);
console.log(Object.getPrototypeOf(Dog.prototype) === Animal.prototype);
```

<details><summary>Answer</summary>

`woof + generic`, `function`, `true`. `class` is mostly syntax over constructor functions and prototypes. `extends` links `Dog.prototype` to `Animal.prototype`.
</details>

### Q5. Shadowing a prototype property

```js
const proto = { greet: 'hello' };
const obj = Object.create(proto);
obj.greet = 'hi';
delete obj.greet;
console.log(obj.greet);
delete obj.greet;
console.log(obj.greet);
```

<details><summary>Answer</summary>

`hello`, `hello`. Assigning creates an own property that hides the prototype one. `delete` only removes own properties, so after the first delete you see the prototype's value again, and the second delete does nothing.
</details>

## Explain-it questions

- What is the prototype chain, and how does property lookup work?
- `__proto__` vs `prototype`: `prototype` is a property of constructor functions; `__proto__` (better: `Object.getPrototypeOf`) is the link every object has.
- What does `new` do, step by step? (That's `myNew`.)
- Classical vs prototypal inheritance. Composition over inheritance.
