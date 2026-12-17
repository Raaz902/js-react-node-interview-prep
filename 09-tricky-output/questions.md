# Tricky Output: Types, Coercion & Equality

No code to write here. Predict each answer, then check. Paste snippets into `node` to try variations.

### Q1. typeof

```js
console.log(typeof null, typeof NaN, typeof [], typeof function () {}, typeof undefined, typeof undeclaredVar);
```

<details><summary>Answer</summary>

`object number object function undefined undefined`.

`typeof null === 'object'` is a historic bug. `NaN` is a number. Arrays are objects: use `Array.isArray`. `typeof` on an undeclared variable doesn't throw.
</details>

### Q2. Floating point

```js
console.log(0.1 + 0.2 === 0.3, 0.1 + 0.2);
```

<details><summary>Answer</summary>

`false 0.30000000000000004`. Numbers are binary floating point, and 0.1 can't be stored exactly. Compare with a tolerance: `Math.abs(a - b) < Number.EPSILON`. For money, use integers (cents).
</details>

### Q3. NaN

```js
console.log(NaN === NaN, Object.is(NaN, NaN), [NaN].includes(NaN), [NaN].indexOf(NaN));
console.log(isNaN('hello'), Number.isNaN('hello'));
```

<details><summary>Answer</summary>

`false true true -1`, then `true false`.

`NaN` is the only value not equal to itself. `includes` uses SameValueZero (finds NaN); `indexOf` uses `===` (doesn't). Global `isNaN` converts first (`Number('hello')` is NaN); `Number.isNaN` doesn't convert.
</details>

### Q4. + vs -

```js
console.log('5' + 2, '5' - 2, '5' * '2', true + 1, [] + [], [] + {}, '3' + 4 + 5, 3 + 4 + '5');
```

<details><summary>Answer</summary>

`'52' 3 10 2 '' '[object Object]' '345' '75'`.

`+` with any string means string concatenation. `-`, `*`, `/` always convert to numbers. Evaluation is left to right: `3 + 4` is `7` before meeting `'5'`.
</details>

### Q5. == surprises

```js
console.log(null == undefined, null === undefined);
console.log(null == 0, null >= 0);
console.log('' == 0, '0' == false, [] == ![]);
```

<details><summary>Answer</summary>

`true false`, `false true`, `true true true`.

- `null` is `==` only to `null` and `undefined`, so `null == 0` is false, but `>=` converts `null` to `0`, so `null >= 0` is true.
- `[] == ![]`: `![]` is `false` (arrays are truthy), then `[]` → `''` → `0` and `false` → `0`.

Rule: use `===` unless you're checking `x == null` (both null and undefined).
</details>

### Q6. Truthy and falsy

```js
const values = [0, '0', '', ' ', [], {}, null, NaN, -0, 'false'];
console.log(values.filter(Boolean));
```

<details><summary>Answer</summary>

`['0', ' ', [], {}, 'false']`. The falsy values are: `false 0 -0 0n '' null undefined NaN`. Everything else, including `'0'`, `'false'`, `[]` and `{}`, is truthy.
</details>

### Q7. Chained comparisons

```js
console.log(1 < 2 < 3, 3 > 2 > 1);
```

<details><summary>Answer</summary>

`true false`. `3 > 2` is `true`, then `true > 1` → `1 > 1` → `false`.
</details>

### Q8. Pass by value vs reference

```js
function change(num, obj, arr) {
  num = 100;
  obj.x = 100;
  arr = [100];
}
let n = 1;
const o = { x: 1 };
const a = [1];
change(n, o, a);
console.log(n, o.x, a);
```

<details><summary>Answer</summary>

`1 100 [1]`. JS always passes by value; for objects the value is a reference. Changing a property through that reference affects the original (`obj.x`); re-assigning the parameter (`arr = [100]`) only changes the local variable.
</details>

### Q9. Default params and arguments

```js
function f(a, b = 2) {
  return [a, b, arguments.length, f.length];
}
console.log(f(1), f(1, undefined), f(1, null));
```

<details><summary>Answer</summary>

`[1, 2, 1, 1] [1, 2, 2, 1] [1, null, 2, 1]`. Defaults only kick in for `undefined`, not `null`. `arguments.length` counts what was passed. `f.length` counts parameters before the first one with a default.
</details>

### Q10. String immutability

```js
const s = 'hello';
s[0] = 'H';
console.log(s, s.toUpperCase(), s);
```

<details><summary>Answer</summary>

`hello HELLO hello`. Strings are immutable: index assignment is silently ignored (a TypeError in strict mode), and methods return new strings.
</details>

---

# Bonus round: more classics 🎯

### Q11. typeof typeof

```js
console.log(typeof typeof 1);
```

<details><summary>Answer</summary>

`'string'`. `typeof 1` is `'number'` (a string), and `typeof 'number'` is `'string'`.
</details>

### Q12. baNaNa

```js
console.log('b' + 'a' + +'a' + 'a');
```

<details><summary>Answer</summary>

`'baNaNa'`. `+'a'` (unary plus) tries to convert `'a'` to a number → `NaN`, which is then joined as text.
</details>

### Q13. Math.max with no arguments

```js
console.log(Math.max(), Math.min(), Math.max() < Math.min());
```

<details><summary>Answer</summary>

`-Infinity Infinity true`. With no arguments, `max` starts from the smallest possible value and `min` from the largest.
</details>

### Q14. Adding arrays

```js
console.log([1, 2, 3] + [4, 5, 6]);
console.log([] + null + 1);
```

<details><summary>Answer</summary>

`'1,2,34,5,6'` and `'null1'`. Arrays become strings (`'1,2,3'` and `'4,5,6'`), then `+` joins them. `[] + null` → `'' + 'null'` → `'null'`, then `+ 1` → `'null1'`.
</details>

### Q15. Unary plus on objects

```js
console.log(+[], +{}, +[5], +[1, 2], +'', +' 42 ', +true, +null, +undefined);
```

<details><summary>Answer</summary>

`0 NaN 5 NaN 0 42 1 0 NaN`. `[]` → `''` → `0`; `[5]` → `'5'` → `5`; `[1,2]` → `'1,2'` → `NaN`. Whitespace is trimmed. `null` → `0` but `undefined` → `NaN`.
</details>

### Q16. parseInt on tiny numbers

```js
console.log(parseInt(0.0000005));
```

<details><summary>Answer</summary>

`5`. The number becomes the string `'5e-7'`, and `parseInt` reads digits until it hits `e`.
</details>

### Q17. String comparison

```js
console.log('3' > '12', 3 > '12', 'apple' < 'banana', 'Zebra' < 'apple');
```

<details><summary>Answer</summary>

`true false true true`. Two strings are compared **character by character** (`'3'` vs `'1'`). If one side is a number, both become numbers. Uppercase letters come before lowercase in character codes.
</details>

### Q18. true + true

```js
console.log(true + true + '1', true + '1' + true);
```

<details><summary>Answer</summary>

`'21' 'true1true'`. Left to right: `true + true` = `2`, then `2 + '1'` = `'21'`. In the second, the string appears early, so everything after is joined as text.
</details>

### Q19. Empty slots

```js
console.log([, , ,].length, Array(3).join('-'), [1, 2, 3].at(-1));
```

<details><summary>Answer</summary>

`3 '--' 3`. A trailing comma doesn't add an element, so `[, , ,]` has 3 holes. `join` puts a separator **between** 3 empty slots, giving 2 dashes. `.at(-1)` is the last item.
</details>

### Q20. Double negation

```js
console.log(!!'false' === !!'true', !!'', !!'0', !!NaN);
```

<details><summary>Answer</summary>

`true false true false`. Both non-empty strings are truthy, so `true === true`. Empty string and `NaN` are falsy; `'0'` is truthy.
</details>

### Q21. Object keys and equality

```js
const a = {};
console.log(a == '[object Object]', [] == [], [0] == false, [1] == true, [2] == true);
```

<details><summary>Answer</summary>

`true false true true false`. Comparing an object with a string converts the object to `'[object Object]'`. Two arrays are two different references. `[0]` → `'0'` → `0` == `false` (0). `[2]` → `2`, and `true` → `1`, so not equal.
</details>

### Q22. Delete on arrays

```js
const arr = [1, 2, 3];
delete arr[1];
console.log(arr, arr.length);
```

<details><summary>Answer</summary>

`[1, <1 empty item>, 3] 3`. `delete` leaves a **hole**; the length doesn't change. Use `splice(1, 1)` to really remove it.
</details>

### Q23. Comma and grouping

```js
const x = (1, 2, 3);
console.log(x);
```

<details><summary>Answer</summary>

`3`. The comma operator evaluates each expression and returns the **last** one.
</details>

### Q24. Automatic semicolon insertion

```js
function getObj() {
  return
  {
    ok: true
  };
}
console.log(getObj());
```

<details><summary>Answer</summary>

`undefined`. JS inserts a semicolon right after `return` because a line break follows it. Always put the `{` on the **same line** as `return`.
</details>
