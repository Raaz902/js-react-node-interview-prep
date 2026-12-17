# Testing & Code Quality

> **In one line:** tests give you **confidence to change code**. Clean code and good design make that change **cheap**.

---

## 1. Types of tests: the pyramid 🔺

```
          /\        E2E (few): whole app in a real browser       slow, brittle, most realistic
         /  \
        /----\      Integration (some): API + DB, components together
       /      \
      /--------\    Unit (many): one function/component, dependencies mocked   fast, cheap
```

| | Unit | Integration | End-to-end (E2E) |
|---|---|---|---|
| Tests | one function/class/component | modules working together (route + service + DB) | real user flows through the UI |
| Speed | ms | seconds | slow |
| Tools | **Jest**, Vitest | **Supertest**, React Testing Library, Testcontainers | **Playwright**, Cypress |
| Example | `calculateDiscount()` | `POST /api/orders` saves to a test DB | user logs in, buys a course, sees receipt |

> 💡 "Testing trophy" (Kent C. Dodds): for frontends, focus most on **integration** tests: they give the most confidence per test.

---

## 2. Jest basics 🃏

```js
// discount.js
function applyDiscount(price, percent) {
  if (percent < 0 || percent > 100) throw new Error('Invalid percent');
  return Math.round(price * (1 - percent / 100));
}

// discount.test.js
describe('applyDiscount', () => {
  test('applies a percentage discount', () => {
    expect(applyDiscount(1000, 10)).toBe(900);
  });

  test.each([[1000, 0, 1000], [1000, 100, 0], [999, 50, 500]])(
    'applyDiscount(%i, %i) = %i', (price, pct, expected) => {
      expect(applyDiscount(price, pct)).toBe(expected);
    });

  test('rejects invalid percent', () => {
    expect(() => applyDiscount(100, 150)).toThrow('Invalid percent');
  });
});
```

| Matcher | Use |
|---|---|
| `toBe` | primitives / same reference |
| `toEqual` | deep equality of objects/arrays |
| `toMatchObject` | partial object match |
| `toThrow` | errors |
| `toHaveBeenCalledWith` | mocks |
| `resolves` / `rejects` | promises: `await expect(p).rejects.toThrow()` |

Hooks: `beforeAll`, `beforeEach`, `afterEach`, `afterAll`. Pattern: **Arrange → Act → Assert**.

---

## 3. Mocking & stubbing 🎭

| Term | Meaning |
|---|---|
| **Stub** | replaces a function with a fixed answer |
| **Mock** | a fake that also **records calls** so you can assert on them |
| **Spy** | wraps the real function and records calls |
| Fake | a working lightweight version (in-memory DB) |

```js
// Mock a whole module
jest.mock('./emailService');
const emailService = require('./emailService');
emailService.send.mockResolvedValue({ ok: true });

await registerUser({ email: 'a@x.com' });
expect(emailService.send).toHaveBeenCalledWith('a@x.com', expect.stringContaining('Welcome'));

// Spy
const spy = jest.spyOn(console, 'error').mockImplementation(() => {});

// Timers
jest.useFakeTimers();
debounced(); jest.advanceTimersByTime(300); expect(fn).toHaveBeenCalledTimes(1);

// Reset between tests
afterEach(() => jest.clearAllMocks());
```

> ⚠️ **Don't over-mock.** If everything is mocked, you're testing your mocks. Mock the **boundaries** (network, email, payment gateway, time), not your own logic.

---

## 4. React Testing Library 🧪

**Philosophy:** test what the **user sees and does**, not implementation details (state, internal functions).

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

test('shows an error for an invalid email', async () => {
  const user = userEvent.setup();
  render(<LoginForm onSubmit={jest.fn()} />);

  await user.type(screen.getByLabelText(/email/i), 'wrong');
  await user.click(screen.getByRole('button', { name: /log in/i }));

  expect(await screen.findByText(/invalid email/i)).toBeInTheDocument();
});
```

| Query | When |
|---|---|
| `getBy...` | must exist now (throws if not) |
| `queryBy...` | may **not** exist → `expect(queryByText('x')).toBeNull()` |
| `findBy...` | **async**: waits for it to appear |

Priority: `getByRole` > `getByLabelText` > `getByText` > `getByTestId` (last resort). Mock APIs with **MSW** (Mock Service Worker).

---

## 5. Supertest: API integration tests 🚂

```js
const request = require('supertest');
const app = require('../app');   // export app WITHOUT calling listen()

describe('POST /api/users', () => {
  beforeAll(() => connectTestDb());       // separate test DB (or mongodb-memory-server / Testcontainers)
  afterEach(() => User.deleteMany({}));
  afterAll(() => disconnectTestDb());

  it('creates a user', async () => {
    const res = await request(app).post('/api/users').send({ name: 'A', email: 'a@x.com', password: 'secret123' });
    expect(res.status).toBe(201);
    expect(res.body.data).toMatchObject({ email: 'a@x.com' });
    expect(res.body.data.password).toBeUndefined();
  });

  it('rejects a duplicate email', async () => {
    await User.create({ name: 'A', email: 'a@x.com', password: 'x' });
    const res = await request(app).post('/api/users').send({ name: 'B', email: 'a@x.com', password: 'secret123' });
    expect(res.status).toBe(409);
  });

  it('requires auth', async () => {
    await request(app).get('/api/me').expect(401);
  });
});
```

---

## 6. Test coverage 📏

`jest --coverage` reports **statements, branches, functions, lines** executed by tests.

- Useful to **find untested code**, especially branches (error paths).
- **100% coverage ≠ bug-free**: it shows code ran, not that it was checked correctly.
- Sensible target: ~70–80%, higher for critical logic (payments, auth). Enforce with `coverageThreshold` in CI.

**TDD (Test-Driven Development):** 🔴 write a failing test → 🟢 write minimum code to pass → 🔵 refactor.

---

## 7. ESLint, Prettier & code reviews 🧹

| Tool | Job |
|---|---|
| **ESLint** | finds **problems**: unused vars, missing `await`, hooks rules, bad patterns |
| **Prettier** | **formatting** only (quotes, spacing, line length) |
| Husky + lint-staged | run them on **git commit** |
| TypeScript | type errors |
| CI pipeline | lint + type-check + tests on every PR |

**What I look for in a code review:**

| Area | Questions |
|---|---|
| Correctness | does it do what the ticket says? edge cases, error handling, null checks |
| Security | input validation, auth checks, secrets, injection |
| Performance | N+1 queries, missing indexes, unnecessary re-renders, large payloads |
| Readability | clear names, small functions, no duplication |
| Tests | are the important paths tested? |
| Design | right layer (controller vs service), backward-compatible API changes |

Tone: comment on the **code, not the person**; explain **why**; separate "must fix" from "nit"; approve when good enough.

---

## 8. SOLID principles 🧱

| Principle | Meaning | Example |
|---|---|---|
| **S**ingle Responsibility | one reason to change | controller (HTTP) ≠ service (logic) ≠ repository (DB) |
| **O**pen/Closed | open to extension, closed to modification | add a new payment provider by adding a class, not editing a giant `if/else` |
| **L**iskov Substitution | subclasses can replace the parent without breaking things | a `ReadOnlyRepo` that throws on `save()` breaks code expecting a `Repo` |
| **I**nterface Segregation | small focused interfaces | don't force a class to implement methods it doesn't use |
| **D**ependency Inversion | depend on **abstractions**, not concrete classes | service depends on a `PaymentGateway` interface, not directly on Razorpay |

```js
// Open/Closed + Dependency Inversion: strategy map instead of if/else
const gateways = { razorpay: new RazorpayGateway(), stripe: new StripeGateway() };
function pay(order) {
  return gateways[order.provider].charge(order);   // add PayPal → add one entry, no edits here
}
```

---

## 9. Dependency injection 💉

Pass dependencies **in** instead of creating them **inside**. Makes code testable and swappable.

```js
// ❌ hard-wired: can't test without a real DB and email server
class UserService {
  async register(data) {
    const user = await new MongoUserRepo().create(data);
    await new SendGridMailer().send(user.email);
  }
}

// ✅ injected
class UserService {
  constructor({ userRepo, mailer }) { this.userRepo = userRepo; this.mailer = mailer; }
  async register(data) {
    const user = await this.userRepo.create(data);
    await this.mailer.send(user.email);
    return user;
  }
}

// production
const service = new UserService({ userRepo: new MongoUserRepo(), mailer: new SendGridMailer() });
// test
const service = new UserService({ userRepo: { create: jest.fn(async d => d) }, mailer: { send: jest.fn() } });
```

Frameworks with DI containers: **NestJS**, Angular, InversifyJS, awilix.

---

## 10. Design patterns (JS/Node) 🧩

| Pattern | Idea | Where you've seen it |
|---|---|---|
| **Singleton** | one shared instance | DB connection, logger (Node's `require` cache makes modules singletons) |
| **Factory** | a function decides which object to create | `createPaymentGateway(type)` |
| **Observer / Pub-Sub** | subscribers notified of events | `EventEmitter`, DOM events, Redux store |
| **Middleware / Chain of Responsibility** | each handler passes to the next | Express middleware |
| **Strategy** | swap algorithms behind one interface | payment providers, sort strategies |
| **Decorator** | wrap to add behaviour | HOCs, `memoize(fn)`, NestJS decorators |
| **Adapter** | convert one interface to another | wrapping a third-party SDK |
| **Repository** | hide data access behind an interface | `userRepo.findByEmail()` |
| **Module** | encapsulate private state | closures, ES modules |
| **Proxy** | control access to an object | JS `Proxy`, caching proxies |

---

## 11. Clean code 🧼

| Rule | Example |
|---|---|
| Meaningful names | `daysUntilExpiry`, not `d` |
| Small functions that do one thing | split `processOrder` into `validate`, `charge`, `notify` |
| **Early returns** instead of deep nesting | `if (!user) return;` |
| No magic numbers | `const MAX_LOGIN_ATTEMPTS = 5` |
| DRY, but don't over-abstract | duplicate twice, abstract on the third time |
| **KISS / YAGNI** | simplest solution; don't build for imaginary needs |
| Handle errors explicitly | no empty `catch {}` |
| Comments explain **why**, not what | the code shows what |
| Consistent structure | same folder layout and naming across modules |

---

## ✅ Key takeaways

- Many fast unit tests, fewer integration tests, a few E2E tests.
- Mock only boundaries (network, time, email, payment).
- RTL: test behaviour through roles/labels, like a user.
- Supertest: export `app` without `listen`, use a separate test DB.
- Coverage finds gaps; it doesn't prove correctness.
- SOLID + DI → code that's easy to test and extend.
