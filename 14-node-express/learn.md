# Node.js & Express

> **In one line:** Node runs JavaScript **outside the browser**, handling thousands of connections on one thread by never waiting on I/O.

---

## 1. What is Node? 🟢

```
Node.js = V8 (runs JS) + libuv (event loop, async I/O, thread pool) + built-in modules (fs, http, ...)
```

- **Single-threaded** for your JS code.
- **Non-blocking I/O:** while waiting for a file or database, it serves other requests.
- **Event-driven:** work finishes → callback queued → event loop runs it.

| ✅ Great for | ❌ Not great for |
|---|---|
| APIs, real-time apps (chat), streaming, microservices | heavy CPU work (video encoding, big calculations) on the main thread |

### Browser JS vs Node

| | Browser | Node |
|---|---|---|
| Global object | `window` | `global` (both have `globalThis`) |
| DOM | ✅ | ❌ |
| File system, OS access | ❌ | ✅ |
| Modules | ESM | CommonJS + ESM |

---

## 2. How Node does async: the thread pool 🧵

"Single-threaded" means **your JS** runs on one thread. Underneath, libuv helps:

```
          ┌───────────────────────────┐
 Your JS ─▶│  Main thread (event loop) │
          └──────────┬────────────────┘
                     │ hands off slow work
        ┌────────────┴────────────┐
        ▼                         ▼
  OS async I/O               libuv thread pool (default 4 threads)
  (network sockets)          fs, dns.lookup, crypto (pbkdf2, scrypt), zlib
```

When the work is done, the callback goes into a queue and the event loop runs it on the main thread.

> 💡 Thread pool size: `UV_THREADPOOL_SIZE` (default **4**).

---

## 3. Node's event loop phases 🔄

Node's loop has **phases**. Each phase has its own queue:

```
   ┌──▶ 1. timers          setTimeout / setInterval callbacks
   │    2. pending         some system I/O callbacks
   │    3. poll            new I/O events (most callbacks: fs, network)
   │    4. check           setImmediate callbacks
   └─── 5. close           'close' events (socket.on('close'))
```

**Between every callback:** Node empties the `process.nextTick` queue first, then the promise microtask queue.

```
priority:  process.nextTick  >  Promise microtasks  >  phase callbacks
```

### Example

```js
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
Promise.resolve().then(() => console.log('promise'));
process.nextTick(() => console.log('nextTick'));
console.log('sync');
```

```
sync
nextTick
promise
timeout     ← (timeout vs immediate order can vary in the main script)
immediate
```

**Inside an I/O callback**, `setImmediate` **always** runs before `setTimeout(0)`: the check phase comes right after poll.

> ⚠️ A recursive `process.nextTick` can **starve** the event loop: I/O never gets a turn.

---

## 4. Blocking vs non-blocking 🚦

```js
const fs = require('node:fs');

// ❌ Blocking: the whole server waits; every other user is stuck
const data = fs.readFileSync('big.txt', 'utf8');

// ✅ Callback (error-first)
fs.readFile('big.txt', 'utf8', (err, data) => {
  if (err) return console.error(err);
  console.log(data);
});

// ✅ Promise / async-await (modern)
const fsp = require('node:fs/promises');
const text = await fsp.readFile('big.txt', 'utf8');
```

> ✅ `*Sync` functions are fine at **startup** (reading config), never inside request handlers.

### Error-first callbacks

The Node convention: the callback's **first argument is the error** (or `null`).

```js
fs.readFile('x.txt', (err, data) => { ... });
```

`util.promisify(fn)` turns such functions into promise-returning ones.

---

## 5. Modules in Node 📦

### The module wrapper (classic question)

Node wraps every CommonJS file in a function:

```js
(function (exports, require, module, __filename, __dirname) {
  // your file's code
});
```

That's why these 5 "globals" exist in every file, and why top-level variables stay **private** to the file.

### `module.exports` vs `exports`

`exports` starts as a **shortcut** to `module.exports`. What gets exported is always `module.exports`.

```js
exports.a = 1;              // ✅ adds to module.exports
module.exports = { b: 2 };  // ✅ replaces the export
exports = { c: 3 };         // ❌ just re-points the local variable: exports nothing
```

### `require` caches

A module's code runs **once**, on the first `require`. Later requires get the **same object**, which makes modules natural singletons (DB connections, config).

### ESM in Node

Use `.mjs` files or `"type": "module"` in `package.json`. No `__dirname`: use `import.meta.dirname` (Node 20.11+).

---

## 6. Buffers & streams 🌊

### Buffer

Raw **binary** data (bytes): file contents, images, network packets.

```js
const buf = Buffer.from('hi');
buf;            // <Buffer 68 69>
buf.toString(); // 'hi'
```

### Why streams?

```js
// ❌ loads a 2 GB file into memory at once
const data = await fsp.readFile('movie.mp4');

// ✅ processes it in small chunks (~64 KB)
fs.createReadStream('movie.mp4').pipe(res);
```

| Stream type | Example |
|---|---|
| **Readable** | `fs.createReadStream`, an HTTP request (`req`) |
| **Writable** | `fs.createWriteStream`, an HTTP response (`res`) |
| **Duplex** | a TCP socket (both read and write) |
| **Transform** | `zlib.createGzip()` (changes the data as it passes) |

```js
const { pipeline } = require('node:stream/promises');
await pipeline(
  fs.createReadStream('log.txt'),
  zlib.createGzip(),
  fs.createWriteStream('log.txt.gz'),
); // pipeline handles errors and cleanup ✅
```

**Backpressure:** when the writer is slower than the reader, the stream **pauses** reading so memory doesn't explode. `pipe` and `pipeline` handle it for you.

---

## 7. Error handling 🧯

| Kind | Example | What to do |
|---|---|---|
| **Operational** (expected) | file not found, DB down, bad input | handle it: retry, 4xx/5xx response |
| **Programmer** (bugs) | `undefined.x`, wrong argument types | fix the code; crash and restart |

```js
// Last-resort safety nets: log, then exit (the process is in an unknown state)
process.on('uncaughtException', (err) => {
  logger.fatal(err);
  process.exit(1);
});
process.on('unhandledRejection', (reason) => {
  logger.fatal(reason);
  process.exit(1);
});
```

> 💡 Since Node 15, an unhandled promise rejection **crashes the process** by default.

---

## 8. `process` & environment 🌍

```js
process.env.PORT        // environment variables (secrets, config)
process.argv            // command-line arguments
process.exit(1)         // exit (0 = success, anything else = failure)
process.cwd()           // current working directory
process.memoryUsage()
```

Store secrets in **environment variables**, never in code. Locally: a `.env` file loaded with `node --env-file=.env` or the `dotenv` package. Never commit `.env`.

---

## 9. Scaling Node 📈

One Node process = one CPU core for JS. To use more:

| Tool | What it does | Use for |
|---|---|---|
| **cluster** | runs several copies of your server sharing one port | use all CPU cores for an HTTP server |
| **worker_threads** | real threads inside one process, can share memory | heavy CPU tasks (image processing, parsing) |
| **child_process** | runs a separate program | shell commands, other scripts |
| **PM2** | process manager: cluster mode, auto-restart, logs | production |

`child_process` methods:

| Method | Output | Use for |
|---|---|---|
| `spawn` | streamed | long-running processes, big output |
| `exec` | buffered, runs in a shell | short commands (`ls`, `git status`) |
| `fork` | a Node script with an IPC message channel | parent ↔ child Node messages |

Beyond one machine: run multiple servers behind a **load balancer** and keep them **stateless** (sessions in Redis / JWT).

---

## 10. Express basics 🚂

```js
const express = require('express');
const app = express();

app.use(express.json()); // parse JSON bodies → req.body

app.get('/users/:id', async (req, res) => {
  req.params.id;   // from the path:  /users/42 → '42'
  req.query.sort;  // from the query string: ?sort=name → 'name'
  req.body;        // from the body (needs express.json())
  res.status(200).json({ id: req.params.id });
});

app.listen(3000);
```

### Middleware: the heart of Express 🧅

A **middleware** is a function `(req, res, next)` that runs **in order** for each request.

```
Request ─▶ logger ─▶ express.json ─▶ auth ─▶ route handler ─▶ Response
              next()        next()      next()
```

```js
function logger(req, res, next) {
  console.log(req.method, req.url);
  next(); // ⚠️ forget this → the request hangs forever
}

function auth(req, res, next) {
  if (!req.headers.authorization) {
    return res.status(401).json({ error: 'Unauthorized' }); // ends the chain
  }
  next();
}

app.use(logger);                 // every request
app.get('/profile', auth, handler); // only this route
```

Each middleware must **either** call `next()` **or** send a response.

### Error-handling middleware

It's recognised by having **4 parameters**. Put it **last**.

```js
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message });
});

// send errors to it:
next(new Error('Something broke'));
```

> 💡 **Express 5** automatically forwards errors from `async` handlers (rejected promises) to the error middleware. In Express 4 you had to `try/catch` and call `next(err)` yourself.

### Routers: organize routes

```js
// routes/users.js
const router = express.Router();
router.get('/', listUsers);
router.post('/', createUser);
module.exports = router;

// app.js
app.use('/api/users', require('./routes/users'));
```

---

## 11. REST API essentials 🌐

| Method | Action | Example | Idempotent? |
|---|---|---|---|
| `GET` | read | `GET /users/1` | ✅ |
| `POST` | create | `POST /users` | ❌ |
| `PUT` | replace the whole thing | `PUT /users/1` | ✅ |
| `PATCH` | update some fields | `PATCH /users/1` | usually ❌ (depends) |
| `DELETE` | delete | `DELETE /users/1` | ✅ |

**Idempotent** = doing it twice has the same effect as doing it once.

### Status codes to know

| Code | Meaning |
|---|---|
| `200` OK | success |
| `201` Created | after a successful POST |
| `204` No Content | success with no body (often DELETE) |
| `301` / `302` | redirect (permanent / temporary) |
| `304` Not Modified | use your cached copy |
| `400` Bad Request | invalid input |
| `401` Unauthorized | **not logged in** (who are you?) |
| `403` Forbidden | logged in but **not allowed** |
| `404` Not Found | doesn't exist |
| `409` Conflict | e.g. email already registered |
| `422` Unprocessable | validation failed |
| `429` Too Many Requests | rate-limited |
| `500` Internal Server Error | the server broke |
| `503` Service Unavailable | down / overloaded |

---

## 12. Authentication 🔐

### Passwords: hash, never store them

```js
const bcrypt = require('bcrypt');
const hash = await bcrypt.hash(password, 12);     // on sign-up: store the hash
const ok = await bcrypt.compare(password, hash);  // on login
```

Hashing is **one-way**. bcrypt adds a **salt** (so identical passwords get different hashes) and is deliberately **slow** (to resist brute force).

### Sessions vs JWT

| | Session | JWT |
|---|---|---|
| Stored where | server (memory / Redis); the browser has a session-id cookie | client holds the token |
| Server state | stateful | **stateless** |
| Logout / revoke | easy: delete the session | hard: it's valid until it expires (use short expiry + refresh tokens) |
| Scaling | needs a shared session store | easy |

### JWT structure

```
xxxxx.yyyyy.zzzzz
header.payload.signature
```

- The **payload is only base64-encoded, NOT encrypted**: anyone can read it. Never put passwords in it.
- The **signature** proves it wasn't changed (made with a server secret).
- Common setup: a short-lived **access token** (~15 min) + a long-lived **refresh token** in an `HttpOnly` cookie.

```js
const jwt = require('jsonwebtoken');
const token = jwt.sign({ userId: 1, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '15m' });
const payload = jwt.verify(token, process.env.JWT_SECRET); // throws if invalid/expired
```

**Authentication** = who you are. **Authorization** = what you're allowed to do.

---

## 13. Security checklist 🛡️

| Risk | Protection |
|---|---|
| Insecure HTTP headers | `helmet` |
| Cross-origin calls | `cors` with an explicit origin list |
| Brute force / DoS | rate limiting (`express-rate-limit`) |
| Bad input | validate everything (`zod`, `joi`, `express-validator`) |
| SQL / NoSQL injection | parameterized queries; never put raw `req.body` into a DB query (e.g. `{ $gt: '' }` in Mongo) |
| Leaked secrets | env variables, never commit `.env` |
| Weak passwords | bcrypt / argon2 |
| Vulnerable packages | `npm audit`, keep dependencies updated |
| Leaking error details | generic messages in production |

---

## 14. npm essentials 📦

| Thing | Meaning |
|---|---|
| `dependencies` | needed at runtime (`express`) |
| `devDependencies` | only for development (`jest`, `eslint`, `nodemon`) |
| `package-lock.json` | exact installed versions: commit it ✅ |
| `npm install` | install, may update the lock file |
| `npm ci` | clean install **exactly** from the lock file (CI/production) |
| `npx tool` | run a package without installing it globally |

### Semantic versioning: `MAJOR.MINOR.PATCH`

```
4.18.2
│  │  └─ patch: bug fixes
│  └──── minor: new features, backwards compatible
└─────── major: breaking changes
```

| Range | Allows |
|---|---|
| `^4.18.2` | `4.x.x` (minor + patch updates), the npm default |
| `~4.18.2` | `4.18.x` (patch updates only) |
| `4.18.2` | exactly this version |

---

## ✅ Key takeaways

- Node = V8 + libuv. Your JS is single-threaded; I/O runs in the background (OS or thread pool).
- Event loop phases: **timers → poll → check (setImmediate) → close**, with `nextTick` and promises between callbacks.
- Never use `*Sync` or heavy CPU work in request handlers.
- `module.exports` is what's exported; re-assigning `exports` breaks it.
- Streams process data in chunks; `pipeline` handles backpressure and errors.
- Express = a chain of middleware. Call `next()` or send a response. Error middleware has 4 args.
- Hash passwords with bcrypt. JWT payloads are **readable**. 401 = who are you, 403 = not allowed.

## 🗣️ How to answer "How does Node handle many requests on one thread?"

> "Node runs JS on a single thread but never waits for I/O. Slow operations like network and file access are handed to the OS or libuv's thread pool, and the event loop keeps serving other requests. When an operation finishes, its callback is queued and run on the main thread. That's why Node is excellent for I/O-heavy apps but CPU-heavy work should go to worker threads."

---

➡️ **Next:** `questions.md`.
