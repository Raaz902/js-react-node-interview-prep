# Your Projects & Behavioural Questions

> **In one line:** at 4–5 years, interviewers spend real time on **what you built and why**. A clear story of **problem → approach → decision → result** beats any memorised definition.

⚠️ The parts in **[brackets]** are for **you** to fill in with your real Insight IAS details. Write them out tonight, then say them aloud 2–3 times. Never invent numbers you can't defend.

---

## 1. The answer formulas 🧱

### STAR (for "tell me about a time…")

| | What to say | Share of answer |
|---|---|---|
| **S**ituation | context in 1–2 lines | 10% |
| **T**ask | what *you* had to achieve | 10% |
| **A**ction | what **you** did, technical detail, the **why** behind choices | 60% |
| **R**esult | measurable outcome + what you learned | 20% |

### For technical decisions: PADR

**Problem** → **Alternatives** you considered → **Decision** + why → **Result / trade-off**.

> 💡 Say **"I"** for your contribution and **"we"** for the team. Interviewers are judging *your* part.

---

## 2. Explain your application architecture 🏗️

Practise drawing this in 60 seconds on paper or a whiteboard.

```
[React SPA] ──HTTPS──▶ [Nginx / Load balancer] ──▶ [Node.js + Express API]
   │                                                   ├── routes → controllers → services → data layer
   │                                                   ├── Auth (JWT + refresh tokens / sessions)
   │                                                   ├── Payment gateway integration + webhooks
   │                                                   ├── File/question-bank import (Word → structured data)
   │                                                   └── Background jobs [if any]
   ▼                                                   ▼
 [CDN/static]                               [SQL Server]   [Redis cache? S3/file storage?]
```

**60-second script:**

> "Insight IAS is an [ed-tech platform for UPSC/IAS aspirants: courses, test series, question banks, payments]. The frontend is a React SPA, and the backend is a Node.js/Express REST API with **SQL Server** as the main database. The backend follows a **routes → controllers → services → data-access** structure. Users authenticate with [JWT access + refresh tokens]. Payments go through [Razorpay/PayU/...] with **webhook verification**. Admins upload question banks as **Word files**, which we parse into structured questions. It's deployed on [AWS EC2 / IIS / Azure...] behind [Nginx]. It serves about [N users / N concurrent students during tests]."

---

## 3. Why Node.js and React? ⚛️🟢

> "The workload is **I/O-heavy**: API calls, DB queries, file uploads. That suits Node's non-blocking model. Using **JavaScript on both sides** let a small team share validation logic and move fast, and npm had mature libraries for everything we needed (Word parsing, payment SDKs, JWT). React's component model fit the UI well: test screens, dashboards and question editors are built from reusable pieces, and the ecosystem (React Router, forms, state management) is strong. **Trade-off:** Node isn't ideal for CPU-heavy work, so heavy processing like [large document parsing] [is kept async / chunked / moved to a worker]."

---

## 4. Backend structure: routes, controllers, services 📁

> "Routes only map URLs and middleware. Controllers read the request and send the response. **Services hold the business logic** and don't know about `req`/`res`, so they're reusable and testable. A data-access layer runs **parameterised SQL / stored procedures**. Cross-cutting concerns are middleware: auth, role checks, validation, a **central error handler**, request logging."

See [18-express-api](../18-express-api/learn.md) section 4 for the folder layout to describe.

---

## 5. Payment gateway integration 💳

> "**[Gateway name]**. Flow: the server creates an order with the **amount from our DB, never from the client**, and stores it as PENDING. The client completes payment in the gateway's checkout. We confirm in two ways: the client's callback, which we **verify by signature** on the server, and the gateway's **webhook**, also signature-verified. Updating the order to PAID is **idempotent**: a unique payment reference plus a status check, so duplicate webhooks or retries don't double-enrol. [We had a reconciliation job / manual report for mismatches.] The hardest part was [e.g. users closing the tab after paying → solved by relying on the webhook, not the redirect]."

Details: [23-system-design](../23-system-design/learn.md) section 18, [18-express-api](../18-express-api/learn.md) sections 12 and 14.

---

## 6. Importing Word question banks 📄

> "Admins upload `.docx` files with hundreds of questions in a fixed format. I used [**mammoth** / **docx** / **officegen** / a custom XML parser] to read the document, then parsed it into structured records: question, options, correct answer, explanation, subject/topic, images/equations. Steps: **upload (Multer, size/type limits) → parse → validate each question → report errors with line/question numbers → bulk insert in a transaction**. Challenges: [inconsistent formatting, images and math symbols, Hindi/Unicode text, very large files]. Solutions: [strict template + validation report, storing images in file storage with references, streaming/chunked processing, bulk inserts instead of row-by-row]. Result: [X hours of manual entry → minutes; N questions imported]."

---

## 7. Optimising SQL Server queries 🔍

> "A [report / dashboard / test-result] page took [X seconds]. I checked the **actual execution plan** and `STATISTICS IO`, and found [a table scan on a large table / key lookups / a non-SARGable `WHERE` with a function on a date column / an N+1 pattern from the API]. I [added a **covering non-clustered index** / rewrote the predicate to be SARGable / replaced a cursor with a set-based query / moved logic into a stored procedure / added pagination with OFFSET-FETCH / batched queries]. It went from [X s to Y ms]. I also [updated statistics / cached the result]."

Details: [22-sql](../22-sql/learn.md) sections 7 and 13.

---

## 8. Authentication & authorisation 🔐

> "Passwords are hashed with **bcrypt**. Login issues a short-lived **JWT access token** and a **refresh token** [in an HttpOnly, Secure, SameSite cookie / stored server-side]. An auth middleware verifies the token on every request and puts the user on `req.user`. **Authorisation is role-based** (student, teacher, admin), checked in middleware, plus **ownership checks**: a student can only see their own results. On the React side, a context holds the user and protected routes redirect to login, but the **server always enforces** access. [Extra: single active session per student for test integrity / OTP login / rate-limited login.]"

---

## 9. Handling large file uploads 📤

> "We limit size and type with **Multer**, stream to disk/storage instead of buffering in memory, and generate unique file names. For very large files the better design is **pre-signed URLs** so the client uploads directly to S3 in **multipart chunks** and the server only stores the metadata. Processing (parsing, thumbnails) runs **asynchronously** so the request returns immediately. [What you actually did.]"

---

## 10. The most difficult production issue 🔥

Prepare **one** real story using STAR. Good candidates:

| Type | Example shape |
|---|---|
| Performance | "During a live test with [N] students, the API slowed to [X s]…" → found DB/connection-pool/blocking code → fixed → result |
| Data bug | duplicate payments/enrolments → idempotency + unique constraint |
| Memory leak / crash | process memory kept rising → heap snapshots → unbounded cache/listener → fix |
| Integration | payment gateway webhooks failing/arriving late → retries, idempotency, reconciliation |

**Template:**
> "**Situation:** [when, impact on users]. **Task:** I was responsible for [finding and fixing it]. **Action:** first I [reproduced it / checked logs and metrics], which showed [clue]. I suspected [X], confirmed it by [Y]. As a quick fix I [mitigation], then the permanent fix was [Z]. I also added [monitoring/alert/test] so it can't silently happen again. **Result:** [metric improved, no recurrence]. **Learning:** [one line]."

---

## 11. If you redesigned it today 🔄

Shows maturity. Pick 3–4 **honest** improvements:

> "I'd keep the core stack but: (1) add **TypeScript** for safer refactoring; (2) introduce **Redis caching** for hot reads like test papers and leaderboards; (3) move heavy work like question imports and result generation to a **job queue** (BullMQ); (4) use **pre-signed S3 uploads**; (5) add **automated tests + CI/CD** and structured logging/monitoring; (6) containerise with **Docker** for consistent deployments. I wouldn't jump to microservices: a well-structured modular monolith fits the team size."

---

## 12. Other project questions (prepare 2–3 lines each)

| Question | Hint |
|---|---|
| What was **your individual contribution**? | modules you owned end-to-end, decisions you made |
| How did you **improve performance**? | one backend (SQL) + one frontend (bundle/re-renders) example with numbers |
| How did you **handle production bugs**? | logs → reproduce → hotfix → root cause → test → post-mortem |
| How did you **handle a database migration**? | scripts in version control, backward-compatible changes (add column → backfill → switch code → remove old), backup + tested rollback, run off-peak |
| How did you **handle large datasets**? | server-side pagination, indexes, batching, streaming exports, background jobs |
| How did you **manage API failures**? | timeouts, retries with backoff, user-friendly errors, central error handler, logging |

---

## 13. Behavioural questions 🗣️

### How do you review another developer's code?
> "I check correctness and edge cases first, then security (validation, auth), performance (N+1 queries, missing indexes, re-renders), readability, and tests. I comment on the code, not the person, explain *why*, mark nits separately from blockers, and I'm happy to pair on bigger issues. I also try to approve quickly when it's good enough, so I don't block the team."

### How do you estimate development tasks?
> "I break the feature into small tasks (API, DB, UI, tests, deployment) and estimate each, add a buffer for unknowns and integration, and call out risks and dependencies early. If something is very uncertain, I do a short **spike** first. When I see an estimate slipping, I tell the team immediately instead of at the deadline."

### How do you handle disagreements with team members?
> "I make sure I understand their reasoning first, then focus on data and trade-offs instead of opinions: benchmarks, a small prototype, user impact. If we still disagree, we agree on a decision-maker or timebox it, and once it's decided I commit fully. [Short real example.]"

### Why are you looking for a change?
> "I've learned a lot at [company]: I built and owned [payments, question imports, auth] end-to-end. Now I want to work on **larger scale** and more complex systems, with stronger engineering practices like [system design, cloud, mentoring], and I see that at [their company] because [specific reason from their product/JD]."
> ⚠️ Never criticise your current employer.

### Why should we hire you?
> "I have [4.5–5] years building full-stack products end-to-end with React, Node and SQL: not just features, but production concerns like payments, authentication, performance tuning and data imports. I'm comfortable owning a feature from database design to deployment, I communicate clearly, and I learn fast. That matches what you need for [role/JD point]."

### More to prepare in 2–3 lines each

| Question | Angle |
|---|---|
| Tell me about yourself | present (role + stack + 1 achievement) → past (how you got here) → future (why this role). 90 seconds |
| A time you missed a deadline | own it, what you changed afterwards |
| A time you learned something quickly | a new library/tool → shipped with it |
| A time you mentored someone | code reviews, onboarding |
| Your biggest weakness | real but improving: "I used to take too much on myself; now I flag risks early and delegate" |
| Where do you see yourself in 3 years? | senior/lead, deeper in system design, mentoring |
| Do you have questions for us? | **always yes**: team structure, tech stack challenges, how success is measured in 6 months, deployment process |

---

## ✅ Key takeaways

- Fill in every **[bracket]** tonight with real details and numbers.
- Use STAR for stories, PADR for technical decisions. Always explain the **why** and the **trade-off**.
- Have **one** strong production-incident story and **one** performance story ready.
- Be honest: "I haven't used X in production, but here's how I'd approach it" is a good answer.
