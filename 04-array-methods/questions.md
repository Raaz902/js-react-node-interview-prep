# Arrays: What does this print?

### Q1. map + parseInt

```js
console.log(['1', '2', '3'].map(parseInt));
```

<details><summary>Answer</summary>

`[1, NaN, NaN]`. `map` passes `(element, index, array)`, so this calls `parseInt('1', 0)`, `parseInt('2', 1)`, `parseInt('3', 2)`. Radix 0 means "guess" (10); radix 1 is invalid → `NaN`; `'3'` is not a valid base-2 digit → `NaN`. Fix: `.map(Number)` or `.map((s) => parseInt(s, 10))`.
</details>

### Q2. Default sort

```js
console.log([10, 1, 5, 100].sort());
```

<details><summary>Answer</summary>

`[1, 10, 100, 5]`. With no compare function, `sort` converts items to strings and compares them as text. For numbers: `.sort((a, b) => a - b)`. Also note `sort` changes the array in place; `toSorted()` returns a copy.
</details>

### Q3. Mutating vs non-mutating

```js
const a = [3, 1, 2];
const b = a.sort();
const c = a.concat(4);
b.push(9);
console.log(a, b === a, c);
```

<details><summary>Answer</summary>

`[1, 2, 3, 9] true [1, 2, 3, 4]`. `sort` returns the same array, so `b` is `a`. `concat` makes a new one.

Mutating: `push pop shift unshift splice sort reverse fill`. New array: `map filter slice concat flat toSorted toReversed toSpliced with`.
</details>

### Q4. length tricks

```js
const arr = [1, 2, 3, 4, 5];
arr.length = 2;
console.log(arr);
arr[5] = 'x';
console.log(arr.length, arr);
```

<details><summary>Answer</summary>

`[1, 2]`, then `6 [1, 2, <3 empty items>, 'x']`. Setting `length` smaller truncates. Assigning past the end grows the array and leaves holes.
</details>

### Q5. Array equality

```js
console.log([1, 2] === [1, 2]);
console.log([1, 2] == '1,2');
console.log([] == false);
```

<details><summary>Answer</summary>

`false`, `true`, `true`. Arrays are compared by reference, so two separate arrays are never `===`. With `==` against a primitive, the array is converted to a string: `[1,2]` → `'1,2'`, `[]` → `''` → `0`, and `false` → `0`.
</details>

### Q6. forEach and return

```js
function findFirstEven(arr) {
  arr.forEach((x) => { if (x % 2 === 0) return x; });
  return 'none';
}
console.log(findFirstEven([1, 2, 3]));
```

<details><summary>Answer</summary>

`'none'`. `return` inside the callback only exits that callback, not `findFirstEven`. `forEach` can't be stopped early (except by throwing). Use `find`, `some`, or a `for...of` loop.
</details>

## Explain-it questions

- `map` vs `forEach`: `map` returns a new array; `forEach` returns `undefined` and is for side effects.
- `slice` vs `splice`.
- `for...in` vs `for...of` on arrays (`for...in` gives string keys and includes inherited enumerable properties: avoid it for arrays).
- How do you remove duplicates? (`[...new Set(arr)]`)
