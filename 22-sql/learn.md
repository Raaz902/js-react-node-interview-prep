# SQL & Database Concepts

> **In one line:** relational databases store data in **related tables**, guarantee **ACID** transactions, and are fast when **indexes match your queries**. Examples use **SQL Server** syntax.

Sample tables used below:

```
Employees(Id, Name, Salary, DeptId, ManagerId)       Departments(Id, Name)
```

---

## 1. Keys 🔑

| Key | Meaning |
|---|---|
| **Primary key** | uniquely identifies a row; **unique + not null**; one per table |
| **Foreign key** | column pointing to another table's primary key → enforces valid relationships (**referential integrity**) |
| Unique key | unique, allows one NULL (in SQL Server) |
| Composite key | primary key made of several columns |
| Candidate key | any column(s) that could be the primary key |
| Surrogate vs natural | `Id INT IDENTITY` vs a real-world value like email |

```sql
CREATE TABLE Employees (
  Id INT IDENTITY(1,1) PRIMARY KEY,
  Name NVARCHAR(100) NOT NULL,
  Salary DECIMAL(10,2),
  DeptId INT FOREIGN KEY REFERENCES Departments(Id) ON DELETE SET NULL,
  ManagerId INT NULL REFERENCES Employees(Id)
);
```

---

## 2. Joins 🔗

```
INNER JOIN       LEFT JOIN        RIGHT JOIN       FULL OUTER JOIN
   ┌─┬─┐           ┌─┬─┐            ┌─┬─┐            ┌─┬─┐
  (A│█│B)         (█│█│B)          (A│█│█)          (█│█│█)
   └─┴─┘           └─┴─┘            └─┴─┘            └─┴─┘
 only matches   all of A +       all of B +       everything,
                matches (NULLs)  matches          NULLs where no match
```

```sql
-- INNER: employees that have a department
SELECT e.Name, d.Name AS Dept
FROM Employees e
INNER JOIN Departments d ON d.Id = e.DeptId;

-- LEFT: all employees, Dept is NULL if none
SELECT e.Name, d.Name FROM Employees e LEFT JOIN Departments d ON d.Id = e.DeptId;

-- Departments with NO employees (anti-join)
SELECT d.Name FROM Departments d
LEFT JOIN Employees e ON e.DeptId = d.Id
WHERE e.Id IS NULL;

-- SELF JOIN: employee with their manager
SELECT e.Name AS Employee, m.Name AS Manager
FROM Employees e LEFT JOIN Employees m ON m.Id = e.ManagerId;

-- CROSS JOIN: every combination (A rows × B rows)
```

---

## 3. GROUP BY & HAVING 📊

```sql
SELECT DeptId, COUNT(*) AS Headcount, AVG(Salary) AS AvgSalary
FROM Employees
WHERE Salary > 20000          -- filters ROWS (before grouping)
GROUP BY DeptId
HAVING COUNT(*) > 5           -- filters GROUPS (after grouping)
ORDER BY AvgSalary DESC;
```

| `WHERE` | `HAVING` |
|---|---|
| before grouping, on rows | after grouping, on groups |
| can't use aggregates | used with aggregates (`COUNT`, `SUM`) |

**Logical order of execution** (why you can't use a SELECT alias in WHERE):

```
FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → OFFSET/TOP
```

---

## 4. Subqueries & CTEs 🧱

```sql
-- Subquery: employees earning above the company average
SELECT Name, Salary FROM Employees
WHERE Salary > (SELECT AVG(Salary) FROM Employees);

-- Correlated subquery: above THEIR department's average (runs per row)
SELECT e.Name FROM Employees e
WHERE e.Salary > (SELECT AVG(Salary) FROM Employees WHERE DeptId = e.DeptId);

-- EXISTS: usually efficient for "has any"
SELECT d.Name FROM Departments d
WHERE EXISTS (SELECT 1 FROM Employees e WHERE e.DeptId = d.Id);
```

**CTE (Common Table Expression)**: a named temporary result, readable and reusable within one query.

```sql
WITH DeptAvg AS (
  SELECT DeptId, AVG(Salary) AS AvgSal FROM Employees GROUP BY DeptId
)
SELECT e.Name, e.Salary, da.AvgSal
FROM Employees e JOIN DeptAvg da ON da.DeptId = e.DeptId
WHERE e.Salary > da.AvgSal;

-- Recursive CTE: the org chart under manager 1
WITH Org AS (
  SELECT Id, Name, ManagerId, 0 AS Level FROM Employees WHERE Id = 1
  UNION ALL
  SELECT e.Id, e.Name, e.ManagerId, o.Level + 1
  FROM Employees e JOIN Org o ON e.ManagerId = o.Id
)
SELECT * FROM Org;
```

---

## 5. Window functions 🪟

Like `GROUP BY`, but **rows are kept**. Each row gets a value computed over a "window" of related rows.

```sql
SELECT Name, DeptId, Salary,
  ROW_NUMBER() OVER (PARTITION BY DeptId ORDER BY Salary DESC) AS RowNum,
  RANK()       OVER (PARTITION BY DeptId ORDER BY Salary DESC) AS Rnk,
  DENSE_RANK() OVER (PARTITION BY DeptId ORDER BY Salary DESC) AS DenseRnk,
  SUM(Salary)  OVER (PARTITION BY DeptId) AS DeptTotal,
  SUM(Salary)  OVER (ORDER BY Id ROWS UNBOUNDED PRECEDING) AS RunningTotal,
  LAG(Salary)  OVER (ORDER BY Id) AS PrevSalary
FROM Employees;
```

### ROW_NUMBER vs RANK vs DENSE_RANK

| Salary | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|
| 900 | 1 | 1 | 1 |
| 800 | 2 | 2 | 2 |
| 800 | 3 | **2** | **2** |
| 700 | 4 | **4** (skips 3) | **3** (no gap) |

- `ROW_NUMBER`: always unique (ties broken arbitrarily). Use for pagination, deduplication.
- `RANK`: ties share a rank, then **gaps**.
- `DENSE_RANK`: ties share a rank, **no gaps** → use for "Nth highest".

---

## 6. Second-highest & Nth-highest salary 🥈 (very common)

```sql
-- 2nd highest: simple
SELECT MAX(Salary) FROM Employees WHERE Salary < (SELECT MAX(Salary) FROM Employees);

-- Nth highest (handles ties): DENSE_RANK ⭐
WITH Ranked AS (
  SELECT Salary, DENSE_RANK() OVER (ORDER BY Salary DESC) AS Rnk FROM Employees
)
SELECT DISTINCT Salary FROM Ranked WHERE Rnk = 3;   -- N = 3

-- Nth highest with OFFSET/FETCH
SELECT DISTINCT Salary FROM Employees
ORDER BY Salary DESC
OFFSET 2 ROWS FETCH NEXT 1 ROWS ONLY;               -- skip N-1

-- Highest salary IN EACH department
WITH R AS (
  SELECT *, DENSE_RANK() OVER (PARTITION BY DeptId ORDER BY Salary DESC) AS Rnk FROM Employees
)
SELECT * FROM R WHERE Rnk = 1;

-- Find duplicates
SELECT Email, COUNT(*) FROM Users GROUP BY Email HAVING COUNT(*) > 1;

-- Delete duplicates, keep one
WITH D AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY Email ORDER BY Id) AS rn FROM Users)
DELETE FROM D WHERE rn > 1;
```

---

## 7. Indexes: clustered vs non-clustered 📇

An index is a **B-tree** that lets the DB find rows without scanning the whole table.

| | Clustered | Non-clustered |
|---|---|---|
| What it is | **the table itself**, physically sorted by the key | a **separate** structure: key + pointer to the row |
| How many | **one** per table | many (up to 999) |
| Default | the PRIMARY KEY | |
| Analogy | a dictionary (the words ARE in order) | the index at the back of a book |

```sql
CREATE NONCLUSTERED INDEX IX_Orders_Customer_Date
ON Orders (CustomerId, OrderDate DESC)
INCLUDE (TotalAmount);           -- covering index: query never touches the table

CREATE UNIQUE INDEX UX_Users_Email ON Users(Email);
CREATE INDEX IX_Active ON Users(Email) WHERE IsActive = 1;   -- filtered index
```

| Term | Meaning |
|---|---|
| **Covering index** | contains every column the query needs → no **key lookup** |
| Composite index | several columns; **leftmost prefix** rule: `(A, B)` helps `WHERE A` and `WHERE A AND B`, not `WHERE B` |
| **Index seek** ✅ | jumps straight to rows |
| **Index / table scan** ❌ | reads everything |
| **Key lookup** | found in non-clustered index, then fetches the rest from the clustered index (costly in loops) |

**Indexes don't help (non-SARGable queries):**

```sql
WHERE YEAR(OrderDate) = 2026          -- ❌ function on the column
WHERE OrderDate >= '2026-01-01' AND OrderDate < '2027-01-01'  -- ✅

WHERE Name LIKE '%raj'                -- ❌ leading wildcard
WHERE Name LIKE 'raj%'                -- ✅
WHERE CAST(Phone AS INT) = 98...      -- ❌ implicit/explicit conversion
```

> Trade-off: indexes speed up reads but **slow down INSERT/UPDATE/DELETE** and use space.

---

## 8. Normalisation 🧹

Organise tables to **remove duplicate data** and update anomalies.

| Form | Rule | Violation example |
|---|---|---|
| **1NF** | atomic values, no repeating groups | `Phones = '98.., 97..'` in one column |
| **2NF** | 1NF + every non-key column depends on the **whole** key | in `(OrderId, ProductId) → ProductName`, the name depends only on ProductId |
| **3NF** | 2NF + no column depends on another **non-key** column | `Employees(DeptId, DeptName)`: DeptName depends on DeptId |
| BCNF | stricter 3NF | |

**Denormalisation:** intentionally duplicating data (e.g. storing `TotalAmount`) for **read speed**: reporting, dashboards. Trade-off: must keep copies in sync.

---

## 9. Transactions & ACID 💳

```sql
BEGIN TRY
  BEGIN TRANSACTION;
    UPDATE Accounts SET Balance = Balance - 500 WHERE Id = 1 AND Balance >= 500;
    IF @@ROWCOUNT = 0 THROW 50001, 'Insufficient funds', 1;
    UPDATE Accounts SET Balance = Balance + 500 WHERE Id = 2;
  COMMIT;
END TRY
BEGIN CATCH
  IF @@TRANCOUNT > 0 ROLLBACK;
  THROW;
END CATCH;
```

| ACID | Meaning | Example |
|---|---|---|
| **Atomicity** | all or nothing | debit and credit both happen, or neither |
| **Consistency** | rules/constraints always hold | balance never negative, FKs valid |
| **Isolation** | concurrent transactions don't see each other's half-done work | |
| **Durability** | committed = survives a crash | written to the transaction log |

---

## 10. Isolation levels & concurrency problems 🔒

| Problem | What happens |
|---|---|
| **Dirty read** | reading data another transaction hasn't committed (may roll back) |
| **Non-repeatable read** | same row read twice gives different values (someone updated it) |
| **Phantom read** | same query twice returns **new rows** (someone inserted) |
| **Lost update** | two transactions read-modify-write; one overwrites the other |

| Level | Dirty | Non-repeatable | Phantom | Notes |
|---|---|---|---|---|
| READ UNCOMMITTED (`NOLOCK`) | ❌ possible | possible | possible | fastest, unsafe |
| **READ COMMITTED** (SQL Server default) | ✅ prevented | possible | possible | |
| REPEATABLE READ | ✅ | ✅ | possible | |
| SERIALIZABLE | ✅ | ✅ | ✅ | safest, most blocking |
| SNAPSHOT | ✅ | ✅ | ✅ | uses row versions (tempdb), readers don't block writers |

```sql
SET TRANSACTION ISOLATION LEVEL SNAPSHOT;
-- Prevent lost updates: lock the row while reading it
SELECT Stock FROM Products WITH (UPDLOCK, ROWLOCK) WHERE Id = 5;
-- or do it atomically
UPDATE Products SET Stock = Stock - 1 WHERE Id = 5 AND Stock > 0;
```

> ⚠️ `WITH (NOLOCK)` is common in legacy SQL Server code but can return dirty, duplicated or missing rows. Mention **RCSI / SNAPSHOT** as the better fix for read/write blocking.

---

## 11. Deadlocks 💀

Two transactions each hold a lock the other needs:

```
T1: locks Orders   → wants Customers
T2: locks Customers → wants Orders       → SQL Server kills one (the "victim", error 1205)
```

| Prevention |
|---|
| access tables in the **same order** everywhere |
| keep transactions **short**; no user input or API calls inside them |
| proper indexes (fewer rows locked, fewer scans) |
| use SNAPSHOT / RCSI for reads |
| **retry** the victim transaction in application code |

Find them: SQL Server **Extended Events** `system_health` session (deadlock graph).

---

## 12. Stored procedures, views & functions 📜

```sql
CREATE PROCEDURE dbo.GetOrdersByCustomer
  @CustomerId INT, @Page INT = 1, @PageSize INT = 20
AS
BEGIN
  SET NOCOUNT ON;
  SELECT Id, OrderDate, TotalAmount
  FROM Orders WHERE CustomerId = @CustomerId
  ORDER BY OrderDate DESC
  OFFSET (@Page - 1) * @PageSize ROWS FETCH NEXT @PageSize ROWS ONLY;
END;

EXEC dbo.GetOrdersByCustomer @CustomerId = 7, @Page = 2;
```

| | Stored procedure | Function | View |
|---|---|---|---|
| Returns | result sets, output params | a value or table | a virtual table |
| Can modify data | ✅ | ❌ | (through simple views) |
| Use in SELECT | ❌ | ✅ | ✅ |
| Benefits | cached plan, security (grant EXEC only), less network traffic | reusable logic | simplify complex queries, hide columns |

Calling from Node (`mssql` package), **parameterised**:

```js
const result = await pool.request()
  .input('CustomerId', sql.Int, customerId)
  .execute('dbo.GetOrdersByCustomer');
```

> ⚠️ **Parameter sniffing:** a cached plan built for one parameter value can be terrible for another. Fixes: `OPTION (RECOMPILE)`, `OPTIMIZE FOR`, better indexes.

---

## 13. Query execution plans & optimisation 🔬

**Read the plan:** SSMS → "Include Actual Execution Plan" (Ctrl+M), and `SET STATISTICS IO, TIME ON;`.

| Look for | Means |
|---|---|
| **Table/Clustered Index Scan** on a big table | missing or unusable index |
| **Key Lookup** with many rows | make the index **covering** (`INCLUDE`) |
| Estimated vs actual rows very different | stale **statistics** → `UPDATE STATISTICS` |
| Sort / Hash Match with spills to tempdb | memory pressure, missing index for ORDER BY / JOIN |
| Thick arrows | lots of rows moving between operators |
| High **logical reads** (STATISTICS IO) | the real cost indicator |

> 🗣️ **How I optimise a slow SQL Server query:** "I look at the actual execution plan and logical reads. Usually it's a scan or key lookup, so I add or adjust a **covering index**, and make predicates **SARGable** (no functions on columns, no leading wildcards). I select only needed columns instead of `SELECT *`, filter early, replace cursors and row-by-row loops with **set-based** queries, check for **parameter sniffing** and stale statistics, and paginate with OFFSET/FETCH or keyset pagination. Then I compare logical reads before and after."

---

## 14. Connection pooling 🏊

Opening a DB connection is **expensive** (TCP + TLS + auth). A pool keeps connections open and **reuses** them.

```js
const sql = require('mssql');
const pool = new sql.ConnectionPool({
  server: process.env.DB_HOST, database: 'App', user: '...', password: process.env.DB_PASS,
  pool: { max: 10, min: 0, idleTimeoutMillis: 30000 },
  options: { encrypt: true },
});
const poolConnect = pool.connect();   // ONCE at startup, reuse everywhere
```

| Pool too small | Pool too big |
|---|---|
| requests queue waiting for a connection | overloads the DB; (instances × pool size) can exceed DB max connections |

---

## 15. SQL vs NoSQL: choosing 🤔

| Choose **SQL** when | Choose **NoSQL (MongoDB)** when |
|---|---|
| data is relational with many joins | data is document-shaped / nested |
| strong consistency, multi-row transactions (payments, accounting) | schema changes often |
| complex reporting, ad-hoc queries | very high write volume, horizontal scale |
| well-defined, stable schema | flexible attributes per record (product catalog) |

> 🗣️ "It depends on access patterns, consistency needs and scale. For an exam platform, I'd keep payments, enrolments and results in SQL for ACID guarantees, and could put flexible content like question banks or activity logs in a document store."

---

## ✅ Key takeaways

- INNER = matches only; LEFT = all left rows. Anti-join = LEFT JOIN … WHERE right IS NULL.
- WHERE filters rows, HAVING filters groups.
- Nth highest → **DENSE_RANK**. Per-group top → `PARTITION BY`.
- One clustered index (the table), many non-clustered; covering indexes avoid key lookups.
- Keep predicates **SARGable**. Read the actual execution plan.
- ACID; READ COMMITTED is the default; deadlocks → same order, short transactions, retry.
