# System Design & Architecture

> **In one line:** system design is about **trade-offs**: scale, availability, consistency, cost. There's no single right answer, only a well-reasoned one.

---

## 0. How to answer ANY design question 🧭

Use this structure every time (about 35–45 minutes):

| Step | What to say | Time |
|---|---|---|
| 1. **Requirements** | functional (what it does) + non-functional (scale, latency, availability, consistency) | 5 min |
| 2. **Estimates** | users, requests/sec, storage, read:write ratio | 3 min |
| 3. **API** | main endpoints | 3 min |
| 4. **Data model** | tables/collections, choice of DB | 5 min |
| 5. **High-level design** | boxes: client → LB → services → DB/cache/queue | 10 min |
| 6. **Deep dive** | the hardest part (bottleneck, scaling, failure) | 10 min |
| 7. **Trade-offs** | what you'd improve, what could fail | 3 min |

**Quick numbers:** 1 day ≈ **86,400 s ≈ 10⁵ s**. 1 million requests/day ≈ **12 req/s** average (peak ≈ 2–3× more).

---

## 1. Monolith vs microservices 🏢

| | Monolith | Microservices |
|---|---|---|
| Structure | one codebase, one deploy | many small services, each owns its data |
| Pros | simple to build, test, deploy, debug; no network calls between parts | independent deploys & scaling, team autonomy, fault isolation, tech freedom |
| Cons | big codebase, scale everything together, one bug can take all down | network failures, distributed data, complex ops, tracing, eventual consistency |
| When | startups, small teams, early product | large teams, clear domain boundaries, different scaling needs |

> 🗣️ "I'd start with a **modular monolith** (clean modules: auth, courses, payments) and split out a service only when there's a real reason: a part needs independent scaling, or a team needs to deploy independently."

---

## 2. Scaling: vertical vs horizontal 📈

| Vertical (scale up) | Horizontal (scale out) |
|---|---|
| bigger machine (more CPU/RAM) | **more machines** behind a load balancer |
| simple, no code change | needs **stateless** servers |
| has a hard limit, single point of failure | near-unlimited, fault tolerant |

**Making servers stateless:** sessions → Redis/JWT, uploaded files → S3, cache → Redis, scheduled jobs → one scheduler / queue.

---

## 3. Load balancer & reverse proxy ⚖️

```
Users ──▶ DNS ──▶ CDN ──▶ Load Balancer ──▶ App server 1
                                       ├──▶ App server 2
                                       └──▶ App server 3
```

| Load-balancing algorithm | |
|---|---|
| Round robin | in turn |
| Least connections | to the least busy server |
| IP hash / sticky sessions | same user → same server (WebSockets) |
| Weighted | bigger servers get more |

| L4 (transport) | L7 (application) |
|---|---|
| routes by IP/port, very fast | routes by URL, headers, cookies (`/api` → API, `/` → frontend) |

**Health checks** remove dead servers automatically.

**Reverse proxy** (Nginx) sits in front of servers: TLS termination, compression, caching, serving static files, rate limiting, routing. A load balancer is a kind of reverse proxy.

---

## 4. Caching strategies & CDN 🧠

**Where caches live:** browser → **CDN** → API gateway → **app (Redis)** → DB buffer cache.

| Strategy | How |
|---|---|
| **Cache-aside** ⭐ | read: cache → miss → DB → fill cache. Write: DB, then **delete** the key |
| Read-through | the cache itself loads from DB |
| Write-through | write to cache + DB together |
| Write-behind | write to cache, flush to DB later (fast, risky) |

| Eviction | |
|---|---|
| **LRU** | remove least recently used |
| LFU | least frequently used |
| TTL | expire after time |

**CDN:** servers around the world cache **static content** (JS, CSS, images, videos) near users → lower latency, less load on your servers. Examples: CloudFront, Cloudflare. Invalidate with **versioned file names** (`app.3f2a.js`).

> 🧠 "There are only two hard things in computer science: cache invalidation and naming things."

---

## 5. Database replication & sharding 🗄️

| | Replication | Sharding (partitioning) |
|---|---|---|
| Idea | **copies** of the same data | **split** data across servers |
| Solves | availability, **read** scaling | **write** scaling, data too big |
| Setup | primary (writes) + replicas (reads) | each shard holds part of the data (by shard key) |
| Problem | **replication lag** → stale reads | cross-shard queries/joins, rebalancing, hot shards |

**Read-your-own-writes:** after a user updates their profile, read it from the **primary** (or the cache) so they don't see stale data from a lagging replica.

---

## 6. Message queues & event-driven architecture 📬

```
Order Service ──"OrderPlaced"──▶ [ Queue / Event bus ] ──▶ Email Service
                                                    ├──▶ Inventory Service
                                                    └──▶ Analytics Service
```

| Benefit | |
|---|---|
| **Decoupling** | the producer doesn't know or wait for the consumers |
| **Load levelling** | spikes go into the queue; workers process at their own pace |
| **Reliability** | messages persist; failed ones retry → **dead-letter queue** |
| Async | respond fast, do the slow work later |

| Tool | Type | Use |
|---|---|---|
| **BullMQ** (Redis) | job queue | Node background jobs |
| **RabbitMQ** | message broker | task queues, routing |
| **AWS SQS / SNS** | queue / pub-sub | managed, serverless |
| **Kafka** | distributed **log** | very high throughput event streaming, replay, analytics |

| Queue (point-to-point) | Pub/Sub |
|---|---|
| each message → **one** consumer | each message → **all** subscribers |

**Delivery guarantees:** at-most-once, **at-least-once** (most common → consumers must be **idempotent**), exactly-once (hard/expensive).

---

## 7. CAP theorem, ACID vs BASE, consistency ⚖️

**CAP:** during a **network partition (P)**, a distributed system must choose:
- **C**onsistency: everyone sees the latest data (or gets an error), or
- **A**vailability: everyone gets an answer (maybe stale).

| CP | AP |
|---|---|
| bank balances, inventory, bookings | social feeds, likes, view counts |
| MongoDB (majority), HBase | Cassandra, DynamoDB (default) |

| ACID (SQL) | BASE (many NoSQL) |
|---|---|
| Atomic, Consistent, Isolated, Durable | **B**asically **A**vailable, **S**oft state, **E**ventual consistency |
| strong consistency | high availability and scale |

**Eventual consistency:** replicas converge "soon" (ms–seconds). Fine for likes; not fine for a payment balance.

---

## 8. Rate limiting, circuit breaker, retries, timeouts 🛡️

**Rate limiting:** token bucket / sliding window, counters in **Redis**, return `429`. Limit per user, IP and API key; stricter for login/OTP.

**Timeouts:** every outgoing call needs one. Without it, slow dependencies pile up requests until you run out of memory/connections.

**Retries:** only transient errors, **exponential backoff + jitter**, max attempts, idempotent operations only.

**Circuit breaker:** stops calling a service that keeps failing.

```
CLOSED ──(failures > threshold)──▶ OPEN ──(after cooldown)──▶ HALF-OPEN
  ▲   normal calls               fail fast,          let 1 test call through
  └────────────────(test succeeds)──────────────────────┘   (fails → OPEN again)
```

```js
const CircuitBreaker = require('opossum');
const breaker = new CircuitBreaker(callPaymentApi, { timeout: 3000, errorThresholdPercentage: 50, resetTimeout: 30000 });
breaker.fallback(() => ({ status: 'pending', message: 'Payment service busy, we will confirm shortly' }));
const result = await breaker.fire(order);
```

**Bulkhead:** isolate resources (separate pools per dependency) so one failing dependency can't sink everything.

---

## 9. Idempotency 🔁

Doing an operation **twice has the same effect as once**. Essential with retries, queues (at-least-once) and webhooks.

- Client sends an **Idempotency-Key**; the server stores key → result.
- **Unique constraints** (payment reference, event id).
- Consumers record **processed message ids**.
- Prefer "set status = PAID" over "add 100 to balance".

---

## 10. API Gateway 🚪

A single entry point in front of microservices.

```
Client ──▶ API Gateway ──▶ /users   → User Service
           (auth, rate   ──▶ /orders  → Order Service
            limit, logs) ──▶ /payments → Payment Service
```

Responsibilities: routing, **authentication**, rate limiting, request/response transformation, aggregation, SSL, logging, caching. Examples: **AWS API Gateway**, Kong, Nginx, Apigee.

---

## 11. Data consistency across services: Saga pattern 🔗

In microservices, each service has **its own database** → no single transaction across them.

**Saga:** a sequence of local transactions; if one fails, run **compensating actions** to undo the earlier steps.

```
Order: CREATED → Payment: CHARGED → Inventory: RESERVED → Order: CONFIRMED
                                        ✗ fails
               ← Payment: REFUND (compensate) ← Order: CANCELLED
```

| Choreography | Orchestration |
|---|---|
| services react to each other's events | a central **orchestrator** tells each service what to do |
| no central point, harder to follow | easier to understand and monitor (AWS Step Functions, Temporal) |

**Transactional outbox:** to save data **and** publish an event reliably, write both the row and an "outbox" event in **the same DB transaction**; a separate process publishes outbox events to the queue. Avoids "DB updated but event lost".

> 🗣️ "I avoid distributed transactions (2PC). I use sagas with compensating actions, the outbox pattern for reliable events, idempotent consumers, and accept eventual consistency where the business allows it."

---

## 12. Handling an unavailable external API 🔌

> 🗣️ "I assume it **will** fail:
> 1. **Timeouts** on every call.
> 2. **Retries** with exponential backoff + jitter for transient errors.
> 3. A **circuit breaker** so we fail fast instead of piling up requests.
> 4. A **fallback**: cached last-known data, a default, or a 'pending' state.
> 5. **Queue** the work so it completes when the API recovers (e.g. send SMS later).
> 6. **Idempotency keys** so retries don't double-charge.
> 7. **Monitoring & alerts** on error rate and latency, plus a status shown to users if needed."

---

## 13. Designing for 1 million users / scaling a Node app 🌍

**Evolution path (say it as a story):**

```
1. Single server: Node + DB
2. Separate DB server; add indexes
3. Multiple Node instances (PM2 cluster) behind Nginx/ALB; stateless (JWT/Redis sessions)
4. Redis cache for hot reads; CDN for static assets and images (S3 + CloudFront)
5. DB read replicas; connection pooling
6. Queues + workers for emails, reports, image processing
7. Auto-scaling groups / containers (ECS/K8s); multi-AZ for availability
8. Shard the DB / split services if a part outgrows the rest
9. Monitoring: logs, metrics, tracing, alerts
```

1 million users ≠ 1 million concurrent. Estimate: 1M users, 10% daily active = 100k DAU × 20 requests = 2M req/day ≈ **25 req/s avg, ~100 req/s peak**: a few instances handle that. Capacity problems usually come from the **database** first.

---

## 14. Design: URL shortener (Bitly) 🔗

**Requirements:** shorten a URL, redirect fast, optional custom alias + expiry, analytics. Reads ≫ writes (100:1).

**Estimates:** 100M new URLs/month ≈ 40/s writes, ~4,000/s reads. 5 years ≈ 6B URLs × ~500 B ≈ 3 TB.

**API:**
```
POST /api/urls { longUrl, customAlias?, expiresAt? }  → { shortUrl }
GET  /:code  → 301/302 redirect
```

**Generating the short code** (7 chars of base62 `[a-zA-Z0-9]` → 62⁷ ≈ **3.5 trillion**):

| Option | Pros | Cons |
|---|---|---|
| **Counter + base62** (unique id from DB sequence / Redis `INCR` / ranges per server) ⭐ | no collisions, short | predictable, needs coordination (give each server a **range** of ids) |
| Hash (MD5 of URL) → first 7 chars | same URL → same code | collisions → check + retry |
| Random 7 chars | simple | collision check needed |

**Design:**
```
Client → LB → App → Redis cache (code → longUrl) → miss → DB (key-value: code, longUrl, userId, expiresAt)
                └─▶ click event → queue → analytics workers
```

- **301** (permanent): browsers cache it, less load, but you **lose analytics**. **302**: every click hits you → analytics. Bitly-like services use 302 for tracking.
- Cache hot codes in Redis (80/20 rule); DB: DynamoDB/Cassandra/MongoDB (simple key lookups, huge scale).
- Abuse: rate limiting, malware URL checks.

---

## 15. Design: notification system 🔔

**Requirements:** send email, SMS, push, in-app; templates; user preferences; scheduling; retries; no duplicates.

```
Services ──▶ Notification API ──▶ validate + check user preferences + rate limit
                                       │
                                       ▼
                          Queue (per channel: email / sms / push)
                                       │
              ┌────────────────────────┼─────────────────────┐
              ▼                        ▼                     ▼
        Email workers            SMS workers           Push workers
        (SES/SendGrid)           (Twilio/SNS)          (FCM/APNs)
              │ failure → retry with backoff → dead-letter queue
              ▼
        Notification log DB (status: queued/sent/failed/read)
        In-app: WebSocket / SSE to online users + stored for later
```

Key points: **separate queues per channel** (an SMS outage doesn't block emails), **idempotency key** per notification, **templates** with variables, **user preferences & quiet hours**, provider **failover**, priority (OTP > marketing), batching/digests.

---

## 16. Design: login & authentication system 🔐

```
Client → API Gateway (rate limit) → Auth Service
                                     ├─ Users DB (email, bcrypt hash, MFA secret, status)
                                     ├─ Redis (refresh tokens / sessions, OTPs with TTL, login attempt counters)
                                     └─ Email/SMS (verification, OTP, reset links)
```

Flows to mention:
- **Sign-up** → hash password (bcrypt) → verify email (signed, expiring token).
- **Login** → check hash → issue **short access JWT + rotating refresh token** (HttpOnly cookie) → store refresh token hash.
- **MFA** (TOTP/OTP), **account lockout** after N failures, CAPTCHA.
- **Forgot password** → single-use, short-expiry token; invalidate all sessions after reset.
- **Logout everywhere** → delete refresh tokens.
- **OAuth/SSO** for Google/Microsoft login.
- Other services verify JWTs with the **public key** (RS256) → no call to the auth service on every request.

---

## 17. Design: file upload service 📤

```
1. Client → API: "I want to upload video.mp4 (2 GB)"
2. API → creates DB record (status: PENDING) → returns a PRE-SIGNED S3 URL (multipart for large files)
3. Client → uploads DIRECTLY to S3 (parallel chunks, resumable)
4. S3 event → queue → worker: virus scan, validate type, thumbnails, compress/transcode
5. Worker → DB status: READY → notify client (WebSocket/poll)
6. Files served via CDN (CloudFront) with signed URLs for private files
```

Why pre-signed URLs: the file **never passes through your Node server** (no memory/bandwidth bottleneck). Limit size/type in the pre-signed policy.

---

## 18. Design: payment processing 💳

```
Client → Order Service: create order (status: PENDING, amount from SERVER prices)
       → Payment Gateway (Razorpay/Stripe) order created with idempotency key
Client → pays on the gateway's page/SDK
Gateway → WEBHOOK → Payment Service: verify signature → idempotent update → order PAID → event
Client → "verify" call also checks status with the gateway (never trust the client's "success")
Reconciliation job → nightly compare gateway records with your DB
```

Must-mentions: **never trust amounts from the client**, **idempotency keys**, **verify webhook signatures**, handle **duplicate/late webhooks**, a **state machine** (`PENDING → AUTHORIZED → CAPTURED → REFUNDED / FAILED`), store money as **integers (paise/cents)** or DECIMAL (never float), **ACID DB** for the ledger, **reconciliation**, PCI compliance (never store card numbers; the gateway tokenises them).

---

## 19. Design: real-time chat / WhatsApp-like 💬

**Requirements:** 1-to-1 and group chat, online status, delivered/read receipts, offline delivery, media, history.

```
Client ⇄ WebSocket servers (stateful connections, many instances)
            │  which server holds user X? → Redis (userId → serverId) / pub-sub
            ▼
       Chat Service → Message store (Cassandra/MongoDB, partitioned by conversationId, sorted by time)
            │
            ├─ recipient online  → route to their WS server → deliver → "delivered" receipt
            └─ recipient offline → store + PUSH notification (FCM/APNs) → deliver on reconnect
Media → S3 + CDN (send only the link in the message)
```

Points: **WebSockets** + heartbeat for presence, **message ids generated by the client** (dedupe on retry), per-conversation ordering (sequence numbers), **Redis pub/sub or Kafka** between WS servers, **sticky sessions**, group fan-out (write once, deliver to N members), end-to-end encryption (Signal protocol) if asked.

---

## 20. Design: e-commerce application 🛒

| Service | Owns | Notes |
|---|---|---|
| Catalog | products, categories | read-heavy → cache + CDN; search via **Elasticsearch** |
| Cart | carts | Redis (fast, TTL) |
| Order | orders | SQL, state machine |
| Inventory | stock | **atomic decrement** / reservation with expiry to prevent overselling |
| Payment | payments | idempotency, webhooks |
| Notification | emails/SMS | queue |

**Flash sale / overselling:** atomic `UPDATE ... SET stock = stock - 1 WHERE stock > 0`, or Redis `DECR`, plus a queue to smooth traffic, and **reserve stock for 10 minutes** during checkout. Checkout = **saga**: reserve stock → pay → confirm (compensate on failure).

---

## 21. Design: video streaming platform 🎬

```
Upload → S3 (raw) → queue → TRANSCODING workers (FFmpeg) → many resolutions (240p…4K)
        → split into 2–10 s segments + manifest (HLS .m3u8 / DASH) → S3 → CDN
Player → downloads the manifest → ADAPTIVE BITRATE: switches quality as bandwidth changes
Metadata (title, views, likes) → DB + cache;  view counts → aggregated asynchronously
```

Key ideas: **transcoding pipeline** (async, parallel per chunk), **adaptive bitrate streaming**, **CDN** does almost all of the serving, signed URLs/DRM for paid content, resumable uploads.

---

## 22. Design: scalable examination platform 📝

Very relevant to ed-tech projects. Hard parts: **everyone starts at the same time** (spike), answers must **never be lost**, timers must be fair, and cheating must be limited.

```
Before exam: pre-generate papers → cache in Redis/CDN; pre-scale servers (scheduled auto-scaling)
Start:       "start exam" → server records startTime (server clock is the truth)
During:      autosave answers every N seconds / on change → API → Redis (fast) → queue → DB (durable)
             client also keeps answers in localStorage → resync after network drops
Submit:      idempotent submit (attemptId); auto-submit at server deadline even if client is offline
After:       evaluation workers via queue (MCQ auto-scored; subjective → manual) → results
```

| Concern | Solution |
|---|---|
| 50k students start at 10:00 | pre-warm/auto-scale, serve papers from cache/CDN, stagger heavy ops, queue writes |
| Lost answers | autosave + local backup + idempotent upserts `(attemptId, questionId)` |
| Timer cheating | **server-side** start time and deadline |
| Cheating | randomise question/option order per student, one active session per user, tab-switch logging |
| Results load | precompute ranks asynchronously; cache leaderboards (Redis sorted sets) |

---

## ✅ Key takeaways

- Always: requirements → estimates → API → data → diagram → deep dive → trade-offs.
- Stateless app servers + load balancer + cache + queue + replicas = most scaling answers.
- Replication = copies (availability); sharding = splitting (scale).
- Failures: timeouts, retries with backoff, circuit breaker, fallback, idempotency.
- Across services: sagas + outbox + idempotent consumers + eventual consistency.
- Say the **trade-off** for every choice you make.
