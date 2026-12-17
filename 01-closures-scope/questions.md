# Closures, Scope & Hoisting: What does this print?

Predict the output first, then click to check.

### Q1. `var` vs `let` in a loop

```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j), 0);
```

<details><summary>Answer</summary>

`3 3 3` then `0 1 2`.

`var` is function-scoped: there is one `i`, and by the time the timers run the loop has finished and `i` is 3. `let` is block-scoped and creates a new binding for each iteration, so each callback closes over its own `j`.

Follow-up they often ask: *fix the `var` version without `let`.* Use an IIFE to capture the value:
```js
for (var i = 0; i < 3; i++) ((n) => setTimeout(() => console.log(n), 0))(i);
```
</details>

### Q2. Hoisting and the TDZ

```js
console.log(a);
var a = 1;
console.log(b);
let b = 2;
```

<details><summary>Answer</summary>

`undefined`, then **ReferenceError: Cannot access 'b' before initialization**.

Both are hoisted. `var` is initialised to `undefined` at hoisting time. `let`/`const` are hoisted but stay uninitialised until their line runs: that gap is the *Temporal Dead Zone*.
</details>

### Q3. Function declaration vs expression

```js
console.log(typeof foo, typeof bar);
function foo() {}
var bar = function () {};
```

<details><summary>Answer</summary>

`function undefined`. A function declaration is hoisted *with its body*. A function expression assigned to `var` only hoists the variable (as `undefined`).
</details>

### Q4. Shadowing

```js
var x = 1;
function f() {
  console.log(x);
  var x = 2;
}
f();
```

<details><summary>Answer</summary>

`undefined`. The inner `var x` is hoisted to the top of `f`, shadowing the outer `x`, and it is `undefined` until the assignment line.
</details>

### Q5. Separate closures

```js
function outer() {
  let count = 0;
  return () => ++count;
}
const a = outer();
const b = outer();
console.log(a(), a(), b());
```

<details><summary>Answer</summary>

`1 2 1`. Each call to `outer` creates a new `count`; `a` and `b` close over different variables.
</details>

### Q6. Block scope

```js
let x = 'outer';
{
  let x = 'inner';
  console.log(x);
}
console.log(x);
if (true) { var y = 'var in block'; }
console.log(y);
```

<details><summary>Answer</summary>

`inner`, `outer`, `var in block`. `let` stays inside the block; `var` ignores blocks (only functions scope it).
</details>

## Explain-it questions

- What is a closure? Give a real use (data privacy, `once`, `memoize`, event handlers, debounce).
- Can closures cause memory leaks? (Yes: a long-lived closure keeps everything it references alive, for example a big array captured by an event listener that is never removed.)
- Difference between `var`, `let`, `const`: scope, hoisting/TDZ, re-declaration, re-assignment.
