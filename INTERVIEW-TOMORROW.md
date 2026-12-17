# 🎯 Interview Tomorrow: Last-Night Revision

> Read this **first**. It gives you a 5-hour plan, a **ready-to-speak answer** for every high-priority question, and a map from the full checklist to the detailed lesson for each topic.

**How to use it:** read a question → say your answer **out loud** → compare with the answer here → if it's weak, open the linked lesson.

---

## 📅 The 5-hour plan

| ✅ | Block | Time | Read |
|---|---|---|---|
| [ ] | JavaScript fundamentals & event loop | 60 min | Part A below → [06](06-promises-event-loop/learn.md), [02](02-this-call-apply-bind/learn.md), [01](01-closures-scope/learn.md), [03](03-prototypes/learn.md) |
| [ ] | Node.js, Express & API security | 60 min | Part B → [17](17-node-advanced/learn.md), [18](18-express-api/learn.md), [19](19-auth-security/learn.md) |
| [ ] | React hooks & performance | 60 min | Part C → [16](16-react-advanced/learn.md), [13](13-react/learn.md) |
| [ ] | MongoDB, SQL & indexing | 45 min | Part D → [21](21-mongodb/learn.md), [22](22-sql/learn.md) |
| [ ] | System design & scalability | 45 min | Part E → [23](23-system-design/learn.md) |
| [ ] | Projects + coding practice | 50 min | [28](28-projects-behavioral/learn.md) (fill in your brackets!), then Part F |

> 😴 **Sleep 7 hours.** A rested brain recalls far more than one extra hour of reading.

---

# Part A: JavaScript (very important)

### A1. Explain the JavaScript event loop.
> "JavaScript runs on a **single call stack**. Async work like timers, network calls and I/O is handled by the browser or Node, outside the stack. When it finishes, its callback is queued. The **event loop** waits until the call stack is empty, then runs **all microtasks** (promise callbacks, `queueMicrotask`), then takes **one macrotask** (like a `setTimeout` callback), runs it, drains the microtasks again, and repeats. In the browser it can render between macrotasks. That's why a resolved promise's `.then` runs before a `setTimeout(fn, 0)`."

```js
console.log(1); setTimeout(() => console.log(2)); Promise.resolve().then(() => console.log(3)); console.log(4);
// 1 4 3 2
```

### A2. Microtasks vs macrotasks?
| Microtasks | Macrotasks (tasks) |
|---|---|
| `Promise.then/catch/finally`, `await` continuation, `queueMicrotask`, `MutationObserver`, (Node: `process.nextTick` runs even before them) | `setTimeout`, `setInterval`, `setImmediate`, I/O callbacks, UI events, `MessageChannel` |
| **all** of them run after each task, before rendering | **one** per loop iteration |
> ⚠️ An infinite chain of microtasks **starves** the event loop: no rendering, no timers.

### A3. Closures with a real example.
> "A closure is a function that **remembers the variables of the scope it was created in**, even after that outer function has returned. I use them for **data privacy**, **factories** and **memoization**, and every React hook and event handler relies on them."

```js
function createRateLimiter(limit) {
  let count = 0;                       // private: only the returned function can touch it
  return () => (++count <= limit ? 'allowed' : 'blocked');
}
const tryLogin = createRateLimiter(3);
```
Other real uses: `debounce` (remembers the timer), `once`, React `useState` callbacks, module pattern. Watch out for **stale closures** in React and memory held by long-lived closures.

### A4. `==` vs `===`?
> "`===` compares **value and type** with no conversion. `==` **coerces** types first: `'5' == 5` is true, `0 == ''` is true, `null == undefined` is true, but `null == 0` is false. I always use `===`, except `x == null` as a shortcut for 'null or undefined'."

### A5. `Promise.all` vs `allSettled` vs `race` (vs `any`)?
| | Resolves when | Rejects when | Use |
|---|---|---|---|
| `all` | **all** fulfil → array of values (in order) | **first** rejection (fail fast) | dependent parallel calls (need all) |
| `allSettled` | **all** finish → `[{status, value/reason}]` | never | bulk operations, show partial results |
| `race` | **first to settle** (either way) | first settle is a rejection | timeouts |
| `any` | **first to fulfil** | **all** reject → `AggregateError` | fastest mirror/fallback |

### A6. What is hoisting?
> "During the **creation phase** of an execution context, declarations are registered before code runs. **Function declarations** are hoisted fully, so you can call them early. **`var`** is hoisted and set to `undefined`. **`let`/`const`/`class`** are hoisted but stay in the **Temporal Dead Zone**: accessing them before the declaration throws a ReferenceError."

### A7. Explain `this`.
> "`this` is decided by **how a function is called**, not where it's written. Four rules, by priority: (1) `new` → the new object; (2) `call/apply/bind` → the object you pass; (3) a method call `obj.fn()` → `obj`; (4) a plain call → `undefined` in strict mode (global object otherwise). **Arrow functions** have no own `this`: they take it from the surrounding scope. The classic bug is passing `obj.method` as a callback and losing `this`; fix it with `bind` or an arrow."

**`call` / `apply` / `bind`:** call → args one by one, runs now; apply → args as an array, runs now; bind → returns a **new function** with `this` fixed, runs later.

### A8. Prototypal inheritance?
> "Every object has a hidden link, `[[Prototype]]`, to another object. When a property isn't found on the object, JS looks up the **prototype chain** until it finds it or reaches `null`. Methods defined on `Constructor.prototype` are **shared** by all instances, which saves memory. `class` and `extends` are syntax on top of this same mechanism. `new` creates an object linked to the prototype, runs the constructor with `this` set to it, and returns it."

### A9. Shallow copy vs deep copy?
> "A **shallow copy** (`{...obj}`, `Object.assign`, `arr.slice()`) copies only the top level: nested objects are still **shared references**, so changing `copy.address.city` changes the original. A **deep copy** copies every level. Use **`structuredClone(obj)`**: it handles Dates, Maps, Sets and circular references, but not functions. `JSON.parse(JSON.stringify())` loses Dates, `undefined`, functions and `NaN`, and breaks on circular references."

### A10. How does JavaScript handle async operations?
> "JS itself is single-threaded, but the **environment** (browser Web APIs, or Node's libuv) does the waiting. We start async work with callbacks, then **promises**, and today mostly **async/await**, which is syntax on top of promises. When the work completes, the callback is queued and the **event loop** runs it when the stack is free. Errors are handled with `.catch()` or `try/catch` around `await`. For parallel work I use `Promise.all`, and I don't `await` in a loop unless the steps depend on each other."

### ⚡ Quick-fire JS (one line each)
| Q | A |
|---|---|
| `var` / `let` / `const` | var: function-scoped, re-declarable, hoisted as undefined. let/const: block-scoped, TDZ. const can't be **reassigned** (objects can still be mutated) |
| `null` vs `undefined` vs `NaN` | undefined = not assigned; null = intentionally empty (`typeof null === 'object'` is a bug); NaN = invalid number, `NaN !== NaN` → use `Number.isNaN` |
| `Map` vs object | Map: any key type, ordered, `.size`, better for frequent add/remove |
| `WeakMap` / `WeakSet` | keys must be **objects**, held **weakly** (no memory leak), not iterable. Use: private data/caching per DOM node or object |
| `?.` and `??` | `a?.b` stops at null/undefined; `a ?? b` falls back **only** for null/undefined (`0 ?? 5` → 0, `0 \|\| 5` → 5) |
| BigInt | integers beyond `Number.MAX_SAFE_INTEGER` (2⁵³−1): `123n`; can't mix with Number |
| `0.1 + 0.2 !== 0.3` | IEEE-754 floating point; compare with `Math.abs(a-b) < Number.EPSILON`; store money as integers (paise) |
| CommonJS vs ESM | `require` (sync, runtime, copies values) vs `import` (static, async, live bindings, tree-shakable) |
| Event bubbling / capturing / delegation | capture: window → target; bubble: target → window; delegation: one listener on a parent using `e.target.closest()` |
| Debounce vs throttle | debounce: run after the calls **stop** (search box); throttle: at most once per interval (scroll) |
| Currying | `f(a, b, c)` → `f(a)(b)(c)` |
| Memory leaks | forgotten timers/listeners, global caches, detached DOM nodes, closures holding big data |
| Generators | `function*` + `yield`: pausable functions, lazy sequences |

➡️ Tricky outputs to practise: [09-tricky-output/questions.md](09-tricky-output/questions.md), [06-promises-event-loop/questions.md](06-promises-event-loop/questions.md).

---

# Part B: Node.js & Express (very important)

### B1. How does Node handle many requests on a single thread?
> "Node runs JavaScript on one thread but **never waits for I/O**. When a request needs the DB, a file or another API, the work is handed to the **OS** (network sockets, non-blocking) or **libuv's thread pool** (fs, crypto, dns, zlib: 4 threads by default). The main thread moves on to the next request. When the I/O finishes, the callback is queued, and the **event loop** runs it. So thousands of mostly-waiting requests share one thread efficiently, **as long as no request blocks it with CPU work**."

Event loop phases: **timers → pending callbacks → poll (I/O) → check (`setImmediate`) → close callbacks**, with `process.nextTick` and promise microtasks drained between each callback.

### B2. What happens with a CPU-intensive task?
> "It **blocks the event loop**: every other request, timer and health check waits until it finishes, so latency spikes for everyone. Fixes: move it to **worker threads**, push it to a **job queue** with separate workers, split it into chunks with `setImmediate`, or move it to a separate service."

### B3. Worker Threads vs Cluster?
> "**Worker threads** are extra threads **inside one process** for **CPU-heavy tasks**; they can share memory. **Cluster** starts **multiple processes**, one per CPU core, all sharing the same port, to **handle more requests** using all cores. Processes are isolated: one crashing doesn't kill the others. **Child process** is for running another program, like ffmpeg or a Python script. In production I usually use PM2 or container replicas instead of hand-written cluster code."

### B4. How do you handle errors in Express?
> "Controllers `throw` custom errors like `AppError(message, status)`. In Express 4, async handlers are wrapped (`asyncHandler`) so rejected promises go to `next(err)`; Express 5 does that automatically. **One error-handling middleware** with **4 arguments**, registered **last**, logs the error and returns a consistent JSON shape, hiding stack traces in production. Plus a 404 handler, and process-level `unhandledRejection`/`uncaughtException` handlers that log and restart."

### B5. Middleware and execution order?
> "Middleware are functions `(req, res, next)` that run **in the order they're registered**. Each one either responds, calls `next()` to continue, or calls `next(err)` to jump to the error handler. Typical order: security headers (helmet) → CORS → body parser → logger → rate limiter → auth → validation → route handler → 404 → error handler. If a middleware neither responds nor calls `next`, the request hangs."

### B6. How do you secure REST APIs?
> "In layers: **HTTPS**; **authentication** with short-lived JWTs and rotating refresh tokens in HttpOnly, Secure, SameSite cookies; **authorisation**: role and ownership checks on every endpoint; **input validation** (zod/joi) plus parameterised queries against SQL/NoSQL injection; **rate limiting**; **helmet** headers; a strict **CORS** whitelist; **secrets** in env/secret managers; `npm audit`; logging and monitoring; no stack traces in responses." → [19](19-auth-security/learn.md) section 15

### B7. How does JWT authentication work?
> "After login, the server signs a token, `header.payload.signature`, with a secret or private key. The client sends it on each request, in an `Authorization: Bearer` header or a cookie. The server **verifies the signature and expiry** and trusts the claims (user id, role) **without a DB lookup**, so it's stateless and scales easily. The payload is only base64-encoded, not encrypted, so no sensitive data goes in it. Because a JWT can't easily be revoked, access tokens are kept short-lived."

### B8. Access token vs refresh token?
> "The **access token** is short-lived (~15 min) and sent with every API call. The **refresh token** is long-lived (days), stored in an **HttpOnly cookie**, sent only to `/auth/refresh`, and **stored server-side** so it can be revoked. When the access token expires, the client silently gets a new one. I use **rotation**: each refresh issues a new refresh token and invalidates the old one. If an old one is reused, that signals theft, so I revoke all of that user's sessions."

### B9. How do you handle 10,000 concurrent requests?
> "Make the code fully **non-blocking**, use **connection pooling** and **indexes**, **cache** hot data in Redis, run **one process per core** (PM2/cluster), scale **horizontally** behind a load balancer with **stateless** servers, push slow work to **queues**, protect with **rate limiting** and timeouts, serve static files from a **CDN**, and **load-test** (k6/autocannon) while monitoring p95 latency and event-loop lag."

### B10. How would you improve a slow API?
> "**Measure first**: APM or timing logs to find where the time goes. Usually it's the database, so I check `explain` plans, add the right indexes, remove **N+1 queries**, and select only needed fields. Then: run independent calls in parallel with `Promise.all`, **cache** repeated reads in Redis, **paginate** and compress large responses, add timeouts and caching for slow external APIs, and move heavy work to background jobs. Then measure again."

### B11. What are streams?
> "Streams process data **piece by piece** (chunks) instead of loading it all into memory: Readable, Writable, Duplex, Transform. A 2 GB file can be served with constant memory: `fs.createReadStream(file).pipe(res)`. `pipeline()` handles **backpressure** (it pauses the reader when the writer is slow) and errors. Uses: file uploads/downloads, CSV exports, compression, video."

### B12. How do you prevent duplicate requests / duplicate transactions?
> "At every layer. **Frontend:** disable the submit button while it's pending. **API:** an **Idempotency-Key** header: the first request is processed and its response stored in Redis; repeats get the stored response. **Database:** a **unique constraint** on something like the payment reference, so a duplicate insert simply fails. For concurrent updates I use **atomic conditional updates** or **transactions/locks**. For payments: verify webhooks, and make status updates idempotent."

---

# Part C: React (very important)

### C1. What happens when a component re-renders?
> "React **calls the component function again**, gets new JSX, **diffs** it against the previous virtual DOM (reconciliation), and **commits** only the actual differences to the real DOM. Then it runs layout effects, the browser paints, and then regular effects run. State and refs survive; local variables and functions are recreated. By default **all child components re-render too**."

### C2. Explain the virtual DOM.
> "It's a lightweight JavaScript copy of the UI tree. On each update React builds a new tree, compares it with the previous one using an **O(n) diffing** algorithm (different type → rebuild; same type → update attributes; keys to match list items), and applies the **minimum set of real DOM changes**, batched together. The benefit isn't that the virtual DOM is magically fast: it lets us write UI **declaratively** while React handles efficient updates."

### C3. `useMemo` vs `useCallback`?
> "`useMemo` caches a **computed value**; `useCallback` caches a **function reference**. `useCallback(fn, deps)` equals `useMemo(() => fn, deps)`. Use `useMemo` for expensive calculations or to keep an object reference stable; use `useCallback` when passing callbacks to a `React.memo` child or using them as effect dependencies. They have a cost, so I use them where profiling shows a benefit."

### C4. `useEffect` vs `useLayoutEffect`?
> "`useEffect` runs **after the browser paints**, without blocking. It's the default for data fetching, subscriptions and timers. `useLayoutEffect` runs **after DOM updates but before paint**, synchronously. Use it only to **measure the DOM** (size, position) and adjust before the user sees anything, to avoid a flicker. Overusing it hurts performance."

### C5. What causes unnecessary re-renders?
> "A parent re-rendering, **new object/array/function props** created every render, **context values** that change identity every render, **state kept too high** in the tree, unstable keys, and storing derived data in state. Fixes: **move state down**, pass children as props, `React.memo` + `useCallback`/`useMemo`, memoize or split context values, and compute derived values during render."

### C6. How do you optimise a large React application?
> "Measure with the React Profiler and Lighthouse first. Then: **route-level code splitting** (`lazy` + `Suspense`) and bundle analysis; avoid unnecessary re-renders (local state, memoization); **virtualize** long lists; cache server data with **React Query/RTK Query**; use **debounce** and `useTransition` for heavy updates; lazy-load images, use WebP and a CDN; and keep an eye on Core Web Vitals."

### C7. Error Boundaries?
> "A **class component** that implements `static getDerivedStateFromError` (to show a fallback UI) and/or `componentDidCatch` (to log). It catches errors during **rendering, lifecycle methods and constructors** of its children, so one broken widget doesn't blank the whole app. It does **not** catch errors in event handlers, async code (setTimeout, promises), SSR, or itself; those need `try/catch`. Many projects use the `react-error-boundary` package."

### C8. Controlled vs uncontrolled components?
> "**Controlled**: React state is the source of truth (`value` + `onChange`). Good for validation as you type, conditional fields, formatting. **Uncontrolled**: the DOM keeps the value and we read it with a **ref** or `FormData` on submit; less code, fewer re-renders, and required for file inputs. Libraries like **React Hook Form** use uncontrolled inputs for performance."

### C9. Context API vs Redux Toolkit?
> "Context is a **dependency-injection** mechanism for passing values down without prop drilling. It's great for theme, locale and the current user, but **every consumer re-renders** when the value changes. Redux Toolkit is a **state-management** library: centralized store, `useSelector` subscriptions that re-render only when the selected slice changes, middleware, thunks/RTK Query for async, and DevTools time travel. I use Context for rarely-changing global values, and RTK for large, frequently-updated, shared state."

### C10. How do you manage authentication in React?
> "An **AuthProvider** context loads the current user (`/me`) on startup and exposes `user`, `login` and `logout`. **Protected routes** redirect to `/login` when there's no user, and check roles. Tokens: preferably a short-lived access token in memory plus a **refresh token in an HttpOnly cookie**; an **axios interceptor** refreshes on 401 and retries. Frontend checks are just UX: **the backend enforces authorisation**."

### C11. How does React reconciliation work?
> "React compares the new element tree with the previous one. If the element **type** differs, it destroys the old subtree (losing state) and builds a new one. If the type is the same, it keeps the DOM node and updates the changed props, then recurses into the children. For lists it uses **keys** to match items, so items can move without being recreated. Since React 16, the **Fiber** reconciler splits this work into interruptible units with priorities, which enables concurrent features like `useTransition`. Changes are then **committed** to the DOM in one go."

### C12. A table with 50,000 records?
> "I wouldn't render 50,000 DOM rows. **Server-side pagination, filtering and sorting** first. If users need to scroll a long list, **virtualization** (react-window / TanStack Virtual) renders only the ~30 visible rows. Plus memoized rows, debounced search, and a web worker for heavy client-side computation."

---

# Part D: MongoDB & databases

### D1. Indexes in MongoDB?
> "A sorted **B-tree** of field values pointing to documents, so queries do an **IXSCAN** instead of scanning the whole collection (**COLLSCAN**). They speed up filters and sorts and can enforce uniqueness, but they cost RAM and slow down writes. Types: single, **compound**, unique, **TTL**, text, multikey (arrays), partial, geo."

### D2. Compound index?
> "An index on several fields, like `{ status: 1, createdAt: -1 }`. It follows the **prefix rule**: it supports queries on `status`, or on `status + createdAt`, but not `createdAt` alone. Order the fields by **ESR: Equality, then Sort, then Range**. If the query only needs indexed fields, it's a **covered query** and never reads the documents."

### D3. Aggregation pipeline?
> "A sequence of stages that transform documents, like an assembly line: `$match` (WHERE), `$group` (GROUP BY with `$sum`/`$avg`), `$project` (SELECT), `$sort`, `$limit`, `$lookup` (LEFT JOIN), `$unwind` (split arrays), `$facet` (several results at once). Put `$match` and `$sort` **first** so they can use indexes."

### D4. Embedding vs referencing?
> "**Embed** when the data is one-to-few, always read together, and doesn't grow unbounded, like a user's addresses. **Reference** when it's one-to-many or many-to-many, grows without limit, is shared, or is updated independently, like orders or comments. Design around the **access patterns**, and keep in mind the 16 MB document limit."

### D5. Optimising a slow MongoDB query?
> "Find it with the profiler or slow-query logs, then run `explain('executionStats')`. If I see a **COLLSCAN**, or `totalDocsExamined` much higher than `nReturned`, I add a **compound index following ESR**. Then: **projection** to fetch fewer fields, `.lean()`, **cursor pagination** instead of a big `skip`, no unanchored regex, `$match` early in pipelines, avoiding N+1 `populate`, and reshaping the schema or adding caching if needed."

### D6. MongoDB transactions?
> "Multi-document **ACID** transactions (since 4.0, on replica sets): start a session, run operations with `{ session }`, and commit or abort; `withTransaction` retries transient errors. They're slower, so use them only when several documents must change together, like debiting one account and crediting another. A single-document update is already atomic, so good schema design often avoids the need."

### D7. Database replication?
> "Keeping **copies** of the data on several servers. In MongoDB, a **replica set** has a primary that takes writes and secondaries that replay its **oplog**. If the primary fails, the others **elect** a new one automatically. It gives **high availability**, redundancy and read scaling. The trade-off is **replication lag**: secondaries may serve slightly stale reads."

### D8. Database sharding?
> "**Splitting** a large collection **across servers** by a **shard key** to scale writes and storage beyond one machine. `mongos` routes each query to the right shard. A good shard key has **high cardinality**, distributes evenly and appears in most queries; a monotonically increasing key creates a hot shard. Replication is for availability; sharding is for scale. Production clusters use both."

### D9. SQL vs NoSQL: when to choose each?
> "**SQL** for highly relational data that needs **strong consistency** and multi-row transactions, like payments, orders, accounting and reporting with complex joins. **NoSQL (MongoDB)** for document-shaped or rapidly changing data, flexible attributes, high write volume, and easy horizontal scaling, like catalogs, content, logs and user activity. Many systems use both."

### D10. Preventing race conditions during concurrent updates?
> "Avoid **read-modify-write** in application code. Use **atomic conditional updates**: `findOneAndUpdate({ _id, stock: { $gt: 0 } }, { $inc: { stock: -1 } })`, or `UPDATE ... SET stock = stock - 1 WHERE stock > 0` in SQL. Other options: **optimistic concurrency** with a version field (retry on conflict), **unique indexes** against duplicates, **transactions** with the right isolation or row locks, or a **distributed lock** / queue for one key at a time."

### ⚡ SQL quick-fire (your SQL Server experience matters)
| Q | A |
|---|---|
| Nth highest salary | `DENSE_RANK() OVER (ORDER BY Salary DESC)` then `WHERE rnk = N` |
| ROW_NUMBER vs RANK vs DENSE_RANK | unique / ties share + gaps / ties share, no gaps |
| WHERE vs HAVING | rows before grouping / groups after grouping |
| Clustered vs non-clustered | the table itself, sorted (1 per table) / separate structure with pointers (many) |
| ACID | atomicity, consistency, isolation, durability |
| Default isolation (SQL Server) | READ COMMITTED |
| Deadlock fix | same access order, short transactions, good indexes, retry the victim |
| CTE | named temporary result: `WITH x AS (...)`; recursive for hierarchies |

→ [22-sql](22-sql/learn.md)

---

# Part E: System design scenarios

Use the framework: **requirements → estimates → API → data → diagram → deep dive → trade-offs.** Full designs are in [23-system-design](23-system-design/learn.md).

| # | Scenario | Core of the answer | Section |
|---|---|---|---|
| 1 | URL shortener | base62 of a unique id (7 chars ≈ 3.5T), Redis cache for redirects, 302 for analytics, key-value DB | 14 |
| 2 | Notification system | API → preferences → **queue per channel** → workers → providers; retries, DLQ, idempotency | 15 |
| 3 | Login/auth system | bcrypt, short JWT + rotating refresh, MFA, lockout, reset tokens, RS256 for other services | 16 |
| 4 | 1 million users | stateless Node behind LB → Redis → CDN → read replicas → queues → auto-scaling → sharding | 13 |
| 5 | Scale a Node app | cluster/PM2 → horizontal + LB → cache → queues → DB tuning → monitoring | 13, and [17](17-node-advanced/learn.md) |
| 6 | Redis caching | cache-aside, TTL, delete on write, stampede protection | 4, and [17](17-node-advanced/learn.md) §6 |
| 7 | Rate limiting | token bucket/sliding window, counters in Redis, 429 + Retry-After | 8 |
| 8 | Background jobs | queue (BullMQ/SQS), workers, retries + backoff, DLQ, idempotent jobs, 202 Accepted | 6 |
| 9 | External API down | timeout → retry with backoff + jitter → circuit breaker → fallback/cache → queue for later | 12 |
| 10 | Consistency across services | sagas + compensation, transactional outbox, idempotent consumers, eventual consistency | 11 |

Also prepared: chat/WhatsApp (19), e-commerce (20), file upload (17), payments (18), video streaming (21), **exam platform (22)**: very relevant to Insight IAS!

---

# Part F: Coding questions

| Question | Difficulty | Practise in |
|---|---|---|
| Second-largest number | Easy | `27-dsa-coding` → `secondLargest` |
| Remove duplicates | Easy | `27-dsa-coding` → `removeDuplicates` |
| Character frequency | Easy | `27-dsa-coding` → `charFrequency` |
| Two Sum, anagram, palindrome | Easy | `27-dsa-coding` |
| Stack, queue, binary search, merge sort | Easy–Med | `27-dsa-coding` |
| Flatten a nested array | Medium | `04-array-methods` → `flatten` |
| Custom map / filter / reduce | Medium | `04-array-methods` |
| Debounce / throttle | Medium | `05-functional` |
| Group by, deep clone | Medium | `15-coding-challenges` → `groupBy`, `07-objects` → `deepClone` |
| Custom `Promise.all` | Hard | `06-promises-event-loop` → `promiseAll` |
| LRU cache | Hard | `08-patterns` → `LRUCache` |
| Limit concurrent API calls | Hard | `06-promises-event-loop` → `runWithLimit` |

Run `npm test -- 27` (or the folder number). Write each one **without looking**, then compare with `solution.js`.

---

# Part G: Projects & behavioural

Open [28-projects-behavioral/learn.md](28-projects-behavioral/learn.md) and **fill in every [bracket]** with real Insight IAS details: architecture, payments, Word question-bank import, SQL Server optimisation, auth, file uploads, hardest production issue, redesign. Practise "Tell me about yourself" until it's a smooth 90 seconds.

---

# 🗺️ Full checklist → where it's covered

| # | Checklist area | Lessons |
|---|---|---|
| 1 | **JavaScript advanced**: var/let/const, scope, hoisting/TDZ, closures, execution context, call stack, event loop, micro/macrotasks, promises, async/await, combinators, `this`, call/apply/bind, prototypes, shallow/deep copy, debounce/throttle, currying/HOFs, bubbling/capturing/delegation, `?.`/`??`, Map/Set/WeakMap/WeakSet, `==`/`===`, null/undefined/NaN, memory leaks/GC, ES6+, CJS vs ESM, iterators/generators, BigInt/float precision | [01](01-closures-scope/learn.md) · [02](02-this-call-apply-bind/learn.md) · [03](03-prototypes/learn.md) · [04](04-array-methods/learn.md) · [05](05-functional/learn.md) · [06](06-promises-event-loop/learn.md) · [07](07-objects/learn.md) · [08](08-patterns/learn.md) · [09](09-tricky-output/learn.md) · [10](10-execution-context/learn.md) · [11](11-modern-js/learn.md) |
| 2 | **TypeScript**: TS vs JS, interface vs type, any/unknown/never, union/intersection, generics, enums, inference, narrowing, optional/readonly, utility types, TS + React, typing APIs, typing Express, tsconfig | [20-typescript](20-typescript/learn.md) |
| 3 | **React**: virtual DOM, reconciliation, Fiber, lifecycle, function vs class, props vs state, controlled/uncontrolled, conditional rendering, keys, fragments, all hooks, custom hooks, rules of hooks, cleanup, useLayoutEffect, stale closures, memo, lazy/Suspense, error boundaries, code splitting, portals, forwardRef, concurrent rendering, batching, Context vs RTK, middleware/thunks, SSR/CSR, hydration, performance, virtualization, forms, auth & protected routes | [13-react](13-react/learn.md) · [16-react-advanced](16-react-advanced/learn.md) |
| 4 | **Node.js**: architecture, event loop & phases, libuv, thread pool, worker threads, cluster, child processes, blocking vs non-blocking, streams/buffers, EventEmitter, fs, process/global, memory, CPU tasks, high concurrency, monitoring, graceful shutdown, error handling, unhandled rejections, leaks, rate limiting, caching, background jobs | [14-node-express](14-node-express/learn.md) · [17-node-advanced](17-node-advanced/learn.md) · [08](08-patterns/learn.md) (EventEmitter) |
| 5 | **Express & REST**: architecture, middleware order, custom middleware, central error handling, route/controller/service, REST, methods, status codes, PUT vs PATCH, versioning, pagination/filter/sort/search, validation, Multer, response structure, CORS, cookies, rate limiting, Swagger, idempotency, timeouts/retries, webhooks, WebSockets/Socket.IO | [18-express-api](18-express-api/learn.md) |
| 6 | **Auth & security**: authN vs authZ, JWT, access vs refresh, refresh flow, HttpOnly/Secure/SameSite, cookie vs bearer, bcrypt, salting, RBAC, OAuth 2.0, SSO, XSS, CSRF, SQL & NoSQL injection, Helmet, CORS security, sanitisation, secrets, HTTPS/TLS, OWASP Top 10 | [19-auth-security](19-auth-security/learn.md) · [12-browser](12-browser/learn.md) |
| 7 | **MongoDB & Mongoose**: SQL vs NoSQL, documents, schemas/models, Mongoose vs driver, CRUD, find/findOne/findById, populate, aggregation ($match/$group/$project/$lookup), indexes, compound, unique, TTL, explain, embed vs reference, transactions, replica sets, sharding, schema validation, atomic ops, optimistic concurrency, pagination, optimisation, duplicates, connection pooling | [21-mongodb](21-mongodb/learn.md) |
| 8 | **SQL**: PK/FK, joins, GROUP BY/HAVING, subqueries, CTEs, window functions, ROW_NUMBER/RANK/DENSE_RANK, Nth highest salary, clustered vs non-clustered, normalisation, transactions, ACID, isolation levels, deadlocks, stored procedures, execution plans, optimisation, pooling, SQL vs NoSQL | [22-sql](22-sql/learn.md) |
| 9 | **System design**: monolith vs microservices, scaling, load balancing, reverse proxy, caching, Redis, CDN, replication, sharding, queues, event-driven, CAP, ACID vs BASE, eventual consistency, rate limiting, circuit breaker, retries/timeouts, idempotency, API gateway + 10 design problems | [23-system-design](23-system-design/learn.md) |
| 10 | **HTML, CSS & browser**: semantic HTML, HTML5, specificity, Flexbox/Grid, positioning, responsive, media queries, box model, rendering, DOM vs BOM, storage, critical rendering path, lazy loading, caching, same-origin, accessibility, Core Web Vitals | [24-html-css](24-html-css/learn.md) · [12-browser](12-browser/learn.md) |
| 11 | **Testing & quality**: unit/integration/E2E, Jest, RTL, Supertest, mocking/stubbing, coverage, code reviews, ESLint/Prettier, SOLID, design patterns, clean code, DI | [25-testing-quality](25-testing-quality/learn.md) |
| 12 | **AWS, Docker & deployment**: EC2, S3, IAM, VPC, ALB, CloudWatch, ECS/ECR, Docker images/containers, Dockerfile, Compose, Nginx, CI/CD, Git branching, env config, production deploy, logging/monitoring, rollback | [26-devops-aws](26-devops-aws/learn.md) |
| 13 | **Coding & problem solving** | [27-dsa-coding](27-dsa-coding/learn.md) · [15-coding-challenges](15-coding-challenges/learn.md) + Part F above |
| 14 | **Projects & behavioural** | [28-projects-behavioral](28-projects-behavioral/learn.md) |
| P3 | Kubernetes, GraphQL, Kafka, Next.js | see the quick notes below |

### Priority 3 quick notes (if asked, 30-second answers)
| Topic | Say this |
|---|---|
| **Kubernetes** | orchestrates containers: **Pods** (1+ containers), **Deployments** (desired replicas, rolling updates), **Services** (stable network address/load balancing), **Ingress** (HTTP routing), ConfigMaps/Secrets, **HPA** auto-scaling, self-healing (restarts failed pods) |
| **GraphQL** | one endpoint; the **client asks for exactly the fields it needs** (no over/under-fetching); schema + resolvers; queries/mutations/subscriptions. Watch for N+1 resolvers (fix with **DataLoader**), caching is harder than REST, needs query depth/cost limits |
| **Kafka** | distributed, durable **event log**: topics split into **partitions** (ordering per partition), consumer **groups** share the partitions, messages are kept and can be **replayed**; very high throughput. Use for event streaming/analytics; a simple job queue is better served by BullMQ/SQS |
| **Next.js** | React framework: file-based routing, **SSR/SSG/ISR**, **Server Components** (App Router), API routes/server actions, image optimisation; better SEO and first load than a plain SPA |

---

## 🧘 On the day

- **Think aloud.** Silence is the worst signal; a structured attempt beats a perfect memory.
- **Clarify** before designing or coding: ask about scale, edge cases, constraints.
- For every technology choice, say **why** and the **trade-off**.
- "I haven't used that in production, but here's how I understand it…" is a **good** answer.
- Tie answers back to **your projects** whenever you can ("In Insight IAS we did exactly this…").
- Prepare **2 questions** to ask them.

**All the best! 🍀**
