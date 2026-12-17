# Full-Stack Interview Practice (JS · React · Node · Databases)

⏰ **Interview tomorrow?** Start with [INTERVIEW-TOMORROW.md](INTERVIEW-TOMORROW.md): a 5-hour revision plan, ready-to-speak answers to the most-asked questions, and a map of the full checklist.

📘 **Want to learn everything first?** Read [JS-Interview-Guide.md](JS-Interview-Guide.md): all topics in one document, ordered so each chapter only uses ideas from earlier chapters. (It's generated from the `learn.md` files: after editing one, run `node build-guide.js`.)

Each topic folder has:

| File | What it is |
|---|---|
| `learn.md` | **Start here.** The lesson: the concept explained with short examples. |
| `exercise.js` | Function stubs. **This is where you write code.** Each stub explains what to build. |
| `*.test.js` | Tests that check your `exercise.js`. Don't edit these. |
| `solution.js` | A reference solution. Try the exercise first, then compare. |
| `questions.md` | "What does this print?" questions, with answers hidden under a click. |

## How to practice

Order inside each folder: **`learn.md` → `questions.md` → `exercise.js` → run tests → `solution.js`**.

Tip: in VS Code, open a `.md` file and press `Ctrl+Shift+V` to read it nicely formatted.

1. Open a topic's `exercise.js` and replace `throw new Error('Not implemented')` with your code.
2. Run that topic's tests:

   ```bash
   npm test -- 01        # just topic 01
   npm test              # every topic
   ```

3. Red ✖ means a test failed: read the message, fix, rerun.
4. When it's all green, read `solution.js` and compare approaches.
5. Do the `questions.md` for the topic: predict the output **before** opening the answer. You can paste a snippet into `node` to check.

To see the reference solutions pass: `npm run solutions -- 01`.

## Topics

| # | Topic | You implement |
|---|---|---|
| 01 | Closures, scope, hoisting | `createCounter`, `once`, `memoize` |
| 02 | `this`, call / apply / bind | `myCall`, `myApply`, `myBind` polyfills |
| 03 | Prototypes & inheritance | `myNew`, `myInstanceOf`, `myObjectCreate` |
| 04 | Array methods | `myMap`, `myFilter`, `myReduce`, `flatten` |
| 05 | Functional patterns | `curry`, `compose`, `pipe`, `debounce`, `throttle` |
| 06 | Promises & event loop | `promiseAll`, `promiseAllSettled`, `promiseRace`, `promiseAny`, `sleep`, `retry`, `runWithLimit` |
| 07 | Objects | `deepClone`, `deepEqual`, `get` |
| 08 | Classic patterns | `EventEmitter`, `LRUCache` |
| 09 | Tricky output | Questions only: coercion, equality, `typeof` (24 puzzles) |
| 10 | Execution context | Questions: call stack, hoisting internals, memory leaks, strict mode |
| 11 | Modern JS | Questions: classes (`#private`, static), errors, generators, ESM vs CJS, Proxy |
| 12 | Browser | Questions: DOM, reflow, `async`/`defer`, storage, `fetch`, CORS, XSS/CSRF |
| 13 | React | Questions: hooks, re-renders, stale closures, keys, performance + build-it hooks |
| 14 | Node & Express | Questions: event loop phases, modules, streams, middleware, REST, JWT, npm |
| 15 | Coding challenges | `sum(1)(2)()`, `chunk`, `groupBy`, `promisify`, `withTimeout`, `MyPromise` |
| 16 | React advanced | Lesson: re-render internals, Fiber, useLayoutEffect, 50k-row tables, auth & protected routes, Redux Toolkit, SSR/hydration |
| 17 | Node advanced | Lesson: 10k concurrent requests, CPU tasks, worker threads vs cluster, Redis caching, rate limiting, queues, graceful shutdown, memory leaks |
| 18 | Express & REST APIs | Lesson: middleware order, error handling, architecture, status codes, pagination, validation, Multer, idempotency, webhooks, WebSockets |
| 19 | Auth & security | Lesson: JWT, access vs refresh tokens, cookies, RBAC, OAuth/SSO, XSS, CSRF, injection, OWASP Top 10 |
| 20 | TypeScript | Lesson: interface vs type, any/unknown/never, generics, utility types, TS with React & Express, tsconfig |
| 21 | MongoDB & Mongoose | Lesson: indexes, ESR, aggregation, embed vs reference, transactions, race conditions, replication, sharding |
| 22 | SQL | Lesson: joins, window functions, Nth highest salary, indexes, ACID, isolation, deadlocks, execution plans |
| 23 | System design | Lesson: scaling, caching, queues, CAP, circuit breaker, sagas + 10 full designs (URL shortener, chat, payments, exam platform...) |
| 24 | HTML & CSS | Lesson: semantics, box model, specificity, Flexbox vs Grid, caching, accessibility, Core Web Vitals |
| 25 | Testing & quality | Lesson: Jest, React Testing Library, Supertest, mocking, SOLID, design patterns, DI |
| 26 | AWS, Docker & deployment | Lesson: EC2, S3, IAM, VPC, Docker, Compose, Nginx, CI/CD, Git, rollback |
| 27 | DSA coding | `secondLargest`, `removeDuplicates`, `twoSum`, `isAnagram`, `isPalindrome`, sliding window, Kadane, stack, queue, binary search, merge sort |
| 28 | Projects & behavioural | Fill-in templates: your architecture, payments, Word import, SQL tuning, STAR stories, HR questions |

Suggested order: follow the chapters in [JS-Interview-Guide.md](JS-Interview-Guide.md). It orders the topics so each one only needs earlier ones.
