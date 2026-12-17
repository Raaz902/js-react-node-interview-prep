# MongoDB & Mongoose

> **In one line:** MongoDB stores **JSON-like documents** in collections. It's fast when you **design for your queries** and **index the fields you search on**.

---

## 1. SQL vs NoSQL 🆚

| | SQL (SQL Server, PostgreSQL, MySQL) | NoSQL: MongoDB (document) |
|---|---|---|
| Data model | tables, rows, fixed columns | collections of flexible **documents** |
| Schema | strict, defined upfront | flexible (enforce with Mongoose / schema validation) |
| Relationships | **JOINs**, foreign keys | **embed** or reference (`$lookup`) |
| Transactions | ACID, mature | ACID multi-document since 4.0 (use sparingly) |
| Scaling | mostly **vertical** (+ read replicas) | **horizontal** built in (sharding) |
| Best for | financial data, complex relations, reporting | changing schemas, nested data, high write volume, catalogs, content, logs |

> 🗣️ **When to choose:** "SQL when data is highly relational and consistency is critical: payments, orders, accounting. MongoDB when the data is document-shaped, the schema changes often, or I need easy horizontal scale: product catalogs, user profiles, content, events. Many systems use both."

Other NoSQL types: **key-value** (Redis), **wide-column** (Cassandra), **graph** (Neo4j), **search** (Elasticsearch).

---

## 2. Documents, collections & BSON 📄

```
Database  →  Collections (≈ tables)  →  Documents (≈ rows)
```

```js
{
  _id: ObjectId("665f..."),       // unique; 12 bytes: timestamp + random + counter
  name: "Raaz",
  email: "r@x.com",
  skills: ["node", "react"],      // arrays
  address: { city: "Delhi" },     // nested objects
  createdAt: ISODate("2026-01-01")
}
```

- Stored as **BSON** (binary JSON) → extra types: `ObjectId`, `Date`, `Decimal128`, `Int64`.
- Max document size: **16 MB**.

---

## 3. Mongoose: schema & model 🦫

```js
const userSchema = new mongoose.Schema(
  {
    name:  { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false },  // excluded from queries by default
    role:  { type: String, enum: ['user', 'admin'], default: 'user' },
    age:   { type: Number, min: 0 },
    courses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
  },
  { timestamps: true }   // adds createdAt, updatedAt
);

userSchema.pre('save', async function () {           // middleware (hook)
  if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 12);
});
userSchema.methods.checkPassword = function (pw) { return bcrypt.compare(pw, this.password); };
userSchema.virtual('isAdult').get(function () { return this.age >= 18; });

const User = mongoose.model('User', userSchema);
```

### Mongoose vs native driver

| | Mongoose (ODM) | Native `mongodb` driver |
|---|---|---|
| Schema, validation | ✅ | ❌ (or DB-level `$jsonSchema`) |
| Middleware, virtuals, `populate` | ✅ | ❌ |
| Speed | slight overhead (use `.lean()`) | fastest |
| Use | most apps | performance-critical paths, simple scripts |

---

## 4. CRUD 🛠️

```js
// Create
await User.create({ name: 'A', email: 'a@x.com', password: 'x' });
await User.insertMany([...]);

// Read
await User.find({ role: 'admin', age: { $gte: 18 } }).select('name email').sort({ createdAt: -1 }).limit(10);
await User.findOne({ email });        // first match or null
await User.findById(id);              // by _id (shortcut for findOne({_id: id}))

// Update
await User.updateOne({ _id: id }, { $set: { name: 'B' } });
await User.findByIdAndUpdate(id, { $inc: { loginCount: 1 } }, { new: true, runValidators: true });
await User.updateMany({ role: 'guest' }, { $set: { active: false } });

// Delete
await User.deleteOne({ _id: id });
await User.findByIdAndDelete(id);
```

| Operators | |
|---|---|
| Comparison | `$eq $ne $gt $gte $lt $lte $in $nin` |
| Logical | `$and $or $not $nor` |
| Elements/arrays | `$exists $type $elemMatch $size $all` |
| Update | `$set $unset $inc $push $addToSet $pull $pop $rename` |

| `find` | `findOne` | `findById` |
|---|---|---|
| returns an **array** (cursor), `[]` if none | first matching doc or `null` | `findOne({ _id })`, casts the string id |

> 💡 `.lean()` returns plain JS objects instead of Mongoose documents → **much faster** for read-only APIs.
>
> ⚠️ `findByIdAndUpdate` skips validators unless you pass `runValidators: true`, and returns the **old** doc unless `new: true`.

---

## 5. `populate` 🔗

```js
const courseSchema = new Schema({ title: String, teacher: { type: Schema.Types.ObjectId, ref: 'User' } });

await Course.find().populate('teacher', 'name email');
// teacher: ObjectId  →  teacher: { _id, name, email }
```

> ⚠️ `populate` runs **an extra query** (not a real JOIN). Populating inside loops = **N+1**. For heavy reporting use `$lookup` in aggregation, or embed.

---

## 6. Embedding vs referencing 🧱

```js
// EMBED: data lives inside the parent
{ _id: 1, title: 'Post', comments: [{ user: 'A', text: 'Nice' }] }

// REFERENCE: store the id, fetch separately
{ _id: 1, title: 'Post', author: ObjectId('...') }
```

| Embed when | Reference when |
|---|---|
| **one-to-few** (addresses, a few phone numbers) | **one-to-many / many-to-many** that grow without limit (comments, orders, logs) |
| always read together | data is read/updated **independently** |
| child doesn't make sense alone | the child is **shared** (one teacher, many courses) |
| data rarely changes | would exceed **16 MB** or grow unbounded |

> 🧠 **Rule:** "Data that is accessed together should be stored together." Design around the **queries**, not around normalisation. A hybrid is common: reference the author but embed a snapshot `{ authorId, authorName }`.

---

## 7. Indexes 📇

Without an index, MongoDB scans **every document** (`COLLSCAN`). An index is a sorted structure (**B-tree**) of field values → pointers to documents (`IXSCAN`).

```js
userSchema.index({ email: 1 }, { unique: true });          // single field, unique
orderSchema.index({ userId: 1, createdAt: -1 });            // compound
sessionSchema.index({ createdAt: 1 }, { expireAfterSeconds: 3600 }); // TTL: auto-delete after 1h
productSchema.index({ title: 'text', description: 'text' });         // text search
userSchema.index({ phone: 1 }, { unique: true, partialFilterExpression: { phone: { $exists: true } } });
```

| Index type | Use |
|---|---|
| Single field | lookups on one field |
| **Compound** | queries/sorts on several fields |
| **Unique** | no duplicates (email, order reference) |
| **TTL** | auto-expire docs (sessions, OTPs, logs) |
| Text | keyword search |
| Multikey | automatically created on array fields |
| Partial / sparse | index only some documents |
| 2dsphere | geo queries |

| ✅ Indexes help | ❌ Indexes cost |
|---|---|
| fast reads, sorts, uniqueness | **slower writes** (every insert/update updates each index) |
| | RAM and disk space |

> ⚠️ Don't index everything. Index fields used in **filters, sorts and joins** of **frequent** queries.

---

## 8. Compound indexes & the ESR rule 🧭

```js
orderSchema.index({ status: 1, createdAt: -1, amount: 1 });
```

**Prefix rule:** this index supports queries on
- ✅ `{ status }`
- ✅ `{ status, createdAt }`
- ✅ `{ status, createdAt, amount }`
- ❌ `{ createdAt }` alone, ❌ `{ amount }` alone (they skip the first field)

**ESR rule: order the fields as Equality → Sort → Range.**

```js
// Query: status = 'paid', amount > 1000, sorted by newest
Order.find({ status: 'paid', amount: { $gt: 1000 } }).sort({ createdAt: -1 });

// ✅ best index:   { status: 1, createdAt: -1, amount: 1 }
//                   Equality   Sort           Range
```

**Covered query:** all fields in the filter **and** the projection are in the index → MongoDB never reads the documents (fastest).

---

## 9. `explain()`: read the execution plan 🔬

```js
await Order.find({ status: 'paid' }).sort({ createdAt: -1 }).explain('executionStats');
```

| Look at | Good | Bad |
|---|---|---|
| `winningPlan.stage` | `IXSCAN` | `COLLSCAN` (full scan) |
| `totalDocsExamined` vs `nReturned` | close to each other | examined 1,000,000, returned 10 |
| `SORT` stage | absent (index provides order) | in-memory sort (slow, 100 MB limit) |
| `executionTimeMillis` | low | high |

---

## 10. Optimising a slow MongoDB query 🐢 → 🚀

> 🗣️ "First I find it: the **profiler** or Atlas **slow query logs**. Then I run **`explain('executionStats')`**. If it's a COLLSCAN, or docs examined is much higher than docs returned, I add a **compound index following ESR**. Then I reduce what's returned: **projection**, **`.lean()`**, **pagination** (cursor-based for deep pages), **avoid `$regex` without a prefix**, avoid N+1 `populate`, and put **`$match` first** in aggregations. If the data model is the issue, I **embed** data that's read together, or keep a precomputed/denormalised field. For read-heavy hot data, I add **Redis caching**."

| Anti-pattern | Fix |
|---|---|
| no index on filter/sort fields | compound index (ESR) |
| `find()` returning whole documents | `.select('name email')` |
| `skip(100000)` | cursor pagination `{ _id: { $gt: lastId } }` |
| `/abc/i` regex anywhere in string | text index, Atlas Search, or prefix `^abc` |
| `$where`, JS in queries | normal operators |
| huge arrays inside documents | reference instead |
| `populate` in loops | `$in` batch or `$lookup` |
| `countDocuments` on every page | cache it, or `estimatedDocumentCount` |

---

## 11. Aggregation pipeline 🏭

Documents flow through **stages**, like an assembly line. Each stage transforms the stream.

```
collection → $match → $group → $sort → $project → result
```

```js
// Total revenue per category for paid orders in 2026, top 5
await Order.aggregate([
  { $match: { status: 'paid', createdAt: { $gte: new Date('2026-01-01') } } }, // filter FIRST (uses indexes)
  { $unwind: '$items' },                                                      // one doc per array item
  { $group: {
      _id: '$items.category',
      revenue: { $sum: { $multiply: ['$items.price', '$items.qty'] } },
      orders: { $sum: 1 },
      avgPrice: { $avg: '$items.price' },
  } },
  { $sort: { revenue: -1 } },
  { $limit: 5 },
  { $project: { _id: 0, category: '$_id', revenue: 1, orders: 1 } },
]);
```

| Stage | SQL equivalent | Does |
|---|---|---|
| `$match` | `WHERE` | filter |
| `$group` | `GROUP BY` | aggregate with `$sum $avg $min $max $push $addToSet` |
| `$project` / `$addFields` | `SELECT` | shape / compute fields |
| `$sort`, `$limit`, `$skip` | `ORDER BY`, `LIMIT`, `OFFSET` | |
| **`$lookup`** | `LEFT JOIN` | join another collection |
| `$unwind` | | split an array into separate docs |
| `$facet` | | several pipelines at once (data + total count) |
| `$count` | `COUNT(*)` | |

```js
// $lookup: orders with user details
{ $lookup: { from: 'users', localField: 'userId', foreignField: '_id', as: 'user' } },
{ $unwind: '$user' },

// $facet: page of data + total in one query
{ $facet: {
    data: [{ $skip: 20 }, { $limit: 10 }],
    total: [{ $count: 'count' }],
} }
```

> 💡 Put `$match` and `$sort` **early** so they can use indexes, and `$project` away fields you don't need.

---

## 12. Atomic operations & race conditions ⚛️

A **single-document** update in MongoDB is **atomic**. Use update operators instead of read-modify-write.

```js
// ❌ RACE: two requests read stock=1, both write stock=0 → sold twice
const p = await Product.findById(id);
if (p.stock > 0) { p.stock -= 1; await p.save(); }

// ✅ ATOMIC: condition + update in one operation
const updated = await Product.findOneAndUpdate(
  { _id: id, stock: { $gt: 0 } },      // only if in stock
  { $inc: { stock: -1 } },
  { new: true }
);
if (!updated) throw new AppError('Out of stock', 409);
```

### Ways to prevent race conditions

| Technique | How |
|---|---|
| **Atomic conditional update** ⭐ | `findOneAndUpdate({ ..., condition }, { $inc })` |
| **Optimistic concurrency** | version field: update only if the version hasn't changed |
| **Unique index** | DB rejects the duplicate (duplicate key error `11000`) |
| **Transactions** | multi-document changes all-or-nothing |
| Distributed lock | Redis `SET lock NX EX` for cross-service critical sections |
| Queue | process updates for one key one at a time |

### Optimistic concurrency

```js
// Each doc has `version`. Update succeeds only if nobody else changed it.
const res = await Doc.updateOne({ _id: id, version: 5 }, { $set: { title }, $inc: { version: 1 } });
if (res.modifiedCount === 0) throw new AppError('Modified by someone else, reload', 409);

// Mongoose built in: new Schema({...}, { optimisticConcurrency: true }) uses __v on save()
```

| Optimistic | Pessimistic |
|---|---|
| assume no conflict, **check at write**, retry if conflict | **lock first**, others wait |
| great when conflicts are rare | when conflicts are frequent |

### Handling duplicate records

```js
try {
  await User.create({ email });
} catch (e) {
  if (e.code === 11000) throw new AppError('Email already exists', 409);
  throw e;
}
// Upsert: create if not exists, otherwise update (atomic)
await User.updateOne({ email }, { $setOnInsert: { email, name } }, { upsert: true });
```

> ⚠️ "Check then insert" (`if (!exists) create`) is a race. The **unique index** is the real guarantee.

---

## 13. Transactions 💳

Multi-document ACID transactions (needs a **replica set**).

```js
const session = await mongoose.startSession();
try {
  await session.withTransaction(async () => {
    await Account.updateOne({ _id: from, balance: { $gte: amt } }, { $inc: { balance: -amt } }, { session });
    await Account.updateOne({ _id: to }, { $inc: { balance: amt } }, { session });
    await Transfer.create([{ from, to, amt }], { session });
  });   // commits, or aborts and retries on transient errors
} finally {
  await session.endSession();
}
```

> 💡 Transactions are slower and hold locks. Prefer a **good schema** (embed so a change touches one document, which is already atomic) and use transactions only where truly needed: money, inventory + order.

---

## 14. Replica sets 🪞 (replication)

```
        writes
App ───────────▶ PRIMARY ──oplog──▶ SECONDARY 1
   ◀── reads ───┘          └──────▶ SECONDARY 2
```

| Concept | Meaning |
|---|---|
| Replica set | 1 **primary** (takes writes) + secondaries (copies) |
| Oplog | log of changes that secondaries replay |
| **Automatic failover** | primary dies → secondaries **elect** a new primary (seconds) |
| Read preference | `primary` (default), `secondaryPreferred` (scale reads, may be slightly stale) |
| Write concern | `w: 'majority'` → acknowledged only when most nodes have it (durable) |

Purpose: **high availability**, data redundancy, read scaling, backups. Odd number of voting members (3) to win elections.

---

## 15. Sharding 🧩

Splitting **one collection across many servers** (shards) when it's too big for one machine.

```
            ┌─────────┐
App ──────▶ │ mongos  │ (router)  ←── config servers (which chunk lives where)
            └──┬──┬──┬┘
               ▼  ▼  ▼
          Shard A  Shard B  Shard C   (each shard is itself a replica set)
          userId   userId   userId
          A–H      I–P      Q–Z
```

| Shard key choice | |
|---|---|
| ✅ **high cardinality**, even distribution, used in most queries | `userId`, hashed `_id` |
| ❌ monotonically increasing (`createdAt`, default ObjectId) with ranged sharding | all inserts hit **one** shard (hotspot) |
| ❌ low cardinality (`country`, `status`) | uneven, "jumbo" chunks |

| Ranged | Hashed |
|---|---|
| good for range queries | even writes, but range queries hit all shards |

> 🧠 **Replication = copies** (availability). **Sharding = splitting** (scale). Production clusters use both.

---

## 16. Schema validation, pagination & connection pooling

```js
// DB-level validation (works even without Mongoose)
db.createCollection('users', { validator: { $jsonSchema: {
  bsonType: 'object', required: ['email'],
  properties: { email: { bsonType: 'string', pattern: '^.+@.+$' } },
} } });

// Cursor pagination (fast at any depth)
const items = await Post.find(lastId ? { _id: { $lt: lastId } } : {}).sort({ _id: -1 }).limit(20);
const nextCursor = items.at(-1)?._id;

// Connection pool: reuse connections instead of opening one per request
mongoose.connect(process.env.MONGO_URI, { maxPoolSize: 20, serverSelectionTimeoutMS: 5000 });
```

> ⚠️ Connect **once** at startup and reuse the connection. In serverless (Lambda), cache the connection outside the handler.

---

## ✅ Key takeaways

- Design for **queries**: embed what's read together, reference what grows or is shared.
- Index filter/sort fields; compound indexes follow **Equality → Sort → Range** and the prefix rule.
- `explain('executionStats')`: want IXSCAN and docsExamined ≈ nReturned.
- Aggregation: `$match` first; `$lookup` = join; `$group` = GROUP BY.
- Race conditions → **atomic conditional updates**, unique indexes, optimistic versioning, transactions.
- Replication = availability; sharding = horizontal scale.
