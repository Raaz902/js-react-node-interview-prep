# Coding Challenges

> **In one line:** live-coding rounds mix the concepts from earlier chapters. Here's how to approach them.

---

## 1. How to solve one in an interview 🧠

1. **Repeat the problem** in your own words.
2. **Ask about edge cases:** empty input? wrong types? Should it mutate the input?
3. **Write 2–3 examples** (input → output) before coding.
4. **Say your plan out loud**, then code.
5. **Test** with your examples, then the edge cases.
6. **Mention improvements:** time/space complexity, what you'd add with more time.

> 💡 Interviewers care about **how you think** as much as the final code. Keep talking.

---

## 2. What's in this folder

| Challenge | Concepts it tests |
|---|---|
| `sum(1)(2)(3)()` | closures, currying, rest params |
| `chunk(arr, size)` | loops, `slice` |
| `groupBy(arr, key)` | `reduce`, functions as arguments |
| `promisify(fn)` | promises, error-first callbacks, `this` + `call` |
| `withTimeout(promise, ms)` | `Promise.race`, timers, cleanup |
| `MyPromise` | everything about promises: states, chaining, microtasks |

---

## 3. Patterns that keep coming up 🔁

| If the question says... | Reach for... |
|---|---|
| "remember something between calls" | a **closure** |
| "call it later / with a different `this`" | `apply` / `call` / `bind` |
| "turn an array into one value / object" | `reduce` |
| "wait for several things" | `Promise.all` / `allSettled` |
| "limit how often" | debounce / throttle |
| "nested data of unknown depth" | **recursion** (or a stack) |
| "fast lookups / count things" | `Map` / `Set` / an object |
| "the most recent N items" | `Map` order (LRU) |

---

## 4. Also practise these (already in other folders)

| Challenge | Folder |
|---|---|
| debounce, throttle, curry, compose | `05-functional` |
| `call` / `apply` / `bind` polyfills | `02-this-call-apply-bind` |
| `map` / `filter` / `reduce` / `flat` polyfills | `04-array-methods` |
| `Promise.all` / `race` / `any`, concurrency limit, retry | `06-promises-event-loop` |
| deep clone, deep equal, `get` | `07-objects` |
| EventEmitter, LRU cache | `08-patterns` |
| `useDebounce`, `useFetch`, todo app | `13-react/questions.md` (Part B) |

---

➡️ **Next:** `exercise.js` → `npm test -- 15`.
