# `this`: What does this print?

The rule of thumb: **`this` is decided by how a function is called**, not where it is written. Arrow functions are the exception: they have no own `this` and use the one from the surrounding scope.

Priority when several rules apply: `new` > `call/apply/bind` > `obj.method()` > plain call (default).

### Q1. Losing `this`

```js
const user = {
  name: 'Ana',
  greet() { return this.name; },
};
const greet = user.greet;
console.log(user.greet());
console.log(greet());
```

<details><summary>Answer</summary>

`'Ana'`, then `undefined` (sloppy mode: `this` is `globalThis`, which has no `name`), or a **TypeError** in strict mode/ES modules/classes, where `this` is `undefined`.

Copying the method into a variable drops the `user.` in front of the call, and that's what set `this`. Same bug when passing `user.greet` as a callback: `setTimeout(user.greet)`. Fixes: `user.greet.bind(user)` or `() => user.greet()`.
</details>

### Q2. Arrow function as a method

```js
const obj = {
  name: 'Obj',
  regular() { return this.name; },
  arrow: () => this.name,
};
console.log(obj.regular());
console.log(obj.arrow());
```

<details><summary>Answer</summary>

`'Obj'`, then `undefined`. The arrow takes `this` from where the object literal is written (module/global scope), not from `obj`. An object literal does not create a scope. Don't use arrows as object methods when you need `this`.
</details>

### Q3. Callbacks inside a method

```js
const obj = {
  name: 'Obj',
  delayed() {
    setTimeout(function () { console.log(this.name); }, 0);
    setTimeout(() => console.log(this.name), 0);
  },
};
obj.delayed();
```

<details><summary>Answer</summary>

`undefined`, then `'Obj'`. The regular function is called by the timer, not by `obj` (in browsers `this` is `window`; in Node it's a `Timeout` object). The arrow uses `delayed`'s `this`, which is `obj`. This is the classic reason arrows were added.
</details>

### Q4. Double bind

```js
function f() { return this.x; }
const g = f.bind({ x: 1 }).bind({ x: 2 });
console.log(g());
```

<details><summary>Answer</summary>

`1`. Once a function is bound, its `this` is fixed. The second `bind` wraps a function that ignores whatever `this` it receives.
</details>

### Q5. `new` beats `bind`

```js
function Person(name) { this.name = name; }
const Bound = Person.bind({ name: 'ignored' });
const p = new Bound('Real');
console.log(p.name);
```

<details><summary>Answer</summary>

`'Real'`. `new` creates a fresh object for `this`, overriding the bound value.
</details>

### Q6. Class methods as callbacks

```js
class Button {
  constructor() { this.label = 'OK'; }
  click() { return this.label; }
}
const b = new Button();
const handler = b.click;
try { console.log(handler()); } catch (e) { console.log(e.constructor.name); }
```

<details><summary>Answer</summary>

`TypeError`. Class bodies are always strict mode, so `this` is `undefined` in a detached call and reading `.label` throws. This is why React class components had `this.handleClick = this.handleClick.bind(this)`, or used class-field arrows `click = () => this.label`.
</details>

## Explain-it questions

- Difference between `call`, `apply` and `bind`.
- Why don't arrow functions work as constructors? (No own `this` and no `prototype`.)
- What is `this` at the top level of a browser script, of an ES module, and of a CommonJS module? (`window`, `undefined`, `module.exports`.)
