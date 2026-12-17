# Types, Coercion & Equality

> **In one line:** JS automatically converts values between types (**coercion**). Knowing the few rules explains almost every "weird JS" interview question.

---

## 1. The types

**7 primitives** + objects:

| Type | Examples |
|---|---|
| `string` | `'hi'`, `` `hi` `` |
| `number` | `42`, `3.14`, `NaN`, `Infinity` |
| `bigint` | `10n` |
| `boolean` | `true`, `false` |
| `undefined` | a variable with no value yet |
| `null` | "intentionally empty" |
| `symbol` | `Symbol('id')`: a unique key |
| **object** | `{}`, `[]`, functions, dates... |

### `null` vs `undefined`

- `undefined` → **JS** says "nothing assigned yet".
- `null` → **you** say "empty on purpose".

---

## 2. `typeof`

```js
typeof 'hi'        // 'string'
typeof 42          // 'number'
typeof NaN         // 'number'    😅 "Not a Number" is a number
typeof true        // 'boolean'
typeof undefined   // 'undefined'
typeof null        // 'object'    🐛 a famous old bug
typeof []          // 'object'    → use Array.isArray([])
typeof {}          // 'object'
typeof (() => {})  // 'function'
```

---

## 3. Truthy & falsy

In an `if`, every value becomes `true` or `false`.

There are only **8 falsy values**. Memorize them:

```js
false   0   -0   0n   ''   null   undefined   NaN
```

**Everything else is truthy**, including these surprises:

```js
'0'      // truthy (non-empty string)
'false'  // truthy
' '      // truthy (a space)
[]       // truthy (empty array)
{}       // truthy (empty object)
```

```js
if ([]) console.log('runs!'); // ✅ prints
```

---

## 4. `==` vs `===`

| | `===` (strict) | `==` (loose) |
|---|---|---|
| Converts types? | ❌ no | ✅ yes, first |
| `1 === '1'` | `false` | `true` |
| Use it? | ✅ **always** | almost never |

The one useful `==`:

```js
if (value == null) { ... } // true for BOTH null and undefined
```

### Why `==` is confusing

```js
'' == 0           // true
'0' == 0          // true
'' == '0'         // false 🤯 (not transitive!)
null == 0         // false
null == undefined // true
[] == false       // true
[] == ![]         // true 🤯
```

**How `[] == ![]` works:**

1. `![]` → arrays are truthy → `false`
2. `[] == false` → both converted to numbers
3. `[]` → `''` → `0`, and `false` → `0`
4. `0 == 0` → `true`

---

## 5. Coercion with `+` and `-`

### `+`: if either side is a string → **join as strings**

```js
'5' + 2        // '52'
2 + '5'        // '25'
1 + 2 + '3'    // '33'   (1 + 2 = 3 first, then '3' + '3')
'1' + 2 + 3    // '123'
```

### `-`, `*`, `/`: **always convert to numbers**

```js
'5' - 2        // 3
'5' * '2'      // 10
'abc' - 1      // NaN
```

### Objects and arrays → converted to strings first

```js
[] + []        // ''               ('' + '')
[] + {}        // '[object Object]'
[1, 2] + [3]   // '1,23'
```

### Converting on purpose ✅

```js
Number('42')     // 42
Number('')       // 0
Number('12px')   // NaN
parseInt('12px') // 12 (reads until it can't)
String(42)       // '42'
Boolean('hi')    // true
!!'hi'           // true (shortcut)
+'42'            // 42 (shortcut)
```

---

## 6. `NaN`

`NaN` = the result of a failed math operation.

```js
NaN === NaN              // false: the only value not equal to itself!
Number.isNaN(NaN)        // true ✅ correct way to check
Object.is(NaN, NaN)      // true
[NaN].includes(NaN)      // true
[NaN].indexOf(NaN)       // -1
```

> ⚠️ Global `isNaN('hello')` is `true` because it converts first. Prefer `Number.isNaN`.

---

## 7. Number gotchas

```js
0.1 + 0.2 === 0.3        // false 😱
0.1 + 0.2                // 0.30000000000000004
```

Numbers are stored in binary, and `0.1` can't be represented exactly.

```js
Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON // ✅ true
```

💰 For money: store **paise/cents as integers** (`1999`, not `19.99`).

```js
Number.MAX_SAFE_INTEGER  // 9007199254740991 → bigger? use BigInt (123n)
1 / 0                    // Infinity
```

---

## 8. Pass by value (always!)

JS **always** passes by value. For objects, that value **is a reference**.

```js
function update(num, obj) {
  num = 100;       // changes the local copy only
  obj.name = 'Bo'; // changes the shared object ✅ visible outside
  obj = {};        // re-points the local variable only
}

let n = 1;
const user = { name: 'Ana' };
update(n, user);

n;         // 1
user.name; // 'Bo'
```

---

## ✅ Key takeaways

- 7 primitives + objects. `typeof null` is `'object'` (a bug).
- **8 falsy values**: `false 0 -0 0n '' null undefined NaN`. Everything else is truthy, including `[]`, `{}` and `'0'`.
- Always use `===`. Only exception: `x == null`.
- `+` with a string → joins. `- * /` → numbers.
- `NaN !== NaN`; use `Number.isNaN`.
- `0.1 + 0.2 !== 0.3`: floating-point precision.

---

➡️ **Next:** `questions.md`.
