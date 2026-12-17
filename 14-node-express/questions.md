# Node & Express: Tricky Questions

### Q1. Full Node ordering

```js
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
Promise.resolve().then(() => console.log('promise'));
process.nextTick(() => console.log('nextTick'));
console.log('sync');
```

<details><summary>Answer</summary>

`sync`, `nextTick`, `promise`, then `timeout` and `immediate`. In the main script the order of those last two **isn't guaranteed**: it depends on how fast the loop starts.
</details>

### Q2. Inside an I/O callback

```js
const fs = require('node:fs');
fs.readFile(__filename, () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));
  process.nextTick(() => console.log('nextTick'));
});
```

<details><summary>Answer</summary>

`nextTick`, `immediate`, `timeout`. We're in the **poll** phase; the next phase is **check** (setImmediate), before the loop comes back round to **timers**. `nextTick` runs right after the current callback.
</details>

### Q3. Blocking the loop

```js
setTimeout(() => console.log('timer fired'), 100);
const start = Date.now();
while (Date.now() - start < 3000) {}
console.log('loop done');
```

<details><summary>Answer</summary>

`loop done` after ~3s, and **then** `timer fired`. A timer's delay is a **minimum**: the callback can't run until the call stack is empty. A blocked thread = a frozen server.
</details>

### Q4. The `exports` trap

```js
// greet.js
exports = { hello: () => 'hi' };

// app.js
const greet = require('./greet');
console.log(greet);
```

<details><summary>Answer</summary>

`{}`. Re-assigning `exports` only changes the local variable; Node exports `module.exports`, which is still the original empty object. Use `module.exports = {...}`.
</details>

### Q5. require runs once

```js
// counter.js
console.log('loading counter');
let count = 0;
module.exports = { inc: () => ++count };

// app.js
const a = require('./counter');
const b = require('./counter');
a.inc();
console.log(b.inc());
```

<details><summary>Answer</summary>

`loading counter` (once), then `2`. Modules are **cached** after the first `require`: `a` and `b` are the same object with shared state.
</details>

### Q6. Missing body

```js
app.post('/users', (req, res) => {
  res.json(req.body);
});
app.use(express.json());
```

Why is `req.body` `undefined`?

<details><summary>Answer</summary>

Middleware runs **in the order it's registered**. The route runs before `express.json()` is ever reached. Put `app.use(express.json())` **above** the routes.
</details>

### Q7. The hanging request

```js
app.use((req, res, next) => {
  console.log('request in');
});
app.get('/', (req, res) => res.send('home'));
```

<details><summary>Answer</summary>

Every request **hangs** (and eventually times out). The middleware never calls `next()` or sends a response, so the chain stops.
</details>

### Q8. Headers already sent

```js
app.get('/user', (req, res) => {
  if (!req.query.id) {
    res.status(400).json({ error: 'id required' });
  }
  res.json({ id: req.query.id });
});
```

<details><summary>Answer</summary>

Without an `id`: **Error: Cannot set headers after they are sent to the client**. `res.json` doesn't stop the function. Use `return res.status(400).json(...)`.
</details>

### Q9. Error middleware that never runs

```js
app.use((err, req, res) => {
  res.status(500).send('error');
});
```

<details><summary>Answer</summary>

Express identifies error handlers by **exactly 4 parameters**. With 3, it's treated as normal middleware (and `err` is actually `req`!). Write `(err, req, res, next)` even if `next` is unused.
</details>

### Q10. Async errors in Express 4

```js
app.get('/data', async (req, res) => {
  const data = await db.query(); // throws
  res.json(data);
});
```

<details><summary>Answer</summary>

In **Express 4**, the rejected promise isn't caught: the request hangs and you get an unhandled rejection. Fix: `try/catch` + `next(err)`, or a wrapper / `express-async-errors`. **Express 5** forwards it to the error middleware automatically.
</details>

### Q11. readFileSync in a route

```js
app.get('/report', (req, res) => {
  const data = fs.readFileSync('huge-report.csv');
  res.send(data);
});
```

What's the problem under load?

<details><summary>Answer</summary>

While one request reads the file, **every other request waits**: the single JS thread is blocked. Use `fs.promises.readFile`, or better, **stream** it: `fs.createReadStream(path).pipe(res)` (also saves memory).
</details>

### Q12. nextTick starvation

```js
function loop() { process.nextTick(loop); }
loop();
setTimeout(() => console.log('timeout'), 0);
```

<details><summary>Answer</summary>

`timeout` **never prints**. The nextTick queue must be empty before the event loop moves on, and it refills forever. Use `setImmediate` for recursive scheduling so I/O gets a turn.
</details>

### Q13. `__dirname` in ESM

```js
// app.mjs
console.log(__dirname);
```

<details><summary>Answer</summary>

**ReferenceError: __dirname is not defined**. It comes from the CommonJS module wrapper. In ESM use `import.meta.dirname` (Node 20.11+) or `path.dirname(fileURLToPath(import.meta.url))`.
</details>

### Q14. JWT secrecy

Your JWT payload contains `{ userId: 5, role: 'user', password: 'abc123' }`. It's signed with a strong secret. Is the password safe?

<details><summary>Answer</summary>

**No.** The payload is only **base64url-encoded**, not encrypted; anyone can decode it (paste it into jwt.io). The signature only prevents **tampering**. Never put secrets in a JWT.
</details>

### Q15. 401 or 403?

A logged-in normal user calls `DELETE /admin/users/7`. Which status?

<details><summary>Answer</summary>

**403 Forbidden**: we know who they are, but they're not allowed. **401** means not authenticated (no or invalid token).
</details>

### Q16. Semver

`package.json` has `"express": "^4.18.2"`. Which of these can `npm install` pick: `4.18.3`, `4.21.0`, `5.0.0`?

<details><summary>Answer</summary>

`4.18.3` and `4.21.0` ✅, but **not** `5.0.0`. `^` allows minor and patch updates within the same major version. (`~4.18.2` would allow only `4.18.x`.)
</details>

## Explain-it questions

- Is Node single-threaded? Explain the thread pool.
- Node event loop phases. `process.nextTick` vs `setImmediate` vs `setTimeout(0)`.
- CommonJS vs ESM; `module.exports` vs `exports`; what is the module wrapper?
- What are streams? Why use them? What is backpressure?
- cluster vs worker_threads vs child_process.
- What is middleware in Express? How does error handling work?
- PUT vs PATCH. What is idempotency?
- Sessions vs JWT. Where do you store tokens on the client?
- How do you secure an Express API?
- `dependencies` vs `devDependencies`; `npm install` vs `npm ci`; `^` vs `~`.
