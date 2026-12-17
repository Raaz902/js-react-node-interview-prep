# Node.js: Advanced & Production

> **In one line:** the senior Node questions are about **concurrency, CPU work, scaling, failures and memory**: what happens under real load.

Read [14-node-express/learn.md](../14-node-express/learn.md) first. This lesson builds on it.

---

## 1. How does one thread handle 10,000 requests? 🧵

Most of a request's time is **waiting** (for the database, disk, another API). Node never sits idle while it waits.

```
Request 1 ─▶ JS: validate, call DB ──▶ (waiting... handed to OS/libuv)
Request 2 ─▶ JS: validate, call DB ──▶ (waiting...)
Request 3 ─▶ ...
         ◀── DB answers request 1 → callback queued → event loop runs it → response sent
```

| Part | Job |
|---|---|
| **V8** | runs your JavaScript on the main thread |
| **Event loop** (libuv) | picks the next ready callback and runs it |
| **OS async I/O** (epoll/kqueue/IOCP) | **network** sockets: no threads needed, the OS notifies Node |
| **libuv thread pool** (default 4) | work the OS can't do async: `fs`, `dns.lookup`, `crypto.pbkdf2/scrypt`, `zlib` |

> 🗣️ **Interview answer (memorise this):** "Node runs JavaScript on one thread, but it doesn't wait for I/O. When a request needs the database or a file, Node hands that work to the operating system or libuv's thread pool and moves on to the next request. When the I/O completes, its callback is queued, and the event loop runs it on the main thread. Network I/O uses the OS's non-blocking sockets, and things like file system and crypto use the thread pool, 4 threads by default. So one thread can juggle thousands of connections, **as long as no single request does heavy CPU work**."

---

## 2. What happens when a CPU-intensive task runs? 🔥

```js
app.get('/report', (req, res) => {
  const result = heavyCalculation(); // takes 5 seconds of pure CPU
  res.json(result);
});
```

The **event loop is blocked** for 5 seconds:
- ❌ **every other request waits**, even simple `/health` checks
- ❌ timers fire late, sockets time out
- ❌ load balancers may mark the server dead

Examples of CPU-heavy work: image/video processing, PDF generation, big JSON parsing, sorting huge arrays, `bcrypt` with a high cost, regex on huge strings, sync crypto.

### Fixes

| Fix | When |
|---|---|
| **Worker Threads** | CPU work inside the same app (image resize, parsing) |
| **Job queue** (BullMQ + Redis) | work can be done later (send reports by email, generate PDFs) |
| **Child process / separate service** | different language/tool (ffmpeg, Python ML) |
| **Split into chunks** with `setImmediate` | long loops that can yield between chunks |
| Use **async** APIs | `fs.readFile`, not `fs.readFileSync`; `crypto.pbkdf2`, not `pbkdf2Sync` |

---

## 3. Worker Threads vs Cluster vs Child Process ⚖️

| | **Worker Threads** | **Cluster** | **Child Process** |
|---|---|---|---|
| What | extra **threads** in the same process | many **copies** of your app (processes) | runs **another program** |
| Memory | shared possible (`SharedArrayBuffer`) | separate per process | separate |
| Communication | `postMessage`, fast | IPC | stdin/stdout, IPC |
| Purpose | **CPU-heavy tasks** | **use all CPU cores** for handling requests | run scripts/binaries (ffmpeg, python) |
| Crash impact | can crash the process if unhandled | one worker dies, others continue | isolated |

```js
// Worker thread
const { Worker } = require('node:worker_threads');
function runHeavy(data) {
  return new Promise((resolve, reject) => {
    const w = new Worker('./heavy.js', { workerData: data });
    w.on('message', resolve);
    w.on('error', reject);
  });
}

// heavy.js
const { parentPort, workerData } = require('node:worker_threads');
parentPort.postMessage(doHeavyMath(workerData));
```

```js
// Cluster: one worker per CPU core sharing port 3000
const cluster = require('node:cluster');
const os = require('node:os');

if (cluster.isPrimary) {
  os.cpus().forEach(() => cluster.fork());
  cluster.on('exit', () => cluster.fork());   // restart a dead worker
} else {
  require('./server');                         // app.listen(3000)
}
```

```js
// Child process
const { spawn, exec } = require('node:child_process');
spawn('ffmpeg', ['-i', 'in.mp4', 'out.webm']);   // streams output, good for big output
exec('ls -la', (err, stdout) => {});              // buffers output, small commands only
```

> 💡 In production, **PM2** (`pm2 start app.js -i max`) or **Kubernetes/ECS replicas** usually replace hand-written cluster code.

---

## 4. Handling 10,000 concurrent API requests 📈

Answer as a **checklist from code to infrastructure**:

| Level | What to do |
|---|---|
| **Code** | fully async I/O, no sync calls, no CPU-heavy work in handlers, stream large responses |
| **Database** | indexes, **connection pooling**, only select needed fields, pagination |
| **Caching** | Redis for hot data, HTTP caching, CDN for static files |
| **Process** | cluster / PM2 to use every CPU core |
| **Horizontal scaling** | many instances behind a **load balancer** (Nginx, AWS ALB); keep servers **stateless** (sessions in Redis, files in S3) |
| **Protection** | **rate limiting**, request timeouts, body size limits |
| **Offloading** | queues (BullMQ, SQS, RabbitMQ) for slow work; respond `202 Accepted` |
| **Observe** | load-test (k6, autocannon, Artillery), monitor p95/p99 latency, CPU, memory, event-loop lag |

---

## 5. Improving a slow API 🐢 → 🚀

**Step 1: measure. Never guess.**

```
Request timeline (example)
├─ auth middleware      5 ms
├─ DB query #1        900 ms   ← the problem
├─ external API call  300 ms
└─ JSON serialise      20 ms
```

Tools: logs with timings, APM (Datadog, New Relic, Elastic APM), `EXPLAIN` / `.explain()` on queries, `clinic.js`, `--inspect` + Chrome DevTools profiler.

**Step 2: fix the biggest cost first.**

| Problem | Fix |
|---|---|
| Slow query | add the right **index**, avoid `SELECT *`, fix N+1 queries |
| **N+1 queries** | one query per item in a loop → batch with `IN (...)`, `$in`, join, or `populate` |
| Sequential awaits that don't depend on each other | `Promise.all` |
| Same data fetched repeatedly | **cache** (Redis, in-memory with TTL) |
| Huge responses | pagination, select fields, gzip/brotli compression |
| Slow external API | cache, timeout, run in background, circuit breaker |
| Heavy work in request | move to a queue/worker |

```js
// ❌ 3 sequential waits: 300 + 300 + 300 ms
const user = await getUser(id);
const orders = await getOrders(id);
const prefs = await getPrefs(id);

// ✅ parallel: ~300 ms
const [user, orders, prefs] = await Promise.all([getUser(id), getOrders(id), getPrefs(id)]);
```

---

## 6. Caching with Redis 🧠

**Cache-aside** (the most common pattern):

```
1. Look in Redis → hit? return it
2. Miss → read from DB → save in Redis with a TTL → return it
3. On update → write to DB → DELETE the cache key
```

```js
async function getProduct(id) {
  const key = `product:${id}`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const product = await Product.findById(id).lean();
  await redis.set(key, JSON.stringify(product), 'EX', 300); // 5 min TTL
  return product;
}

async function updateProduct(id, data) {
  await Product.updateOne({ _id: id }, data);
  await redis.del(`product:${id}`);  // invalidate
}
```

| Strategy | How | Trade-off |
|---|---|---|
| **Cache-aside** | app reads cache, falls back to DB | simple; first request is slow |
| Write-through | write to cache and DB together | cache always fresh; slower writes |
| Write-behind | write to cache, DB later | fast writes; risk of data loss |

| Problem | Meaning | Fix |
|---|---|---|
| **Stale data** | cache not updated after a write | delete on write + TTL |
| **Cache stampede** | key expires, 1000 requests hit the DB at once | lock / single-flight, random TTL jitter |
| **Cache penetration** | requests for keys that don't exist | cache "null" briefly |

Redis is also used for: sessions, rate limiting counters, queues (BullMQ), pub/sub, leaderboards (sorted sets), distributed locks.

---

## 7. Rate limiting 🚦

Limits how many requests a client can make in a time window. Protects against brute force, abuse and overload.

```js
const rateLimit = require('express-rate-limit');
app.use('/api/auth/login', rateLimit({ windowMs: 15 * 60 * 1000, max: 5 })); // 5 tries per 15 min
```

| Algorithm | Idea |
|---|---|
| **Fixed window** | count per minute; simple, but bursts at window edges |
| **Sliding window** | smooths the edges |
| **Token bucket** | bucket refills at a steady rate; each request takes a token; allows short bursts |
| Leaky bucket | requests leave at a fixed rate |

> ⚠️ With **many servers**, the counter must live in **Redis** (shared), not in each server's memory. Respond with **`429 Too Many Requests`** and a `Retry-After` header.

---

## 8. Background jobs & queues 📬

Don't make the user wait for slow work. Put it on a queue, respond immediately.

```
API ──add job──▶ Queue (Redis/SQS) ──▶ Worker process(es) ──▶ send email / make PDF / resize image
 │
 └─▶ responds 202 Accepted { jobId }
```

```js
// BullMQ
const { Queue, Worker } = require('bullmq');
const emailQueue = new Queue('email', { connection });

await emailQueue.add('welcome', { userId }, { attempts: 3, backoff: { type: 'exponential', delay: 1000 } });

new Worker('email', async job => sendWelcomeEmail(job.data.userId), { connection });
```

Queue features to mention: **retries with backoff**, **dead-letter queue** (jobs that keep failing), delayed/scheduled jobs, priorities, concurrency, idempotent workers.

---

## 9. Error handling & unhandled rejections 🧯

| Error kind | Example | Handle with |
|---|---|---|
| Operational (expected) | invalid input, DB down, 404 | return proper status codes, retry |
| Programmer (bug) | `undefined.x`, wrong logic | fix the code; crash and restart |

```js
process.on('unhandledRejection', (reason) => {
  logger.error({ reason }, 'Unhandled rejection');
  throw reason;  // turn it into an uncaughtException
});

process.on('uncaughtException', (err) => {
  logger.fatal(err, 'Uncaught exception, shutting down');
  process.exit(1); // state may be corrupt: exit and let PM2/Docker/K8s restart
});
```

> 💡 Since **Node 15**, an unhandled promise rejection **crashes the process** by default. Always `await` inside `try/catch` or add `.catch()`.

---

## 10. Graceful shutdown 🛑

When deploying or scaling down, the platform sends **`SIGTERM`**. Don't drop in-flight requests.

```js
const server = app.listen(3000);

async function shutdown(signal) {
  console.log(`${signal} received, closing...`);
  server.close(async () => {          // 1. stop accepting new connections, finish current ones
    await mongoose.connection.close(); // 2. close DB / Redis / queues
    await redis.quit();
    process.exit(0);                   // 3. exit cleanly
  });
  setTimeout(() => process.exit(1), 10_000).unref(); // 4. force exit if it hangs
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);   // Ctrl+C
```

---

## 11. Memory management & leaks 🚰

V8 heap: **young generation** (new, short-lived objects, cleaned often) + **old generation** (survivors). Garbage collection = **mark-and-sweep**: anything unreachable from the roots is freed.

| Common leak | Example |
|---|---|
| Global caches that grow forever | `const cache = {}` with no limit or TTL → use LRU/TTL |
| Event listeners never removed | `emitter.on(...)` on every request (warning: "MaxListenersExceededWarning") |
| Timers not cleared | `setInterval` holding references |
| Closures holding big objects | a callback keeps a huge array alive |
| Unbounded arrays/queues | logs pushed into an array |

**How to find it:** watch `process.memoryUsage().heapUsed` grow over time → take **heap snapshots** (`node --inspect`, Chrome DevTools) → compare two snapshots → look at what keeps growing. Tools: `clinic heapprofiler`, APM.

```bash
node --max-old-space-size=4096 app.js   # raise heap limit (MB); a band-aid, not a fix
```

---

## 12. Performance monitoring 📊

| Metric | Why |
|---|---|
| Latency **p50 / p95 / p99** | averages hide slow requests |
| Throughput (req/s), error rate | basic health |
| **Event-loop lag** | high lag = something is blocking |
| CPU, memory (heap) | leaks, CPU-heavy code |
| DB query times, pool usage | the usual bottleneck |

Tools: PM2 monitoring, Prometheus + Grafana, Datadog/New Relic, AWS CloudWatch, OpenTelemetry for tracing across services. Use **structured logging** (`pino`, `winston`) with a **request id** on each log line.

```js
const { monitorEventLoopDelay } = require('node:perf_hooks');
const h = monitorEventLoopDelay(); h.enable();
setInterval(() => console.log('loop p99 ms', h.percentile(99) / 1e6), 10_000);
```

---

## 13. File system & streams in practice 📁

```js
const fs = require('node:fs/promises');
const data = await fs.readFile('a.txt', 'utf8');   // whole file into memory: fine for small files
await fs.writeFile('b.txt', data);

// Big file: stream it (constant memory)
const { pipeline } = require('node:stream/promises');
const zlib = require('node:zlib');
await pipeline(
  require('node:fs').createReadStream('huge.log'),
  zlib.createGzip(),
  require('node:fs').createWriteStream('huge.log.gz'),
);

// Stream a file to an HTTP response
app.get('/download', (req, res) => require('node:fs').createReadStream('big.pdf').pipe(res));
```

| Stream type | Example |
|---|---|
| Readable | `fs.createReadStream`, `req` |
| Writable | `fs.createWriteStream`, `res` |
| Duplex | TCP socket |
| Transform | `zlib.createGzip()` |

**Backpressure:** when the writer is slower than the reader, `pipe`/`pipeline` pauses the reader automatically, so memory stays flat. Prefer `pipeline` (it also handles errors and cleanup).

---

## ✅ Key takeaways

- One thread works because requests mostly **wait**; I/O goes to the OS or thread pool.
- CPU work **blocks everyone** → worker threads, queues or separate services.
- Worker threads = CPU tasks; Cluster = use all cores; Child process = run other programs.
- Scale: stateless servers + load balancer + Redis + queues + rate limiting.
- Slow API: **measure**, then fix queries, N+1, sequential awaits, caching.
- Handle `SIGTERM` gracefully; crash and restart on programmer errors.
