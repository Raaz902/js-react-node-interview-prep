# Event Loop & Promises: What does this print?

The order to remember:

1. All **synchronous** code runs first (the call stack empties).
2. Then **all microtasks**: promise callbacks (`.then/.catch/.finally`), code after `await`, `queueMicrotask`. In Node, `process.nextTick` runs even before these.
3. Then **one macrotask**: `setTimeout`, `setInterval`, I/O, UI events. Then all microtasks again, then the next macrotask, and so on.

### Q1. The classic

```js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
```

<details><summary>Answer</summary>

`1 4 3 2`. Sync first (1, 4), then the microtask (3), then the timer (2). `setTimeout(..., 0)` means "as soon as possible after the current work", not "now".
</details>

### Q2. The executor runs synchronously

```js
new Promise((resolve) => {
  console.log('A');
  resolve();
  console.log('B');
}).then(() => console.log('C'));
console.log('D');
```

<details><summary>Answer</summary>

`A B D C`. The function you pass to `new Promise` runs immediately. `resolve()` doesn't stop it, so `B` still prints. Only the `.then` callback is async.
</details>

### Q3. async/await

```js
async function run() {
  console.log('a1');
  await null;
  console.log('a2');
}
console.log('start');
run();
console.log('end');
```

<details><summary>Answer</summary>

`start a1 end a2`. An async function runs synchronously up to its first `await`. Everything after the `await` is scheduled as a microtask.
</details>

### Q4. Microtasks scheduling more work

```js
setTimeout(() => console.log('t1'), 0);
Promise.resolve()
  .then(() => {
    console.log('p1');
    setTimeout(() => console.log('t2'), 0);
  })
  .then(() => console.log('p2'));
queueMicrotask(() => console.log('m'));
console.log('sync');
```

<details><summary>Answer</summary>

`sync p1 m p2 t1 t2`.

- Sync: `sync`. Microtask queue: [p1, m]. Timer queue: [t1].
- `p1` runs, adds t2 to the timers, and its resolution queues `p2`. Queue: [m, p2].
- `m`, then `p2`. Microtasks empty.
- Timers in order: `t1`, `t2`.
</details>

### Q5. Errors and catch

```js
Promise.resolve(1)
  .then((x) => { throw new Error('oops ' + x); })
  .then(() => console.log('skipped?'))
  .catch((e) => { console.log(e.message); return 2; })
  .then((x) => console.log('after catch', x));
```

<details><summary>Answer</summary>

`oops 1`, then `after catch 2`. A throw skips every `.then` until a `.catch`. `catch` returns a new promise, so the chain continues with whatever it returns.
</details>

### Q6. Forgetting to return

```js
function getUser() {
  return fetchUser().then((user) => {
    fetchPosts(user.id); // <- no return
  });
}
```

What does `getUser()` resolve with, and what happens if `fetchPosts` rejects?

<details><summary>Answer</summary>

It resolves with `undefined`, immediately after `fetchUser`, without waiting for `fetchPosts`. If `fetchPosts` rejects, that's an **unhandled rejection**: nothing is chained to it. Always `return` promises inside `.then`.
</details>

### Q7. await in a loop

```js
const ids = [1, 2, 3];
for (const id of ids) await fetchItem(id);          // A
await Promise.all(ids.map((id) => fetchItem(id)));  // B
ids.forEach(async (id) => await fetchItem(id));      // C
```

If each fetch takes 1s, how long does each line take?

<details><summary>Answer</summary>

**A**: ~3s, one after another. **B**: ~1s, all in parallel. **C**: doesn't wait at all: `forEach` ignores the promises the async callback returns, so code after it runs before the fetches finish. Use A when order/rate matters, B for speed, and never C.
</details>

### Q8. Node: nextTick vs promise

```js
Promise.resolve().then(() => console.log('promise'));
process.nextTick(() => console.log('nextTick'));
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
```

<details><summary>Answer</summary>

`nextTick promise timeout immediate`. The nextTick queue runs before promise microtasks. `timeout` vs `immediate` order is not guaranteed in the main script (it depends on process timing); inside an I/O callback, `immediate` always comes first.
</details>

## Explain-it questions

- What is the event loop? Call stack, Web APIs/libuv, macrotask queue, microtask queue.
- Promise states: pending, fulfilled, rejected. Once settled, a promise never changes.
- `Promise.all` vs `allSettled` vs `race` vs `any`: when would you use each?
- Is JavaScript single-threaded? (The JS you write runs on one thread; timers, network and file I/O are done by the browser/Node runtime in the background.)
