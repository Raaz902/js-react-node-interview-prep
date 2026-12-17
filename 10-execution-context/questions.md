# Execution Context & Hoisting: What does this print?

### Q1. Variable vs function with the same name

```js
var a = 1;
function a() {}
console.log(typeof a);
```

<details><summary>Answer</summary>

`'number'`. In the creation phase, the function declaration is stored first, so `a` is the function. Then the execution phase runs `a = 1`, overwriting it.
</details>

### Q2. Two functions, same name

```js
function test() {
  console.log(foo());
  function foo() { return 'first'; }
  function foo() { return 'second'; }
}
test();
```

<details><summary>Answer</summary>

`'second'`. Both are hoisted during the creation phase; the later one overwrites the earlier one before any code runs.
</details>

### Q3. Lexical scope

```js
const x = 'global';
function show() { console.log(x); }
function run() {
  const x = 'local';
  show();
}
run();
```

<details><summary>Answer</summary>

`'global'`. `show` looks up `x` where it was **written** (global), not where it was **called** (inside `run`).
</details>

### Q4. The classic `var a = b = 5`

```js
(function () {
  var a = b = 5;
})();
console.log(typeof a, typeof b);
```

<details><summary>Answer</summary>

`'undefined' 'number'`. It's read as `b = 5; var a = b;`. `a` is local to the function. `b` was never declared, so in sloppy mode it becomes an **accidental global**. In strict mode this throws a ReferenceError.
</details>

### Q5. Shadowing + TDZ

```js
let a = 10;
function outer() {
  console.log(a);
  let a = 20;
}
outer();
```

<details><summary>Answer</summary>

**ReferenceError: Cannot access 'a' before initialization**. The inner `let a` is hoisted to the top of `outer` (in the TDZ) and shadows the outer `a`. It does **not** fall back to the global `10`.
</details>

### Q6. Accidental global

```js
function setTotal() {
  total = 100;
}
setTotal();
console.log(total);
```

<details><summary>Answer</summary>

`100` in sloppy mode: assigning to an undeclared variable creates a global. In strict mode (and ES modules) it's a **ReferenceError**. This is a common memory-leak source.
</details>

### Q7. Function expression name

```js
const fact = function inner(n) {
  return n <= 1 ? 1 : n * inner(n - 1);
};
console.log(fact(4));
console.log(typeof inner);
```

<details><summary>Answer</summary>

`24`, then `'undefined'`. The name of a **named function expression** (`inner`) is only visible **inside** that function. Useful for recursion and for clearer stack traces.
</details>

### Q8. Recursion without a base case

```js
function count(n) {
  return count(n + 1);
}
count(0);
```

<details><summary>Answer</summary>

**RangeError: Maximum call stack size exceeded**. Every call adds a frame to the call stack, and nothing ever returns.
</details>

## Explain-it questions

- What happens in the creation phase vs the execution phase?
- What is the call stack? What is a stack overflow?
- What's the difference between lexical and dynamic scope? (JS uses lexical; only `this` behaves "dynamically".)
- How does garbage collection work? Name 3 common causes of memory leaks.
- What does `'use strict'` change?
