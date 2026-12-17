# Promises, async/await & the Event Loop

> **In one line:** JS runs one thing at a time. Slow work (network, timers) is handed off, and its result comes back later through a **queue**.

---

## Part 1: Why async?

JS has **one thread**: it can only do one thing at a time.

If fetching data took 3 seconds and JS just *waited*, the whole page would freeze ❄️ for 3 seconds. No clicks, no scrolling.

So instead, JS says:

> "Hey browser, fetch this for me. **Call me back** when it's done. Meanwhile I'll keep going."

```js
console.log('1. start');
setTimeout(() => console.log('3. timer done'), 1000);
console.log('2. keep going');

// 1. start
// 2. keep going
// 3. timer done  (1s later)
```

---

## Part 2: Callbacks → callback hell

The original way: pass a function to call when done.

```js
getUser(1, (user) => {
  getPosts(user.id, (posts) => {
    getComments(posts[0].id, (comments) => {
      console.log(comments);   // 😵 pyramid of doom
    });
  });
});
```

Problems: hard to read, and error handling has to be repeated at every level. **Promises fix this.**

---

## Part 3: Promises

A **Promise** is an object that represents a value that will arrive **later**.

Think of a restaurant buzzer 📟: you don't have your food yet, but you have something that will tell you when it's ready (or that something went wrong).

### 3 states

```
            ┌──▶ ✅ fulfilled  (got a value)
 ⏳ pending ─┤
            └──▶ ❌ rejected   (got an error)
```

Once fulfilled or rejected, it's **settled** and never changes again.

### Creating one

```js
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const ok = true;
    if (ok) resolve('🍕 here is your pizza');
    else reject(new Error('🔥 kitchen on fire'));
  }, 1000);
});
```

> ⚠️ The function you pass to `new Promise` runs **immediately** (synchronously). Only `.then` callbacks are delayed.

### Using one

```js
promise
  .then((food) => console.log(food))     // on success
  .catch((err) => console.log(err.message)) // on error
  .finally(() => console.log('done'));   // always
```

---

## Part 4: Chaining ⛓️

`.then` **returns a new promise**, so you can chain. The callback hell from above becomes flat:

```js
getUser(1)
  .then((user) => getPosts(user.id))      // return a promise → next .then waits for it
  .then((posts) => getComments(posts[0].id))
  .then((comments) => console.log(comments))
  .catch((err) => console.error(err));    // ONE catch for every step
```

### Chaining rules

| Inside `.then` you... | The next `.then` gets... |
|---|---|
| `return 5` | `5` |
| `return somePromise` | its result (after waiting) |
| return nothing | `undefined` |
| `throw err` | skipped; jumps to the next `.catch` |

> ⚠️ #1 bug: **forgetting `return`** inside `.then`. Then the chain doesn't wait.

### After `.catch`, the chain continues

```js
Promise.reject(new Error('fail'))
  .catch(() => 'recovered')
  .then((x) => console.log(x)); // 'recovered'
```

---

## Part 5: async / await ✨

Same promises, but the code **looks synchronous**.

```js
async function showComments() {
  try {
    const user = await getUser(1);
    const posts = await getPosts(user.id);
    const comments = await getComments(posts[0].id);
    console.log(comments);
  } catch (err) {
    console.error(err);
  }
}
```

### Rules

- `async` function → **always returns a promise**.
- `await` pauses **that function only** until the promise settles. The rest of the app keeps running.
- `await` can only be used inside an `async` function (or at the top level of an ES module).
- Errors → use `try / catch`.

```js
async function getNumber() {
  return 42;
}
getNumber();               // Promise { 42 }, not 42!
getNumber().then(console.log); // 42
```

---

## Part 6: Sequential vs parallel ⚡

```js
// 🐢 Sequential: 1s + 1s + 1s = 3s
const a = await fetchA();
const b = await fetchB();
const c = await fetchC();

// 🚀 Parallel: all start together, ~1s total
const [a, b, c] = await Promise.all([fetchA(), fetchB(), fetchC()]);
```

Use sequential only when a step **needs** the previous result.

> ⚠️ `array.forEach(async ...)` does **not** wait. Use `for...of` with `await`, or `Promise.all(array.map(...))`.

---

## Part 7: Promise combinators

| Method | Resolves when | Rejects when | Use it for |
|---|---|---|---|
| `Promise.all` | **all** succeed → array of results | **any one** fails | load everything a page needs |
| `Promise.allSettled` | **all** finish (never rejects) | never | show which uploads succeeded/failed |
| `Promise.race` | the **first** to finish succeeds | the **first** to finish fails | timeouts |
| `Promise.any` | the **first success** | **all** fail (`AggregateError`) | fastest of several mirrors |

```js
// Timeout with race
const timeout = (ms) => new Promise((_, reject) =>
  setTimeout(() => reject(new Error('Too slow')), ms));

await Promise.race([fetch('/api'), timeout(5000)]);
```

---

## Part 8: The event loop 🔄

This is **how** "later" actually works.

### The pieces

```
┌──────────────┐     ┌──────────────────────────┐
│  Call Stack  │     │  Browser / Node APIs     │
│  (runs code) │────▶│  timers, fetch, events   │
└──────────────┘     └────────────┬─────────────┘
       ▲                          │ when done, callback goes to a queue
       │                          ▼
       │     ┌─────────────────────────────────────────┐
       │     │ 🟢 Microtask queue (VIP)                │
       │     │    .then, await, queueMicrotask         │
       │     ├─────────────────────────────────────────┤
       └─────│ 🔵 Macrotask queue (normal)             │
   Event     │    setTimeout, setInterval, clicks, I/O │
   Loop      └─────────────────────────────────────────┘
```

### The loop's rules

1. Run all the **synchronous** code until the call stack is empty.
2. Run **ALL** microtasks (and any new ones they add).
3. Run **ONE** macrotask.
4. Go back to step 2.

> 💡 Microtasks are VIPs 🎟️: they **always** go before the next `setTimeout`, even a `setTimeout(..., 0)`.

### Worked example

```js
console.log('A');

setTimeout(() => console.log('B'), 0);

Promise.resolve().then(() => console.log('C'));

console.log('D');
```

| Step | What happens | Output |
|---|---|---|
| 1 | `console.log('A')`: sync | **A** |
| 2 | `setTimeout` → callback goes to 🔵 macrotask queue | |
| 3 | `.then` → callback goes to 🟢 microtask queue | |
| 4 | `console.log('D')`: sync | **D** |
| 5 | Stack empty → run all 🟢 microtasks | **C** |
| 6 | Run one 🔵 macrotask | **B** |

**Output: `A D C B`**

### Where does `await` fit?

The code **after** `await` becomes a microtask.

```js
async function run() {
  console.log('1');
  await null;
  console.log('3');  // ← microtask
}
run();
console.log('2');

// 1 2 3
```

### Node extra: `process.nextTick`

In Node, `process.nextTick` callbacks run even **before** promise microtasks.

---

## ✅ Key takeaways

- JS is single-threaded; slow work is handed off, and results come back via queues.
- A promise is **pending → fulfilled or rejected**, once.
- **Return** promises inside `.then`; one `.catch` handles the whole chain.
- `async` functions always return a promise; `await` pauses only that function.
- Independent work? → `Promise.all` for parallel speed.
- Event loop order: **sync → all microtasks → one macrotask → repeat**.

## 🗣️ How to answer "Explain the event loop"

> "JavaScript runs on a single call stack. Async work like timers and network requests is handled by the browser or Node, and when it's done, its callback is queued. The event loop waits until the call stack is empty, then runs every microtask (promise callbacks, code after `await`) and then one macrotask (like a `setTimeout` callback), and repeats. That's why a resolved promise's `.then` runs before a `setTimeout` of 0."

---

➡️ **Next:** `questions.md`, then `exercise.js`.
