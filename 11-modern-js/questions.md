# Modern JS: What does this print?

### Q1. finally vs return

```js
function f() {
  try {
    return 'try';
  } finally {
    return 'finally';
  }
}
console.log(f());
```

<details><summary>Answer</summary>

`'finally'`. `finally` always runs, and a `return` inside it overrides the earlier one. (Avoid `return` in `finally` in real code.)
</details>

### Q2. finally without return

```js
function f() {
  try {
    throw new Error('x');
  } catch (e) {
    return 'catch';
  } finally {
    console.log('cleanup');
  }
}
console.log(f());
```

<details><summary>Answer</summary>

`cleanup`, then `catch`. `finally` runs before the function actually returns the `catch` value.
</details>

### Q3. Catching async errors

```js
try {
  setTimeout(() => { throw new Error('boom'); }, 0);
} catch (e) {
  console.log('caught');
}
```

<details><summary>Answer</summary>

Nothing is caught; the program crashes with **Uncaught Error: boom**. The `try` block finishes before the timer fires. Put the try/catch **inside** the callback, or use promises with `await` in a try block.
</details>

### Q4. Generators: passing values in

```js
function* gen() {
  const x = yield 1;
  console.log('got', x);
  yield x * 2;
}
const g = gen();
console.log(g.next().value);
console.log(g.next(5).value);
console.log(g.next().done);
```

<details><summary>Answer</summary>

`1`, `got 5`, `10`, `true`. The first `next()` runs up to the first `yield`. `next(5)` resumes, and `5` becomes the value of that `yield` expression, so `x = 5`.
</details>

### Q5. Private & static

```js
class A {
  #secret = 1;
  static count = 0;
  constructor() { A.count++; }
  reveal() { return this.#secret; }
}
const a = new A();
new A();
console.log(a.reveal(), A.count, a.count, a.secret);
```

<details><summary>Answer</summary>

`1 2 undefined undefined`. `count` is on the class, not the instance. `#secret` isn't a normal property, so `a.secret` is `undefined`, and writing `a.#secret` outside the class is a **SyntaxError**.
</details>

### Q6. Getter without a setter

```js
const o = {
  _x: 1,
  get x() { return this._x * 10; },
};
o.x = 5;
console.log(o.x);
```

<details><summary>Answer</summary>

`10`. With only a getter, the assignment is ignored (silently in sloppy mode, **TypeError** in strict mode).
</details>

### Q7. Default params are fresh each call

```js
function add(item, list = []) {
  list.push(item);
  return list;
}
console.log(add(1), add(2));
```

<details><summary>Answer</summary>

`[1] [2]`. Default values are evaluated **every call** (unlike Python, where this is a famous bug).
</details>

### Q8. Mixing `??` with `||`

```js
console.log(null || 0 ?? 'default');
```

<details><summary>Answer</summary>

**SyntaxError**. JS doesn't allow mixing `??` with `||` or `&&` without parentheses. Write `(null || 0) ?? 'default'` → `0`.
</details>

### Q9. ESM live bindings vs CJS copies

```js
// counter.mjs
export let count = 0;
export function inc() { count++; }

// main.mjs
import { count, inc } from './counter.mjs';
inc();
console.log(count);
```

And the CommonJS version: `module.exports = { count, inc }`, then `const { count, inc } = require('./counter'); inc(); console.log(count);`

<details><summary>Answer</summary>

ESM: `1`. Imports are **live bindings** to the module's variable.
CJS: `0`. You got a **copy** of the value at the moment it was exported.
</details>

### Q10. Spread on strings

```js
console.log([...'hi'], { ...'hi' }, [...new Set('hello')].join(''));
```

<details><summary>Answer</summary>

`['h', 'i'] { '0': 'h', '1': 'i' } 'helo'`. Strings are iterable. The Set removes the duplicate `l`.
</details>

### Q11. Plain objects aren't iterable

```js
const obj = { a: 1 };
for (const x of obj) console.log(x);
```

<details><summary>Answer</summary>

**TypeError: obj is not iterable**. Use `for...in`, `Object.keys(obj)`, or `Object.entries(obj)`.
</details>

### Q12. Arrow functions and `arguments`

```js
function regular() {
  const arrow = () => arguments[0];
  return arrow('ignored');
}
console.log(regular('outer'));
```

<details><summary>Answer</summary>

`'outer'`. Arrow functions have no own `arguments` (just like `this`); they use the surrounding function's. Use rest parameters `(...args)` instead.
</details>

## Explain-it questions

- `for...in` vs `for...of`. (Keys of an object vs values of an iterable.)
- Named vs default exports. CommonJS vs ESM.
- What is tree-shaking and why does it need ESM?
- What is a generator? Give a real use.
- Why throw `Error` objects instead of strings?
