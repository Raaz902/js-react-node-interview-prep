# Express & REST API Design

> **In one line:** a good API is **predictable**: clear URLs, correct methods and status codes, validated input, one error format, and safe retries.

---

## 1. Express architecture 🚂

Express is a thin layer over Node's `http` module. Everything is **middleware**: a function that receives the request, and either responds or passes control on.

```
Request ─▶ [ helmet ] ─▶ [ cors ] ─▶ [ json parser ] ─▶ [ auth ] ─▶ [ route handler ] ─▶ Response
                                                                          │ throws
                                                                          ▼
                                                                   [ error handler ]
```

```js
const express = require('express');
const app = express();

app.use(helmet());
app.use(cors({ origin: ['https://myapp.com'], credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(requestLogger);

app.use('/api/v1/users', usersRouter);

app.use(notFound);       // 404 for unknown routes
app.use(errorHandler);   // ALWAYS last

app.listen(3000);
```

---

## 2. Middleware & execution order 🔗

```js
function middleware(req, res, next) {
  // 1. do something with req/res
  // 2. either respond:   res.json(...)
  //    or pass on:       next()
  //    or report error:  next(err)
}
```

| Rule | Detail |
|---|---|
| Runs in the **order you register it** | `app.use(a); app.use(b);` → a then b |
| Must call `next()` or respond | otherwise the request **hangs** |
| `next(err)` | skips normal middleware, jumps to the **error handler** |
| Error handler has **4 params** | `(err, req, res, next)`: Express detects it by the argument count |
| Route-level middleware | `router.get('/admin', auth, isAdmin, handler)` |

### Order puzzle (asked in interviews)

```js
app.use((req, res, next) => { console.log('A'); next(); console.log('A after'); });
app.use((req, res, next) => { console.log('B'); next(); });
app.get('/', (req, res) => { console.log('C'); res.send('ok'); });
```

Output: `A`, `B`, `C`, `A after`. `next()` calls the next middleware **like a normal function**, and the code after it runs when that returns.

### Custom middleware examples

```js
// Timing logger
function requestLogger(req, res, next) {
  const start = Date.now();
  res.on('finish', () => console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - start}ms`));
  next();
}

// Auth
function auth(req, res, next) {
  const token = req.cookies.accessToken || req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Not authenticated' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
}

// Role check (RBAC)
const allow = (...roles) => (req, res, next) =>
  roles.includes(req.user.role) ? next() : res.status(403).json({ message: 'Forbidden' });

router.delete('/:id', auth, allow('admin'), deleteUser);
```

---

## 3. Centralised error handling 🧯

**Goal:** controllers just `throw`; **one** place decides the response format.

```js
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

// Express 4: wrap async handlers so rejections reach the error handler
const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
// Express 5: rejected promises are forwarded automatically, no wrapper needed

router.get('/:id', asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new AppError('User not found', 404);
  res.json({ success: true, data: user });
}));

// The error handler (4 arguments, registered last)
function errorHandler(err, req, res, next) {
  const status = err.statusCode || 500;
  logger.error({ err, path: req.path });
  res.status(status).json({
    success: false,
    message: err.isOperational ? err.message : 'Something went wrong',
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  });
}
```

> ⚠️ In **Express 4**, an error thrown inside an `async` handler is NOT caught automatically. You need `asyncHandler`, `express-async-errors`, or Express 5.

---

## 4. Route → Controller → Service architecture 🏗️

```
src/
├── routes/        user.routes.js       URL + middleware → controller
├── controllers/   user.controller.js   read req, call service, send res (HTTP only)
├── services/      user.service.js      business logic (no req/res!)
├── models/        user.model.js        DB schema / queries (repository)
├── middlewares/   auth.js, validate.js, errorHandler.js
├── validators/    user.schema.js
├── config/        db.js, env.js
└── utils/         AppError.js, logger.js
```

```js
// routes
router.post('/', validate(createUserSchema), userController.create);

// controller: HTTP in, HTTP out
exports.create = asyncHandler(async (req, res) => {
  const user = await userService.createUser(req.body);
  res.status(201).json({ success: true, data: user });
});

// service: business rules, reusable from jobs, CLI, tests
exports.createUser = async ({ email, password, name }) => {
  if (await User.exists({ email })) throw new AppError('Email already used', 409);
  const hash = await bcrypt.hash(password, 12);
  return User.create({ email, name, password: hash });
};
```

> 🗣️ **Why:** separation of concerns. Services have no `req`/`res`, so they're easy to **unit test** and reuse from cron jobs or queues.

---

## 5. REST principles & HTTP methods 🌐

| Principle | Meaning |
|---|---|
| Resources as **nouns** | `/users/42/orders`, not `/getUserOrders` |
| Methods as **verbs** | GET, POST, PUT, PATCH, DELETE |
| **Stateless** | each request carries everything needed (token); server keeps no session between requests |
| Standard status codes | the client can react without reading the message |
| Representations | usually JSON |

| Method | Purpose | Example | Safe? | **Idempotent?** |
|---|---|---|---|---|
| GET | read | `GET /users/42` | ✅ | ✅ |
| POST | create / action | `POST /users` | ❌ | ❌ (two calls = two users) |
| PUT | **replace** whole resource | `PUT /users/42` (full object) | ❌ | ✅ |
| PATCH | **partial** update | `PATCH /users/42 { name }` | ❌ | ⚠️ usually, not guaranteed |
| DELETE | remove | `DELETE /users/42` | ❌ | ✅ |

> **Idempotent** = doing it 1 time or 10 times leaves the server in the same state.
>
> **PUT vs PATCH:** PUT sends the **full** object (missing fields are cleared); PATCH sends only the **changed** fields.

---

## 6. Status codes you must know 🔢

| Code | Meaning | When |
|---|---|---|
| **200** OK | success | GET, PUT, PATCH |
| **201** Created | created | POST (+ `Location` header) |
| **202** Accepted | queued for later | background jobs |
| **204** No Content | success, empty body | DELETE |
| 301 / 302 / 304 | moved / redirect / not modified (cache) | |
| **400** Bad Request | invalid input | validation failed |
| **401** Unauthorized | **not logged in** (no/invalid token) | |
| **403** Forbidden | logged in but **not allowed** | wrong role |
| **404** Not Found | resource doesn't exist | |
| **409** Conflict | duplicate / version conflict | email exists |
| 413 | payload too large | big upload |
| **422** Unprocessable | valid JSON but fails business rules | |
| **429** Too Many Requests | rate limited | |
| **500** Internal Server Error | bug | |
| 502 / 503 / 504 | bad gateway / unavailable / gateway timeout | upstream problems |

---

## 7. Pagination, filtering, sorting, searching 📄

```
GET /api/v1/products?page=2&limit=20&sort=-price,name&category=books&minPrice=100&q=react
```

```js
exports.list = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(100, parseInt(req.query.limit) || 20);   // cap the limit!
  const filter = {};
  if (req.query.category) filter.category = String(req.query.category);
  if (req.query.minPrice) filter.price = { $gte: Number(req.query.minPrice) };
  if (req.query.q) filter.$text = { $search: String(req.query.q) };

  const sort = (req.query.sort || '-createdAt').split(',').join(' '); // "-price name"

  const [items, total] = await Promise.all([
    Product.find(filter).sort(sort).skip((page - 1) * limit).limit(limit).lean(),
    Product.countDocuments(filter),
  ]);

  res.json({ success: true, data: items, meta: { page, limit, total, totalPages: Math.ceil(total / limit) } });
});
```

| Type | How | Pros | Cons |
|---|---|---|---|
| **Offset** (`skip/limit`, `OFFSET`) | page numbers | simple, jump to any page | **slow for deep pages** (DB still scans skipped rows); rows shift if data changes |
| **Cursor / keyset** | `?after=<lastId>` → `WHERE _id > lastId LIMIT 20` | fast at any depth, stable | no "jump to page 50" |

> 💡 Infinite scroll and big tables → **cursor pagination**. Always **whitelist** sort fields and **cap** `limit`.

---

## 8. Request validation ✅

**Never trust the client.** Validate type, format, length and allowed fields.

```js
const { z } = require('zod');

const createUserSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(['user', 'admin']).optional(),
});

const validate = schema => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ success: false, errors: result.error.flatten().fieldErrors });
  }
  req.body = result.data; // only known fields: blocks extra fields like isAdmin: true
  next();
};
```

Libraries: **zod**, **joi**, **express-validator**, **celebrate**.

---

## 9. Consistent API response structure 📦

```json
// success
{ "success": true, "data": { "id": 42, "name": "Raaz" }, "meta": { "page": 1, "total": 120 } }

// error
{ "success": false, "message": "Validation failed", "errors": { "email": ["Invalid email"] }, "requestId": "a1b2" }
```

Same shape everywhere → the frontend handles responses with **one** helper.

---

## 10. API versioning 🏷️

| Style | Example | Notes |
|---|---|---|
| **URL path** ⭐ | `/api/v1/users` | most common, visible, easy to route |
| Header | `Accept: application/vnd.app.v2+json` | clean URLs, harder to test |
| Query | `/users?version=2` | rare |

Rule: **never break** an existing version. Add fields freely; removing/renaming a field → new version + deprecation period.

---

## 11. File uploads with Multer 📤

```js
const multer = require('multer');

const upload = multer({
  storage: multer.diskStorage({
    destination: 'uploads/',
    filename: (req, file, cb) => cb(null, `${Date.now()}-${crypto.randomUUID()}${path.extname(file.originalname)}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024 },                     // 5 MB
  fileFilter: (req, file, cb) =>
    ['image/png', 'image/jpeg'].includes(file.mimetype) ? cb(null, true) : cb(new AppError('Only images', 400)),
});

router.post('/avatar', auth, upload.single('avatar'), (req, res) => res.json({ file: req.file.filename }));
// upload.array('photos', 5)  for many files
```

| Large-file best practice | Why |
|---|---|
| Upload **directly to S3** with a **pre-signed URL** | the file never passes through your server |
| **Multipart / chunked** upload, resumable | big files survive network drops |
| Stream instead of buffering (`memoryStorage` only for small files) | memory |
| Validate type by **content** (magic bytes), not just extension | security |
| Random file names, store outside the web root, virus scan | security |

---

## 12. Idempotency & duplicate requests 🔁

**Problem:** the user double-clicks "Pay", or the network retries → **two orders / two payments**.

| Layer | Technique |
|---|---|
| **Frontend** | disable the button while submitting; debounce |
| **API** ⭐ | **Idempotency-Key** header: same key → return the saved response instead of processing again |
| **Database** | **unique constraint** (e.g. unique `orderId` / `paymentReference`) so a duplicate insert fails |
| **Payments** | gateway idempotency keys (Stripe, Razorpay order id); verify webhook before marking paid |
| Concurrency | distributed lock (Redis `SET key NX EX 30`) or a DB transaction |

```js
async function idempotency(req, res, next) {
  const key = req.get('Idempotency-Key');
  if (!key) return next();

  const saved = await redis.get(`idem:${key}`);
  if (saved) return res.status(200).json(JSON.parse(saved));            // replay

  const locked = await redis.set(`idem-lock:${key}`, 1, 'NX', 'EX', 30);
  if (!locked) return res.status(409).json({ message: 'Request in progress' });

  const json = res.json.bind(res);
  res.json = body => {                                                   // save the result
    redis.set(`idem:${key}`, JSON.stringify(body), 'EX', 24 * 3600);
    return json(body);
  };
  next();
}
```

---

## 13. Timeouts & retries ⏱️

```js
// Timeout for an outgoing call
const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
```

**Retry rules:**
- Retry only **transient** errors (network error, 502/503/504, 429), never 400/401/404.
- Use **exponential backoff + jitter**: 200ms, 400ms, 800ms (+ random) so clients don't retry in sync.
- Limit attempts (3–5). Only retry **idempotent** operations (or use idempotency keys).
- Combine with a **circuit breaker** (stop calling a service that keeps failing). See [23-system-design](../23-system-design/learn.md).

---

## 14. Webhooks 🪝

A webhook = **another service calls your API** when something happens (payment succeeded, PR merged).

```js
// Raw body is needed to verify the signature
app.post('/webhooks/payment', express.raw({ type: 'application/json' }), async (req, res) => {
  const signature = req.get('X-Signature');
  const expected = crypto.createHmac('sha256', process.env.WEBHOOK_SECRET).update(req.body).digest('hex');
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return res.sendStatus(400);

  const event = JSON.parse(req.body);
  if (await ProcessedEvent.exists({ eventId: event.id })) return res.sendStatus(200); // already handled
  await queue.add('payment-event', event);   // process in background
  await ProcessedEvent.create({ eventId: event.id });
  res.sendStatus(200);                        // respond fast, or the sender retries
});
```

Checklist: **verify the signature**, **respond 2xx quickly**, **process async**, be **idempotent** (senders retry, so duplicates happen).

---

## 15. WebSockets & Socket.IO ⚡

| | HTTP | WebSocket |
|---|---|---|
| Direction | client asks, server answers | **both ways, any time** |
| Connection | request/response | **persistent** |
| Use | normal APIs | chat, live notifications, dashboards, multiplayer |

Alternatives: **polling** (simple, wasteful), **long polling**, **Server-Sent Events** (server → client only, over HTTP).

```js
const { Server } = require('socket.io');
const io = new Server(httpServer, { cors: { origin: 'https://myapp.com' } });

io.use((socket, next) => {                       // auth on connect
  try { socket.user = jwt.verify(socket.handshake.auth.token, SECRET); next(); }
  catch { next(new Error('unauthorized')); }
});

io.on('connection', socket => {
  socket.join(`user:${socket.user.id}`);
  socket.on('chat:send', msg => io.to(msg.roomId).emit('chat:new', msg));
});

io.to(`user:${userId}`).emit('notification', data); // send to one user from anywhere
```

> 💡 **Scaling:** many servers → use the **Redis adapter** (`@socket.io/redis-adapter`) so an event on server A reaches users on server B, plus **sticky sessions** on the load balancer.

---

## 16. CORS, cookies & Swagger (quick reference)

```js
// CORS: whitelist origins; credentials:true needed for cookies (then origin can't be '*')
app.use(cors({ origin: ['https://myapp.com'], credentials: true }));

// Cookies
app.use(require('cookie-parser')());
res.cookie('refreshToken', token, { httpOnly: true, secure: true, sameSite: 'strict', maxAge: 7 * 864e5 });
req.cookies.refreshToken;
res.clearCookie('refreshToken');
```

**Swagger / OpenAPI:** a standard description of your API (endpoints, params, schemas). `swagger-ui-express` serves interactive docs at `/api-docs`; `swagger-jsdoc` builds it from comments. Benefits: frontend works in parallel, client SDK generation, contract testing.

---

## ✅ Key takeaways

- Middleware runs **in order**; call `next()` or respond; error handler has **4 args** and goes last.
- Controllers handle HTTP; **services** hold business logic.
- PUT replaces, PATCH updates part. GET/PUT/DELETE are idempotent, POST is not.
- 401 = who are you? 403 = I know you, but no.
- Paginate (cursor for big data), validate everything, one response shape.
- Prevent duplicates: disabled button + **Idempotency-Key** + **unique DB constraint**.
- Webhooks: verify signature, reply fast, process async, be idempotent.
