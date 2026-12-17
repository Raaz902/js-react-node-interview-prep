# Array Methods

> **In one line:** instead of writing `for` loops, describe *what* you want: `map` to transform, `filter` to keep, `reduce` to combine.

---

## 1. The callback pattern

Almost every array method takes a **callback**: a function it calls once per item.

The callback always receives:

```js
(element, index, array) => { ... }
```

```js
['a', 'b'].forEach((el, i) => console.log(i, el));
// 0 'a'
// 1 'b'
```

---

## 2. The big three

### `map`: transform every item

Same length in, same length out.

```js
const prices = [100, 200, 300];
const withTax = prices.map((p) => p * 1.1);
// [110, 220, 330]
```

```
[ 🍎, 🍎, 🍎 ]  →  map(cut)  →  [ 🍰, 🍰, 🍰 ]
```

### `filter`: keep some items

The callback returns `true` (keep) or `false` (drop).

```js
const ages = [12, 25, 17, 40];
const adults = ages.filter((age) => age >= 18);
// [25, 40]
```

```
[ 🍎, 🍌, 🍎 ]  →  filter(isApple)  →  [ 🍎, 🍎 ]
```

### `reduce`: combine everything into one value

```js
const total = [10, 20, 30].reduce((sum, n) => sum + n, 0);
// 60
```

```
[ 🍎, 🍌, 🍇 ]  →  reduce(blend)  →  🥤
```

---

## 3. `reduce`, step by step

```js
[10, 20, 30].reduce((acc, n) => acc + n, 0);
```

| Step | `acc` (so far) | `n` (current) | returns |
|---|---|---|---|
| start | `0` (initial value) | | |
| 1 | 0 | 10 | 10 |
| 2 | 10 | 20 | 30 |
| 3 | 30 | 30 | **60** ✅ |

Whatever you **return** becomes the next `acc`.

### Without an initial value

The first item becomes `acc`, and the loop starts from the second item:

```js
[10, 20, 30].reduce((acc, n) => acc + n); // 60
[].reduce((acc, n) => acc + n);           // ❌ TypeError
```

> ✅ Always pass an initial value. It's safer.

### `reduce` can build anything

```js
// Count occurrences
['a', 'b', 'a'].reduce((counts, letter) => {
  counts[letter] = (counts[letter] || 0) + 1;
  return counts;
}, {});
// { a: 2, b: 1 }

// Group by
const people = [
  { name: 'Ana', city: 'Pune' },
  { name: 'Bo', city: 'Delhi' },
  { name: 'Cy', city: 'Pune' },
];
people.reduce((groups, p) => {
  (groups[p.city] ||= []).push(p.name);
  return groups;
}, {});
// { Pune: ['Ana', 'Cy'], Delhi: ['Bo'] }
```

---

## 4. Chaining

Each method returns a new array, so you can chain:

```js
const orders = [
  { item: 'pen', price: 10, paid: true },
  { item: 'book', price: 200, paid: false },
  { item: 'bag', price: 500, paid: true },
];

const paidTotal = orders
  .filter((o) => o.paid)        // keep paid ones
  .map((o) => o.price)          // [10, 500]
  .reduce((sum, p) => sum + p, 0); // 510
```

---

## 5. The other useful ones

| Method | Returns | Example |
|---|---|---|
| `find` | first matching **item** (or `undefined`) | `users.find(u => u.id === 2)` |
| `findIndex` | its **index** (or `-1`) | `users.findIndex(u => u.id === 2)` |
| `some` | `true` if **any** match | `nums.some(n => n < 0)` |
| `every` | `true` if **all** match | `nums.every(n => n > 0)` |
| `includes` | `true` if the value is in there | `[1, 2].includes(2)` |
| `forEach` | `undefined`, just runs code | `list.forEach(x => console.log(x))` |
| `flat` | nested arrays flattened | `[1, [2, [3]]].flat(Infinity)` |
| `flatMap` | `map` then `flat(1)` | `['a b', 'c'].flatMap(s => s.split(' '))` |

### `map` vs `forEach`

```js
const doubled = [1, 2].map((x) => x * 2);       // [2, 4]
const nothing = [1, 2].forEach((x) => x * 2);   // undefined
```

- Need a **new array**? → `map`
- Just doing something (logging, saving)? → `forEach`

> ⚠️ You can't `break` out of `forEach`. Use `for...of`, `some`, or `find` if you need to stop early.

---

## 6. Mutating vs non-mutating ⚠️

Some methods **change the original array**. This matters a lot in React (state must not be mutated).

| 🔴 Changes the original | 🟢 Returns a new array |
|---|---|
| `push`, `pop` | `map`, `filter` |
| `shift`, `unshift` | `slice`, `concat` |
| `splice` | `flat`, `flatMap` |
| `sort`, `reverse` | `toSorted`, `toReversed` |
| `fill` | `toSpliced`, `with` |

```js
const nums = [3, 1, 2];
const sorted = nums.toSorted(); // [1, 2, 3], nums unchanged ✅
nums.sort();                    // nums is now [1, 2, 3]
```

### `slice` vs `splice`

```js
const arr = ['a', 'b', 'c', 'd'];

arr.slice(1, 3);   // ['b', 'c'] → copy, arr unchanged
arr.splice(1, 2);  // ['b', 'c'] → REMOVED from arr, arr is now ['a', 'd']
```

---

## 7. `sort` gotcha

By default, `sort` compares as **strings**:

```js
[10, 1, 5, 100].sort();                // [1, 10, 100, 5] 😱
[10, 1, 5, 100].sort((a, b) => a - b); // [1, 5, 10, 100] ✅
```

Compare function rule: return a **negative** number → `a` comes first, **positive** → `b` comes first.

```js
users.sort((a, b) => a.age - b.age);              // by age, ascending
users.sort((a, b) => a.name.localeCompare(b.name)); // by name
```

---

## 8. Handy tricks

```js
[...new Set([1, 2, 2, 3])];        // remove duplicates → [1, 2, 3]
Array.from({ length: 3 }, (_, i) => i); // [0, 1, 2]
const [first, ...rest] = [1, 2, 3]; // first = 1, rest = [2, 3]
arr.at(-1);                        // last item
```

---

## ✅ Key takeaways

- `map` → transform, `filter` → keep some, `reduce` → combine into one.
- In `reduce`, what you return becomes the next accumulator. Always give an initial value.
- Know which methods **mutate** (`push`, `splice`, `sort`...) and which don't.
- Default `sort` is alphabetical. Pass `(a, b) => a - b` for numbers.

---

➡️ **Next:** `questions.md`, then `exercise.js`.
