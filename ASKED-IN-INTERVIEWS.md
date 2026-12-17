# Real Interview Questions

> Every question here was **actually asked** in an interview.
> This is a living doc: it grows as new questions come up.
> Questions are ordered so each one only builds on the ones above it.

## Contents

| # | Question | Topic | Builds on |
|---|---|---|---|
| Q1 | [call, apply and bind](#q1-call-apply-and-bind) | JavaScript | none |
| Q2 | [Classes, static methods and prototypes (Fruits)](#q2-classes-static-methods-and-prototypes-fruits) | JavaScript | Q1 |
| Q3 | [Arrow functions vs regular functions](#q3-arrow-functions-vs-regular-functions) | JavaScript | Q1, Q2 |
| Q4 | [Pure functions](#q4-pure-functions) | JavaScript | none |
| Q5 | [SOLID principles](#q5-solid-principles) | Design | Q2 |
| Q6 | [Dependency injection](#q6-dependency-injection) | Design | Q5 |
| Q7 | [TypeScript: Record and Omit](#q7-typescript-record-and-omit) | TypeScript | Q5 |
| Q8 | [Calling a child component's method from the parent](#q8-calling-a-child-components-method-from-the-parent) | React | none |
| Q9 | [Lazy loading in React](#q9-lazy-loading-in-react) | React | none |
| Q10 | [Hydration in React](#q10-hydration-in-react) | React | Q9 (Suspense) |
| Q11 | [Claude Code: modes](#q11-claude-code-modes) | AI tools | none |
| Q12 | [Claude Code: skills and spec files](#q12-claude-code-skills-and-spec-files) | AI tools | Q11 |
| Q13 | [Keeping a team aligned with AI-assisted development](#q13-keeping-a-team-aligned-with-ai-assisted-development) | AI tools | Q11, Q12 |
| Q14 | [How you use Claude Code (your approach)](#q14-how-you-use-claude-code-your-approach) | AI tools | Q11–Q13 |

---

## Q1. call, apply and bind

<details class="q">
<summary>Show answer</summary>

**Short answer**

All three let you choose what `this` is inside a function.

- `call`: runs the function **now**, arguments passed one by one.
- `apply`: runs the function **now**, arguments passed as an **array**.
- `bind`: does **not** run it. It returns a **new function** with `this` fixed, to call later.

**First: what is `this`?**

`this` is the object that calls the function: whatever is **before the dot**.

```js
const user = {
  name: 'Raaz',
  greet: function (greeting) { return greeting + ', ' + this.name; },
};

user.greet('Hi');           // 'Hi, Raaz'  → this = user

const greet = user.greet;   // copied without the object
greet('Hi');                // ❌ this is undefined (strict mode) → error
```

`this` gets lost in callbacks and timers. `call`, `apply` and `bind` fix that.

**Example**

```js
const admin = { name: 'Admin' };

user.greet.call(admin, 'Hello');     // 'Hello, Admin'
user.greet.apply(admin, ['Hello']);  // 'Hello, Admin'

const greetAdmin = user.greet.bind(admin);
greetAdmin('Hey');                   // 'Hey, Admin'

setTimeout(user.greet.bind(user, 'Hi'), 1000);  // keeps this = user
```

| | Runs immediately? | Arguments | Returns |
|---|---|---|---|
| `call` | yes | `a, b` | the result |
| `apply` | yes | `[a, b]` | the result |
| `bind` | no | `a, b` (can pre-fill) | a new function |

**Common uses**

- Keep `this` in callbacks: `setTimeout(this.tick.bind(this), 1000)`.
- Borrow a method: `Array.prototype.slice.call(arguments)`.
- Pre-fill arguments: `const double = multiply.bind(null, 2)`.

**Follow-ups**

- **What if you bind twice?** The first `bind` wins. A bound function's `this` can't be changed again.
- **Is `apply` still needed?** Rarely. `Math.max.apply(null, arr)` is now `Math.max(...arr)`.
- **How does `call` work inside?** It temporarily puts the function on the object, calls it with a dot, then removes it:

```js
Function.prototype.myCall = function (ctx, ...args) {
  ctx = ctx ?? globalThis;
  const key = Symbol();
  ctx[key] = this;            // this = the function
  const result = ctx[key](...args);
  delete ctx[key];
  return result;
};
```

More: [02-this-call-apply-bind/learn.md](02-this-call-apply-bind/learn.md)

</details>

---

## Q2. Classes, static methods and prototypes (Fruits)

<details class="q">
<summary>Show answer</summary>

**The question:** Create a `Fruits` class with `getTaste` and `getColor`. Make one static. Call them correctly. Then call a function without creating an object.

**Short answer**

- `getColor` is an **instance** method: it needs one fruit's data (`this.color`). Call it on an object: `apple.getColor()`.
- `getTaste` is **static**: it's a general lookup. Call it on the class: `Fruits.getTaste('lemon')`.
- Instance methods are stored once on `Fruits.prototype` and shared. Static methods are stored on `Fruits` itself.

**Code**

```js
class Fruits {
  constructor(name, color) {
    this.name = name;
    this.color = color;
  }

  getColor() {                      // instance method
    return `${this.name} is ${this.color}`;
  }

  static getTaste(name) {           // static method
    const tastes = { apple: 'sweet', lemon: 'sour' };
    return tastes[name.toLowerCase()] ?? 'unknown';
  }
}

const apple = new Fruits('Apple', 'red');
apple.getColor();          // 'Apple is red'
Fruits.getTaste('Lemon');  // 'sour'

apple.getTaste('Lemon');   // ❌ TypeError: not a function
Fruits.getColor();         // ❌ TypeError: not a function
```

**What is a prototype?**

Every object has a hidden link to another object, its **prototype**. If a property isn't on the object, JavaScript looks it up on the prototype, then on that one's prototype, and so on (the **prototype chain**).

```
apple { name, color }  →  Fruits.prototype { getColor }  →  Object.prototype { toString }  →  null
```

So `apple.getColor()` works even though `getColor` isn't inside `apple`. All fruits share that one copy.

**Same thing without `class` syntax**

```js
function Fruits(name, color) {
  this.name = name;
  this.color = color;
}

Fruits.prototype.getColor = function () {    // instance method → on the prototype
  return `${this.name} is ${this.color}`;
};

Fruits.getTaste = function (name) { /* ... */ };  // static → on the function itself
```

`class` is just a nicer way to write this.

**Calling without creating an object**

```js
Fruits.getTaste('apple');                                            // 1. static method
Fruits.prototype.getColor.call({ name: 'Banana', color: 'yellow' }); // 2. borrow with call → 'Banana is yellow'
```

**Follow-ups**

- **Can you call a class without `new`?** No: `TypeError: Class constructor Fruits cannot be invoked without 'new'`.
- **Are static methods inherited?** Yes. `class Citrus extends Fruits {}` → `Citrus.getTaste()` works.
- **When should a method be static?** When it doesn't use `this` (helpers, factories like `User.fromJSON()`).
- **`prototype` vs `__proto__`?** `Fruits.prototype` is what new objects link to; `apple.__proto__` is the link itself. They point to the same object.

More: [03-prototypes/learn.md](03-prototypes/learn.md)

</details>

---

## Q3. Arrow functions vs regular functions

<details class="q">
<summary>Show answer</summary>

**Short answer**

The main difference is `this`. A regular function gets `this` from **how it's called**. An arrow function has **no `this` of its own**: it uses `this` from where it was written, and `call`/`apply`/`bind` can't change it.

| | Regular function | Arrow function |
|---|---|---|
| `this` | set by the call | taken from the outer scope |
| `call` / `apply` / `bind` change `this` | yes | no |
| `arguments` object | yes | no (use `...args`) |
| Can use `new` | yes | no |
| Has `prototype` | yes | no |
| Hoisted | yes (declarations) | no (it's a `const`) |
| Implicit return | no | yes: `x => x * 2` |

**Example**

```js
const user = {
  name: 'Raaz',
  regular() { return this.name; },  // 'Raaz'
  arrow: () => this.name,           // undefined: this is not user

  later() {
    setTimeout(function () { console.log(this.name); }, 0);  // undefined
    setTimeout(() => console.log(this.name), 0);             // 'Raaz'
  },
};
```

**When to use which**

- Arrow: callbacks (`map`, `then`, `setTimeout`), React handlers.
- Regular: object methods, constructors, anything that needs its own `this`.

**Follow-ups**

- **Output of `const o = { a: 10, f: () => this.a }; o.f()`?** `undefined`.
- **Returning an object from an arrow?** Wrap it: `() => ({ id: 1 })`.

More: [02-this-call-apply-bind/learn.md](02-this-call-apply-bind/learn.md)

</details>

---

## Q4. Pure functions

<details class="q">
<summary>Show answer</summary>

**Short answer**

A pure function:

1. Always returns the **same output for the same input**.
2. Has **no side effects**: it doesn't change anything outside itself.

**Example**

```js
// Pure
const add = (a, b) => a + b;
const addItem = (cart, item) => [...cart, item];   // returns a new array

// Impure
let total = 0;
const addToTotal = (x) => (total += x);            // changes outside state
const addItemBad = (cart, item) => cart.push(item); // mutates the argument
const now = () => Date.now();                      // different every time
```

Side effects include: changing globals or arguments, API/DB calls, `console.log`, DOM updates, timers.

**Follow-up: an API call that always returns 100. Is it pure?**

**No.**

- The network request **is** a side effect (the server receives it, logs it, may rate-limit it).
- The result depends on an **outside server**, not on the inputs. "Always 100" isn't guaranteed.
- It can **fail** (network error), and it returns a new Promise each time.

To keep logic pure, do the API call outside and pass the value in:

```js
const calculateTotal = (price, qty) => price * qty;   // pure

async function checkout(qty) {
  const price = await getPrice();                     // side effect here
  return calculateTotal(price, qty);
}
```

**Why it matters:** pure functions are easy to test, can be cached (memoized), and React reducers and render functions must be pure.

**Follow-ups**

- **Pure vs idempotent?** Idempotent means repeating it gives the same end state (like HTTP `GET`), but it can still have side effects. Pure means no side effects at all.
- **Is `console.log` impure?** Strictly, yes.

More: [05-functional/learn.md](05-functional/learn.md)

</details>

---

## Q5. SOLID principles

<details class="q">
<summary>Show answer</summary>

**Short answer**

SOLID is five design principles that keep code easy to change, test and extend.

| | Principle | Meaning |
|---|---|---|
| S | Single Responsibility | a class should have one job (one reason to change) |
| O | Open/Closed | add new behaviour by adding code, not editing working code |
| L | Liskov Substitution | a child class must work anywhere its parent works |
| I | Interface Segregation | many small interfaces, not one big one |
| D | Dependency Inversion | depend on abstractions, not concrete classes |

**Basics you need first**

- **Abstraction:** hide *how* something works and show only *what* it does. `gateway.charge(500)` hides all the payment provider's details.
- **Interface:** the list of methods a class promises to have. TypeScript checks it; plain JS just trusts that the method exists ("duck typing").

```ts
interface PaymentGateway {
  charge(amount: number): Promise<string>;
}
```

- **Coupling:** how much one piece depends on another (want low). **Cohesion:** how focused one piece is (want high).

---

**S: Single Responsibility**

```js
// ❌ one class does validation, database, email
class UserService {
  register(data) { validate(data); db.insert(data); smtp.send(data.email); }
}

// ✅ split by job; UserService only coordinates
class UserValidator  { validate(data) {} }
class UserRepository { create(user) {} }
class EmailService   { sendWelcome(email) {} }
```

You already do this with routes → controllers → services → repositories.

**O: Open/Closed**

```js
// ❌ every new provider means editing this function
function pay(method, amount) {
  if (method === 'razorpay') { /* ... */ }
  else if (method === 'stripe') { /* ... */ }
}

// ✅ add a provider by adding a class, no edits to pay()
const gateways = { razorpay: new RazorpayGateway(), stripe: new StripeGateway() };
const pay = (method, amount) => gateways[method].charge(amount);
```

**L: Liskov Substitution**

```js
// ❌ Penguin breaks the promise "every Bird can fly"
class Bird { fly() {} }
class Penguin extends Bird { fly() { throw new Error("Can't fly"); } }

// ✅ only birds that fly get fly()
class Bird { eat() {} }
class FlyingBird extends Bird { fly() {} }
class Penguin extends Bird { swim() {} }
```

Warning sign: a child method that throws "not supported".

**I: Interface Segregation**

```ts
// ❌ UPI is forced to implement subscriptions it doesn't support
interface PaymentGateway { charge(): void; refund(): void; createSubscription(): void; }

// ✅ small interfaces; implement only what you support
interface Chargeable { charge(): void; }
interface Refundable { refund(): void; }
class UpiGateway implements Chargeable, Refundable {}
```

**D: Dependency Inversion**

```js
// ❌ business logic tied to Razorpay and MySQL
class OrderService {
  placeOrder(order) { razorpay.charge(order.amount); mysql.insert(order); }
}

// ✅ depends on abstractions passed in from outside
class OrderService {
  constructor({ paymentGateway, orderRepo }) {
    this.paymentGateway = paymentGateway;
    this.orderRepo = orderRepo;
  }
  async placeOrder(order) {
    await this.paymentGateway.charge(order.amount);
    return this.orderRepo.save(order);
  }
}
```

Now you can switch providers or pass fakes in tests without touching `OrderService`.

**Project example to mention:** in Insight IAS, the order service only calls `paymentGateway.charge()`, so the payment provider can change without touching order logic. *(Adjust to what you actually built.)*

**Follow-ups**

- **Most useful day to day?** S and D: clean layers and injected dependencies make code testable.
- **Can SOLID be overused?** Yes. Too many tiny classes make simple code hard to read. Apply it where change is likely.
- **Composition or inheritance?** Prefer composition; deep inheritance often breaks Liskov.

More: [25-testing-quality/learn.md](25-testing-quality/learn.md), section 8

</details>

---

## Q6. Dependency injection

<details class="q">
<summary>Show answer</summary>

**Short answer**

Dependency injection means a class **receives** its dependencies from outside instead of **creating** them itself. This makes code easy to swap and easy to test. It's how you apply the "D" in SOLID.

**Example**

```js
// ❌ creates its own dependencies: can't test without a real DB and email server
class UserService {
  async register(data) {
    const user = await new MongoUserRepo().create(data);
    await new SendGridMailer().send(user.email, 'Welcome');
  }
}

// ✅ dependencies are passed in
class UserService {
  constructor({ userRepo, mailer }) {
    this.userRepo = userRepo;
    this.mailer = mailer;
  }
  async register(data) {
    const user = await this.userRepo.create(data);
    await this.mailer.send(user.email, 'Welcome');
    return user;
  }
}

// production
new UserService({ userRepo: new MongoUserRepo(), mailer: new SesMailer() });

// unit test
const mailer = { send: jest.fn() };
new UserService({ userRepo: { create: async (d) => d }, mailer });
```

**Ways to inject**

- **Constructor** (most common): `new UserService({ repo })`
- **Function parameter:** `createUser(data, { repo })`
- **Setter:** `service.setMailer(m)` (rare)

**Follow-ups**

- **What is a DI container?** A library that creates and wires dependencies for you (NestJS, Angular, InversifyJS).
- **Is there DI in React?** Yes. Context and props pass dependencies in instead of importing them.
- **Is `require('./db')` inside a service DI?** No, that's a hard-wired dependency.

More: [25-testing-quality/learn.md](25-testing-quality/learn.md), section 9

</details>

---

## Q7. TypeScript: Record and Omit

<details class="q">
<summary>Show answer</summary>

**Short answer**

Both are built-in utility types that create new types from existing ones.

- `Record<Keys, Value>` builds an object type: these keys, each with this value type.
- `Omit<Type, Keys>` copies a type **without** some keys.

**Record**

```ts
type Role = 'admin' | 'teacher' | 'student';

const permissions: Record<Role, string[]> = {
  admin:   ['read', 'write', 'delete'],
  teacher: ['read', 'write'],
  student: ['read'],
};
// Missing a role, or adding an unknown one → compile error

const scores: Record<string, number> = { math: 90, english: 85 };
```

**Omit**

```ts
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

type PublicUser = Omit<User, 'password'>;       // id, name, email
type NewUser    = Omit<User, 'id'>;             // name, email, password
type Preview    = Omit<User, 'email' | 'password'>;
```

**Related utility types**

| Type | Does |
|---|---|
| `Pick<User, 'id' \| 'name'>` | keep only these keys |
| `Partial<User>` | make all keys optional |
| `Readonly<User>` | make all keys read-only |

Combined example: `Partial<Omit<User, 'id'>>` for an update payload.

**Follow-ups**

- **How are they built?** `Record<K, T> = { [P in K]: T }` and `Omit<T, K> = Pick<T, Exclude<keyof T, K>>`.
- **Omit vs Pick?** Omit removes keys; Pick keeps only listed keys. Pick is safer for API responses: a new secret field won't leak.
- **Gotcha:** `Omit` doesn't error on a misspelled key, and types don't remove data at runtime; you must still strip `password` in code.

More: [20-typescript/learn.md](20-typescript/learn.md), section 8

</details>

---

## Q8. Calling a child component's method from the parent

<details class="q">
<summary>Show answer</summary>

**Short answer**

- **Preferred:** control the child with props (lift state up), because React is declarative.
- **When you need a command** (focus, reset, play, scroll): use a ref.
  - The parent creates `useRef`.
  - The child uses `forwardRef` + `useImperativeHandle` to expose specific methods.
  - The parent calls `ref.current.method()`.

**Example**

```jsx
import { forwardRef, useImperativeHandle, useRef, useState } from 'react';

const Counter = forwardRef(function Counter(props, ref) {
  const [count, setCount] = useState(0);

  useImperativeHandle(ref, () => ({
    reset() { setCount(0); },
    increment() { setCount(c => c + 1); },
  }), []);

  return <p>Count: {count}</p>;
});

function Parent() {
  const counterRef = useRef(null);
  return (
    <>
      <Counter ref={counterRef} />
      <button onClick={() => counterRef.current.increment()}>+1</button>
      <button onClick={() => counterRef.current.reset()}>Reset</button>
    </>
  );
}
```

In **React 19**, `ref` is a normal prop, so `forwardRef` isn't needed. For a **class** child component, a ref gives you the instance directly: `ref.current.method()`.

**Communication summary**

| Direction | Use |
|---|---|
| Parent → child (data) | props |
| Child → parent | callback props: `onChange={handleChange}` |
| Parent → child (command) | ref + `useImperativeHandle` |
| Between siblings | lift state to the parent, or Context |

**Follow-ups**

- **Why not pass the ref straight to the DOM element?** That exposes the whole DOM node. `useImperativeHandle` exposes only what you choose.
- **Gotcha:** `ref.current` is `null` until the child mounts. Call it in event handlers or effects.

More: [16-react-advanced/learn.md](16-react-advanced/learn.md), section 11

</details>

---

## Q9. Lazy loading in React

<details class="q">
<summary>Show answer</summary>

**Short answer**

Lazy loading means loading a component's code **only when it's needed**, instead of in the first bundle. This makes the first page load faster.

In React you use:
- `React.lazy()` with a dynamic `import()` to load the component.
- `<Suspense>` to show a fallback (like a spinner) while it loads.

The bundler (Vite/webpack) automatically puts that component in a **separate file (chunk)**.

**Syntax**

```jsx
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./Dashboard'));   // must be a default export

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Dashboard />
    </Suspense>
  );
}
```

**Implementation 1: per route (most common)**

```jsx
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Home    = lazy(() => import('./pages/Home'));
const Courses = lazy(() => import('./pages/Courses'));
const Admin   = lazy(() => import('./pages/Admin'));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Spinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
```

A student never downloads the Admin code unless they open `/admin`.

**Implementation 2: on demand (load when the user clicks)**

```jsx
const ReportModal = lazy(() => import('./ReportModal'));

function Page() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Show report</button>
      {open && (
        <Suspense fallback={<Spinner />}>
          <ReportModal onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
```

The modal's code downloads only on the first click.

**Named exports**

`lazy` expects a default export. For a named export:

```jsx
const BarChart = lazy(() =>
  import('./Charts').then((module) => ({ default: module.BarChart }))
);
```

**Handling load errors**

If the chunk fails to download (network issue), the error goes to the nearest **Error Boundary** (here, from the `react-error-boundary` package):

```jsx
<ErrorBoundary fallback={<p>Couldn't load. Please refresh.</p>}>
  <Suspense fallback={<Spinner />}>
    <Dashboard />
  </Suspense>
</ErrorBoundary>
```

**How it works**

1. `import('./Dashboard')` returns a Promise; the bundler makes `Dashboard` a separate chunk.
2. On first render, the lazy component isn't loaded yet, so React shows the nearest `<Suspense>` fallback.
3. When the chunk arrives, React renders the real component. Later renders use the cached module.

**Follow-ups**

- **Where should you declare `lazy`?** At the top level of the file, never inside a component, or it reloads and loses state on every render.
- **When not to lazy-load?** Small components, and anything visible on first load (above the fold). Splitting them adds extra requests.
- **Can you preload?** Yes. Call the import early, e.g. `onMouseEnter={() => import('./Dashboard')}`.
- **Next.js?** Use `dynamic(() => import('./Chart'), { ssr: false })`.
- **Lazy-loading images?** Use `<img loading="lazy">`, which is built into the browser.

More: [16-react-advanced/learn.md](16-react-advanced/learn.md), sections 6 and 11

</details>

---

## Q10. Hydration in React

<details class="q">
<summary>Show answer</summary>

**Short answer**

With server-side rendering (SSR), the server sends ready-made HTML, so the page shows quickly but isn't interactive yet. **Hydration** is when React loads in the browser, matches its components to that HTML, and attaches event handlers and state, without rebuilding the DOM.

```
Server: render <App/> → HTML  →  Browser shows it (visible, not clickable)
Browser: JS loads → hydrateRoot() → events attached (interactive)
```

```js
// Client-side rendering: build the DOM from scratch
createRoot(document.getElementById('root')).render(<App />);

// SSR: reuse the server HTML
hydrateRoot(document.getElementById('root'), <App />);
```

**Hydration mismatch**

If the server HTML differs from the first browser render, React warns.

| Cause | Fix |
|---|---|
| `Date.now()`, `Math.random()` during render | set them in `useEffect`, or pass them from the server |
| `window`, `localStorage` during render | read them in `useEffect` |
| invalid HTML (`<div>` inside `<p>`) | fix the markup |

**Follow-ups**

- **Why SSR + hydration instead of plain CSR?** A faster first paint and better SEO. The cost: the page looks ready before it's interactive.
- **Selective hydration (React 18):** with `<Suspense>`, parts of the page hydrate separately, and the part the user clicks goes first.
- **Server Components:** they run only on the server, send no JS and need no hydration. Only `'use client'` components hydrate.

More: [16-react-advanced/learn.md](16-react-advanced/learn.md), section 10

</details>

---

## Q11. Claude Code: modes

<details class="q">
<summary>Show answer</summary>

**Short answer**

Claude Code is Anthropic's coding agent: it reads the codebase, edits files and runs commands. Its **permission modes** control how much it can do without asking. Press **Shift+Tab** to switch.

| Mode | Behaviour | Use it for |
|---|---|---|
| Default | asks before editing files or running commands | normal work |
| Accept edits | edits files without asking; still asks for risky commands | when the plan is approved |
| Plan mode | read-only: explores and proposes a plan, no changes | any non-trivial task (start here) |
| Auto | a safety check decides which actions can run without asking | long tasks |
| Bypass permissions | never asks (`--dangerously-skip-permissions`) | only inside a sandbox/container |

```bash
claude --permission-mode plan   # start in plan mode
claude -p "fix lint errors"     # headless: run once, print result (scripts, CI)
```

It also runs in VS Code/JetBrains, a desktop app and the web.

**Follow-ups**

- **Why plan mode first?** Fixing a plan is cheaper than fixing code.
- **Is bypass safe?** Only in an isolated environment with no secrets.

*Claude Code changes often. Check `/help` for the latest.*

</details>

---

## Q12. Claude Code: skills and spec files

<details class="q">
<summary>Show answer</summary>

**Short answer**

- A **skill** is a reusable set of instructions for one kind of task, saved as a `SKILL.md` file. It answers "**how** do we do this?"
- A **spec file** is a written plan for one feature: requirements, design, tasks. It answers "**what** are we building?"

**Skill**

```
.claude/skills/api-endpoint/SKILL.md
```

```markdown
---
name: api-endpoint
description: Use when adding a REST endpoint to the Express API.
---
1. Route in src/routes with auth + zod validation.
2. Business logic in src/services, not the controller.
3. Throw AppError for errors.
4. Add Supertest tests for 200, 400 and 401.
```

- Project skills (`.claude/skills/`) are committed and shared with the team; personal ones go in `~/.claude/skills/`.
- **How to invoke:**
  - Claude uses it **automatically** when your request matches its description.
  - You can call it directly with **`/api-endpoint`**.
- Only the name and description are loaded up front, so a clear description matters.

**Spec file**

A practice called *spec-driven development*, not a special file type.

```markdown
# Spec: Retry failed payment webhooks
## Requirements
- Retry 5 times with backoff; processing must be idempotent
## Acceptance criteria
- A duplicate event doesn't enrol the student twice
## Tasks
1. Migration  2. Queue + worker  3. Tests
```

Workflow:
1. Draft the spec in plan mode.
2. Review it and commit it.
3. Ask Claude: "implement @specs/webhook-retry.md".
4. Check the result against the acceptance criteria.

**Skill vs other features**

| | What it is |
|---|---|
| `CLAUDE.md` | project context loaded in **every** session |
| Skill | instructions loaded **only when needed** |
| Hook | a script that **always** runs on an event (e.g. format after edit) |
| MCP server | connects Claude to external tools (Jira, DB) |

</details>

---

## Q13. Keeping a team aligned with AI-assisted development

<details class="q">
<summary>Show answer</summary>

**The question:** When several developers use AI on the same product, how do you keep everyone on the same page?

**Short answer**

Keep the team's knowledge **in the repo**, so everyone's AI works from the same rules:

1. **Shared context:** a committed `CLAUDE.md` with commands, architecture and conventions (smaller ones per folder if needed).
2. **Shared workflows:** skills for recurring tasks (new endpoint, migration, tests).
3. **Shared guardrails:** `.claude/settings.json` with permission rules and hooks (e.g. auto-format after edits, block reading `.env`).
4. **Shared plans:** spec files reviewed before implementation.
5. **Same quality gates:** lint, type-check, tests in CI and human code review for every PR, whoever wrote the code.

```
repo/
├── CLAUDE.md               shared context
├── .claude/settings.json   permissions + hooks
├── .claude/skills/         shared workflows
└── specs/                  feature specs
```

**Example CLAUDE.md**

```markdown
## Commands
- Dev: npm run dev · Test: npm test · Lint: npm run lint
## Conventions
- routes → controllers → services; validate with zod; throw AppError
## Don't
- Don't add dependencies without asking
```

**Follow-ups**

- **Why hooks if CLAUDE.md already says "run the formatter"?** CLAUDE.md is guidance; a hook always runs.
- **Keeping CLAUDE.md useful?** Keep it short, and update it when the AI repeats a mistake.

</details>

---

## Q14. How you use Claude Code (your approach)

<details class="q">
<summary>Show answer</summary>

**Short answer**

I use it like a pair programmer, in a fixed loop:

1. **Explore:** ask it to read and explain the relevant code first.
2. **Plan:** for anything non-trivial, use plan mode or a spec, and review the approach before any code is written.
3. **Implement:** small steps, often tests first. It runs tests and lint itself.
4. **Verify:** I read every diff, run the feature myself, and it goes through normal PR review.

I stay responsible for every line that ships.

**Where it helps most:** understanding legacy code, writing tests, refactoring, debugging from error logs, docs and boilerplate.

**Good habits**

- Be specific: files, constraints, what "done" means.
- Start fresh (`/clear`) for each new task.
- Update `CLAUDE.md` or a skill when it repeats a mistake.
- Never paste secrets or production data.

**Follow-ups**

- **What can go wrong with AI code?** Wrong logic, missed edge cases, invented APIs, security gaps. Tests, type-checks and review catch these.
- **When don't you use it?** Small edits that are faster by hand, and decisions that need product judgment.

*Adjust this to how you actually work.*

</details>

---

<!--
TEMPLATE FOR NEW QUESTIONS
Insert in prerequisite order, renumber, and update Contents.

## Q<n>. <Title>

<details class="q">
<summary>Show answer</summary>

**Short answer**

2–4 sentences or a few bullets.

**Example**

one code block

(optional) one small table

**Follow-ups**

- **Question?** One-line answer.

More: link

</details>
-->
