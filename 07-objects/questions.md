# Objects: What does this print?

### Q1. Shallow copy

```js
const original = { name: 'Ana', address: { city: 'Pune' } };
const copy = { ...original };
copy.name = 'Bo';
copy.address.city = 'Delhi';
console.log(original.name, original.address.city);
```

<details><summary>Answer</summary>

`Ana Delhi`. Spread (and `Object.assign`) copies only the top level. `address` is the same object in both. That's why `deepClone` exists.
</details>

### Q2. JSON clone pitfalls

```js
const obj = { d: new Date(0), f() {}, u: undefined, n: NaN, s: new Set([1]) };
console.log(JSON.parse(JSON.stringify(obj)));
```

<details><summary>Answer</summary>

`{ d: '1970-01-01T00:00:00.000Z', n: null, s: {} }`. Dates become strings, functions and `undefined` disappear, `NaN` becomes `null`, Sets/Maps become `{}`, and circular references throw. Modern alternative: `structuredClone(obj)` (handles Date, Map, Set and cycles, but not functions).
</details>

### Q3. Object keys are strings

```js
const a = {};
const b = { key: 'b' };
const c = { key: 'c' };
a[b] = 123;
a[c] = 456;
console.log(a[b]);
```

<details><summary>Answer</summary>

`456`. Object keys are converted to strings, and both `b` and `c` become `'[object Object]'`, so it's the same key. Use a `Map` when you need objects as keys.
</details>

### Q4. const objects

```js
const user = { name: 'Ana' };
user.name = 'Bo';
console.log(user.name);
Object.freeze(user);
user.name = 'Cy';
console.log(user.name);
```

<details><summary>Answer</summary>

`Bo`, `Bo`. `const` stops re-assigning the variable, not changing the object. `Object.freeze` stops changes, but silently (a TypeError only in strict mode), and only at the top level: nested objects stay mutable.
</details>

### Q5. Key order

```js
console.log(Object.keys({ b: 1, 2: 1, a: 1, 1: 1 }));
```

<details><summary>Answer</summary>

`['1', '2', 'b', 'a']`. Integer-like keys come first in ascending order; string keys follow in insertion order.
</details>

### Q6. Comparing objects

```js
console.log({} === {}, { a: 1 } == { a: 1 });
const x = {};
const y = x;
console.log(x === y);
```

<details><summary>Answer</summary>

`false false`, then `true`. Objects are compared by reference (are they the same object in memory?), never by content.
</details>

## Explain-it questions

- Shallow vs deep copy. Ways to do each.
- `Object.freeze` vs `Object.seal` vs `Object.preventExtensions`.
- `Map` vs plain object: any key type, keeps insertion order, `.size`, better for frequent add/remove.
- `WeakMap`: keys must be objects and don't stop garbage collection. Used for caches and private data.
- Optional chaining `a?.b?.c` and nullish coalescing `x ?? 'default'` vs `x || 'default'` (`??` only replaces `null`/`undefined`, `||` replaces every falsy value including `0` and `''`).
