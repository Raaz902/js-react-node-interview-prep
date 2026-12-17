# Objects: References, Copying & Modern Syntax

> **In one line:** variables don't hold objects; they hold a **reference** (an address) to the object. Copying the variable copies the address, not the object.

---

## 1. Primitives vs objects

| Primitives (copied by value) | Objects (shared by reference) |
|---|---|
| `string`, `number`, `boolean`, `null`, `undefined`, `bigint`, `symbol` | objects, arrays, functions, Maps, Sets, Dates... |

```js
// Primitive: a real copy
let a = 5;
let b = a;
b = 10;
a; // 5 ✅ unchanged

// Object: both point to the SAME object
const x = { n: 5 };
const y = x;
y.n = 10;
x.n; // 10 😱
```

```
x ──┐
    ├──▶ { n: 10 }   one object, two arrows
y ──┘
```

### Comparing objects

`===` asks *"same object?"*, not *"same content?"*

```js
{ a: 1 } === { a: 1 }; // false: two different objects
const p = {};
const q = p;
p === q;               // true: same object
```

---

## 2. Shallow copy 📄

Copies the **top level** only.

```js
const user = { name: 'Ana', address: { city: 'Pune' } };

const copy = { ...user };        // spread
const copy2 = Object.assign({}, user);
const arrCopy = [...someArray];
```

But nested objects are **still shared**:

```js
copy.name = 'Bo';              // ✅ original not affected
copy.address.city = 'Delhi';   // 😱 original's city also changes!
```

```
user.address ──┐
               ├──▶ { city: 'Delhi' }
copy.address ──┘
```

---

## 3. Deep copy 📚

Copies **everything**, at every level.

### Option 1: `structuredClone` ✅ (modern, built-in)

```js
const deep = structuredClone(user);
deep.address.city = 'Delhi';
user.address.city; // 'Pune' ✅
```

Handles Dates, Maps, Sets and circular references. Can't copy functions.

### Option 2: `JSON.parse(JSON.stringify(obj))` ⚠️

Quick, but lossy:

| Value | Becomes |
|---|---|
| `Date` | a string |
| function, `undefined` | removed |
| `NaN`, `Infinity` | `null` |
| `Map`, `Set` | `{}` |
| circular reference | ❌ throws an error |

### Option 3: write your own (interview question)

Recursion: if it's an object, copy each key by calling yourself again. You'll build it in `exercise.js`.

---

## 4. Destructuring

Pull values out into variables.

```js
const user = { name: 'Ana', age: 25, city: 'Pune' };

const { name, age } = user;               // name = 'Ana', age = 25
const { name: userName } = user;          // rename → userName = 'Ana'
const { country = 'India' } = user;       // default value
const { name: n, ...rest } = user;        // rest = { age: 25, city: 'Pune' }

const [first, second] = ['a', 'b', 'c'];  // arrays: by position
const [, , third] = ['a', 'b', 'c'];      // skip items

// In function parameters (very common in React)
function greet({ name, age }) {
  return `${name} is ${age}`;
}
```

---

## 5. Spread & rest: same `...`, opposite jobs

| | Spread (expands) | Rest (collects) |
|---|---|---|
| Arrays | `[...a, ...b]` | `const [x, ...others] = arr` |
| Objects | `{ ...obj, age: 30 }` | `const { id, ...others } = obj` |
| Functions | `fn(...args)` | `function fn(...args) {}` |

```js
// Update without mutating (React state style)
const updated = { ...user, age: 26 }; // later keys win
```

---

## 6. Optional chaining `?.` & nullish coalescing `??`

```js
const user = { profile: null };

user.profile.name;          // ❌ TypeError: cannot read 'name' of null
user.profile?.name;         // ✅ undefined (stops safely)
user.getName?.();           // call only if it exists
user.tags?.[0];             // safe array access
```

### `??` vs `||`

```js
const count = 0;

count || 10;  // 10 😱 → || replaces ANY falsy value (0, '', false)
count ?? 10;  // 0  ✅ → ?? replaces only null / undefined
```

> ✅ Use `??` for defaults when `0`, `''` or `false` are valid values.

---

## 7. Useful `Object` methods

```js
const scores = { ana: 90, bo: 75 };

Object.keys(scores);    // ['ana', 'bo']
Object.values(scores);  // [90, 75]
Object.entries(scores); // [['ana', 90], ['bo', 75]]

// entries → transform → back to object
Object.fromEntries(
  Object.entries(scores).map(([k, v]) => [k, v + 5])
);
// { ana: 95, bo: 80 }

Object.hasOwn(scores, 'ana'); // true
```

---

## 8. Locking objects 🔒

| | Add keys | Delete keys | Change values |
|---|---|---|---|
| `Object.freeze` | ❌ | ❌ | ❌ |
| `Object.seal` | ❌ | ❌ | ✅ |
| `Object.preventExtensions` | ❌ | ✅ | ✅ |

> ⚠️ All of these are **shallow**: nested objects can still be changed.

---

## 9. `Map`, `Set`, `WeakMap`

### `Map`: a better dictionary

```js
const m = new Map();
m.set('name', 'Ana');
m.set(42, 'a number key');
m.set({ id: 1 }, 'an object key'); // any type as key!
m.get('name'); // 'Ana'
m.size;        // 3
```

| | Object | Map |
|---|---|---|
| Key types | strings & symbols | **anything** |
| Size | `Object.keys(o).length` | `m.size` |
| Order | mostly insertion | always insertion |
| Frequent add/delete | ok | faster ✅ |

### `Set`: unique values

```js
const s = new Set([1, 2, 2, 3]);
s.size;    // 3
s.has(2);  // true
[...new Set(arr)]; // remove duplicates
```

### `WeakMap`

Keys must be objects, and they **don't stop garbage collection**. When the key object is gone, its entry disappears too. Used for caches and private data.

---

## ✅ Key takeaways

- Objects are shared by **reference**; `===` compares references.
- Spread = **shallow** copy. `structuredClone` = **deep** copy.
- Destructuring and spread/rest are everywhere in modern JS and React.
- `?.` for safe access, `??` for defaults that keep `0` and `''`.
- `Map` for any-type keys and frequent changes; `Set` for unique values.

---

➡️ **Next:** `questions.md`, then `exercise.js`.
